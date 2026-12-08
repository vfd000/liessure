"""Practice's cards in the feed, and class notes sent to Practice.

Practice (practice.liess.tv, bb's scripts/language-practice) is where lesson
cards live: one deck and one spaced-repetition schedule, whether a card is
drilled in its web app, by voice through household-mcp, or here. Liessure
keeps none of it. A feed card is Practice's next due question; Again and Good
are recorded there; a teacher's notes are sent there and come back as cards
once the draft is published.

Every call carries the reader's OWN Zitadel token (auth.SSO.access_token),
never a Liessure service credential, so Practice checks who it is talking to
itself, exactly as it does for the voice path.
"""

from __future__ import annotations

import base64
import time
from datetime import date, datetime
from typing import Any

import httpx

from .auth import SSO

# Practice's languages that have lessons (Telugu is a verb-table corpus, drilled there).
LESSON_LANGUAGES = frozenset({"zh", "ko"})
CARD_LANGUAGES = frozenset({"zh", "ko", "te"})


class NotLinked(Exception):
    """No usable token for this reader: they signed in before this was on, or the refresh was refused."""


class PracticeError(Exception):
    """Practice answered with an error; the message is Practice's own, fit to show."""


class Practice:
    def __init__(self, base_url: str, sso: SSO):
        self.base = base_url.rstrip("/")
        self.sso = sso

    @property
    def web_url(self) -> str:
        return self.base + "/web/"

    async def _call(self, client: httpx.AsyncClient, user: str, method: str, path: str, **kw: Any) -> dict:
        token = await self.sso.access_token(client, user)
        if not token:
            raise NotLinked()
        r = await client.request(method, f"{self.base}/api{path}", timeout=20,
                                 headers={"Authorization": "Bearer " + token}, **kw)
        if r.status_code == 401:
            raise NotLinked()
        if r.status_code >= 400:
            try:
                msg = r.json().get("error") or ""
            except ValueError:
                msg = ""
            raise PracticeError(msg or f"Practice answered {r.status_code}")
        return r.json()

    async def card(self, client: httpx.AsyncClient, user: str, code: str, lang: str) -> dict | None:
        """The next due question as a flashcard, its back already filled in; None when nothing is due."""
        if code not in CARD_LANGUAGES:
            return None
        nxt = await self._call(client, user, "GET", "/next", params={"language": code, "count": 1})
        qs = nxt.get("questions") or []
        if not qs:
            return None
        q = qs[0]
        rev = await self._call(client, user, "GET", "/reveal", params={"language": code, "card_id": q["card_id"]})
        forms = rev.get("forms") or {}
        written = str(rev.get("written") or "")
        lines = [written] + [str(forms.get(k) or "") for k in ("script", "translit", "gloss")]
        back = "\n".join(dict.fromkeys(x for x in lines if x))
        if rev.get("caution"):
            back += "\n\n" + str(rev["caution"])
        flash = {"id": f"pr:{code}:{q['card_id']}", "back": back, "deck": "practice"}
        if code == "zh" and forms.get("script"):
            flash |= {"hanzi": forms["script"], "pinyin": forms.get("translit") or ""}
        return {
            "kind": "practice", "label": f"{lang} practice", "title": q.get("ask") or "",
            "subtitle": "", "blurb": "", "image": "", "url": self.web_url + f"?language={code}",
            "actions": [], "embed": {}, "ref": flash["id"], "why": "", "flash": flash,
        }

    async def rate(self, client: httpx.AsyncClient, user: str, code: str, card_id: str, good: bool) -> dict:
        """Again or Good, onto Practice's schedule. Answers as the feed's own flashcards do: {"due": epoch}."""
        out = await self._call(client, user, "POST", "/record",
                               json={"language": code, "card_id": card_id, "rating": "good" if good else "again"})
        try:
            due = datetime.combine(date.fromisoformat(out["next_due"]), datetime.min.time()).timestamp()
        except (KeyError, TypeError, ValueError):
            due = time.time()
        return {"due": max(due, time.time()), "say": out.get("say", "")}

    async def send_notes(self, client: httpx.AsyncClient, user: str, code: str, *, pdf: bytes = b"",
                         filename: str = "", text: str = "", description: str = "") -> dict:
        """A teacher's notes to Practice, where they become a DRAFT lesson to review and publish there."""
        if code not in LESSON_LANGUAGES:
            raise PracticeError(f"Practice has no lessons for {code!r}")
        body: dict[str, Any] = {"language": code, "description": description[:4000]}
        if pdf:
            body |= {"data": base64.b64encode(pdf).decode(), "filename": filename or "notes.pdf"}
        elif text.strip():
            body["text"] = text
        out = await self._call(client, user, "POST", "/lessons/upload", json=body)
        return {"draft_id": out.get("draft_id"), "review": self.web_url + f"?language={code}"}
