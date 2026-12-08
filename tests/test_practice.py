"""Practice's cards in the feed, and notes sent to Practice, as the signed-in reader (app/practice.py)."""

import json

import httpx
from fastapi.testclient import TestClient

from app.main import create_app
from app.store import Store
from tests.test_app import AXL, DANI, fake_backend, sign_in, sso_settings

CARD_ID = "zh.c2.mama|gloss>script"


def backend(who, seen, *, refresh_ok=True, expires_in=3600):
    """A fake Zitadel that hands out refresh tokens, and a fake Practice that checks whose token it got."""
    def handler(request):
        host, p = request.url.host, request.url.path
        if host == "sso.test":
            if p == "/.well-known/openid-configuration":
                return httpx.Response(200, json={"authorization_endpoint": "https://sso.test/oauth/v2/authorize",
                                                 "token_endpoint": "https://sso.test/oauth/v2/token",
                                                 "userinfo_endpoint": "https://sso.test/oidc/v1/userinfo"})
            if p == "/oauth/v2/token":
                body = dict(x.split("=", 1) for x in request.content.decode().split("&"))
                seen.append(("token", body["grant_type"]))
                if body["grant_type"] == "refresh_token":
                    if not refresh_ok:
                        return httpx.Response(400, json={"error": "invalid_grant"})
                    sub = body["refresh_token"].removeprefix("rt-")
                    return httpx.Response(200, json={"access_token": "at2-" + sub, "expires_in": 3600})
                return httpx.Response(200, json={"access_token": "at-" + who[0], "refresh_token": "rt-" + who[0],
                                                 "expires_in": expires_in})
            if p == "/oidc/v1/userinfo":
                sub = request.headers["authorization"].removeprefix("Bearer at-")
                return httpx.Response(200, json={"sub": sub, "given_name": "Axl" if sub == AXL else "Dani"})
        if host == "practice.test":
            auth = request.headers.get("authorization", "")
            seen.append((request.method, p, auth))
            if not auth.startswith("Bearer "):
                return httpx.Response(401, json={"error": "unauthorized"})
            if p == "/api/next":
                return httpx.Response(200, json={"due": 1, "questions": [
                    {"card_id": CARD_ID, "ask": "How do you write 'mom'?", "kind": "produce the Mandarin", "graded": True}]})
            if p == "/api/reveal":
                assert request.url.params["card_id"] == CARD_ID
                return httpx.Response(200, json={"card_id": CARD_ID, "written": "妈妈", "say_as": "妈妈",
                                                 "question": "How do you write 'mom'?", "caution": None,
                                                 "forms": {"script": "妈妈", "translit": "māma", "gloss": "mom"}})
            if p == "/api/record":
                return httpx.Response(200, json={"recorded": json.loads(request.content)["rating"],
                                                 "next_due": "2030-01-02", "say": "Noted."})
            if p == "/api/lessons/upload":
                return httpx.Response(202, json={"draft_id": "20261208-120000-001"})
        return fake_backend(request)
    return handler


def app_for(who, seen, **kw):
    s = sso_settings(practice_api=True, language_practice_url="https://practice.test",
                     languages_learning=[("Mandarin", "zh")])
    return create_app(s, transport=httpx.MockTransport(backend(who, seen, **kw)), store=Store(":memory:"),
                      run_curator=False)


def test_sign_in_asks_for_a_refresh_token_only_when_practice_is_on():
    from urllib.parse import parse_qs, urlparse
    for on in (True, False):
        s = sso_settings(practice_api=on, language_practice_url="https://practice.test")
        app = create_app(s, transport=httpx.MockTransport(backend([AXL], [])), store=Store(":memory:"),
                         run_curator=False)
        with TestClient(app, base_url="https://testserver") as c:
            q = parse_qs(urlparse(c.get("/auth/login", follow_redirects=False).headers["location"]).query)
            assert ("offline_access" in q["scope"][0]) is on


