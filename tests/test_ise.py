import base64
import hashlib
import hmac
from urllib.parse import parse_qs, urlparse

from app import ise, tones
from tests.test_app import full_settings, make_client

# The shape of iFlytek's Chinese read_word result, for 谢谢 said with the second syllable falling.
XML = """<?xml version="1.0" ?><xml_result><read_word lan="cn" type="study" version="7,0,0,1024">
<rec_paper><read_word accuracy_score="80" tone_score="60" phone_score="90" total_score="75">
<sentence content="谢谢"><word content="谢谢" symbol="xie4 xie5">
<syll content="sil" symbol="sil" dp_message="0"><phone content="sil" dp_message="0"/></syll>
<syll content="谢" symbol="xie4" dp_message="0">
  <phone content="x" is_yun="0" perr_msg="0" dp_message="0"/>
  <phone content="ie" is_yun="1" perr_msg="0" mono_tone="TONE4" dp_message="0"/></syll>
<syll content="谢" symbol="xie5" dp_message="0">
  <phone content="x" is_yun="0" perr_msg="0" dp_message="0"/>
  <phone content="ie" is_yun="1" perr_msg="2" mono_tone="TONE4" dp_message="0"/></syll>
</word></sentence></read_word></rec_paper></read_word></xml_result>"""


def test_signed_url_matches_the_documented_signature():
    url = ise.signed_url("key", "secret", "ise-api-sg.xf-yun.com", date="Wed, 10 Jul 2019 07:35:43 GMT")
    u = urlparse(url)
    assert (u.scheme, u.netloc, u.path) == ("wss", "ise-api-sg.xf-yun.com", "/v2/ise")
    q = {k: v[0] for k, v in parse_qs(u.query).items()}
    assert q["host"] == "ise-api-sg.xf-yun.com" and q["date"] == "Wed, 10 Jul 2019 07:35:43 GMT"
    origin = "host: ise-api-sg.xf-yun.com\ndate: Wed, 10 Jul 2019 07:35:43 GMT\nGET /v2/ise HTTP/1.1"
    sig = base64.b64encode(hmac.new(b"secret", origin.encode(), hashlib.sha256).digest()).decode()
    assert f'signature="{sig}"' in base64.b64decode(q["authorization"]).decode()


def test_frames():
    fs = list(ise.frames("app", "谢谢 xièxie!", b"\0" * 3000))
    first = fs[0]["business"]
    assert (first["cmd"], first["ent"], first["category"], first["text"]) == ("ssb", "cn_vip", "read_word", "﻿谢谢")
    assert [(f["business"]["aus"], f["data"]["status"]) for f in fs[1:]] == [(1, 1), (2, 1), (4, 2)]
    assert ise.reference("我的名字是 Axl。")[0] == "read_sentence"


def test_result_to_feedback():
    sylls, scores = ise.syllables(XML)
    assert [s.symbol for s in sylls] == ["xie4", "xie5"] and scores["tone_score"] == 60
    heard = ise.heard_tones(sylls)
    assert heard == [None, 4]
    assert tones.summary(tones.feedback("谢谢", "xiè xie", heard)) == (
        "Syllable 2, xie: you said the 4th tone (falling); it should be the neutral tone (light and short).")
    # Flagged, but mono_tone only repeats the expected tone: say it was off without guessing which.
    sylls[1].heard = 5
    assert ise.heard_tones(sylls) == [None, 0]
    assert "the tone was off" in tones.summary(tones.feedback("谢谢", "xiè xie", [None, 0]))


def test_tone_check_route(monkeypatch):
    with make_client(full_settings()) as c:
        assert c.get("/api/me").json()["tone_check"] is False
        assert c.post("/api/tones/check?hanzi=谢谢", content=b"\0" * 32000).status_code == 503

    async def fake(app_id, key, secret, hanzi, pcm, host):
        assert (app_id, hanzi, len(pcm)) == ("a", "谢谢", 32000)
        return XML

    monkeypatch.setattr(ise, "assess", fake)
    with make_client(full_settings(ise_app_id="a", ise_api_key="k", ise_api_secret="s")) as c:
        assert c.get("/api/me").json()["tone_check"] is True
        assert c.post("/api/tones/check?hanzi=谢谢", content=b"\0" * 100).status_code == 400
        r = c.post("/api/tones/check?hanzi=谢谢&pinyin=xiè xie", content=b"\0" * 32000).json()
        assert r["summary"].startswith("Syllable 2, xie: you said the 4th tone")
        assert r["misses"][0]["expected"] == 5 and r["missed"] == []