def test_a_practice_card_is_practices_and_graded_there_as_the_reader():
    who, seen = [AXL], []
    app = app_for(who, seen)
    with TestClient(app, base_url="https://testserver") as c:
        sign_in(c, who, AXL)
        assert c.get("/api/practice/status").json()["linked"] is True
        card = c.get("/api/card/practice").json()
        assert card["kind"] == "practice" and card["title"] == "How do you write 'mom'?"
        assert card["flash"]["back"].split("\n") == ["妈妈", "māma", "mom"]
        assert card["flash"]["hanzi"] == "妈妈" and card["flash"]["pinyin"] == "māma"
        # Every call to Practice carried the reader's own token, never a service credential.
        calls = [x for x in seen if x[0] in ("GET", "POST")]
        assert calls and all(auth == "Bearer at-" + AXL for _, _, auth in calls)

        r = c.post("/api/practice/grade", json={"id": card["flash"]["id"], "good": True}).json()
        assert r["due"] > 0
        posted = [x for x in seen if x[:2] == ("POST", "/api/record")]
        assert posted
        assert c.post("/api/practice/grade", json={"id": "fc:12", "good": True}).status_code == 400


def test_someone_signed_in_before_has_no_practice_card_until_they_sign_in_again():
    who, seen = [DANI], []
    app = app_for(who, seen)
    with TestClient(app, base_url="https://testserver") as c:
        sign_in(c, who, DANI)
        app.state.store.delete_oauth(DANI)
        assert c.get("/api/practice/status").json()["linked"] is False
        assert c.get("/api/card/practice").status_code == 503
        r = c.post("/api/practice/notes", json={"text": "妈妈 mom"})
        assert r.status_code == 401 and "sign out and back in" in r.json()["detail"]
        assert not [x for x in seen if x[0] in ("GET", "POST")]


def test_an_expired_token_is_refreshed_and_a_refused_refresh_unlinks():
    who, seen = [AXL], []
    app = app_for(who, seen, expires_in=0)
    with TestClient(app, base_url="https://testserver") as c:
        sign_in(c, who, AXL)
        c.get("/api/card/practice")
        assert ("token", "refresh_token") in seen
        assert [x for x in seen if x[0] == "GET"][0][2] == "Bearer at2-" + AXL

    who, seen = [AXL], []
    app = app_for(who, seen, expires_in=0, refresh_ok=False)
    with TestClient(app, base_url="https://testserver") as c:
        sign_in(c, who, AXL)
        assert c.get("/api/card/practice").status_code == 503
        assert app.state.store.get_oauth("owner") is None


def test_notes_go_to_practice_as_a_draft():
    who, seen = [AXL], []
    app = app_for(who, seen)
    with TestClient(app, base_url="https://testserver") as c:
        sign_in(c, who, AXL)
        r = c.post("/api/practice/notes", json={"text": "妈妈 māma mom", "description": "class 3"}).json()
        assert r["draft_id"] == "20261208-120000-001" and r["review"].startswith("https://practice.test/web/")
        assert c.post("/api/practice/notes/pdf", content=b"not a pdf").status_code == 400
        r = c.post("/api/practice/notes/pdf?filename=c3.pdf", content=b"%PDF-1.7 ...")
        assert r.status_code == 200
        assert c.post("/api/practice/notes", json={"text": "x", "language": "te"}).status_code == 400
        assert len([x for x in seen if x[:2] == ("POST", "/api/lessons/upload")]) == 2


def test_the_old_italki_importer_is_gone():
    who, seen = [AXL], []
    app = app_for(who, seen)
    with TestClient(app, base_url="https://testserver") as c:
        sign_in(c, who, AXL)
        assert c.post("/api/italki/notes", json={"text": "你好 nǐ hǎo hello"}).status_code == 405
        assert c.post("/api/italki/notes/pdf", content=b"%PDF").status_code in (404, 405)
        assert c.get("/api/italki/notes").status_code == 200  # notes already imported stay readable
