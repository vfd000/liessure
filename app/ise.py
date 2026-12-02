"""Mandarin tone check through iFlytek's pronunciation assessment (ISE), Singapore host.

He picked iFlytek (a Chinese provider) for the heard-tone part: it reports, per syllable, whether the
tone was wrong, which a western service doesn't for Chinese. See docs/italki-and-pronunciation.md.

The flow: the page records 16 kHz, 16-bit mono PCM; `assess` streams it over iFlytek's WebSocket with
the card's hanzi as the reference text; `syllables` reads the XML result; `heard_tones` turns that into
one tone per syllable for `tones.feedback`, which names the wrong syllable and the tone it needs.

API (global.xfyun.cn/doc/voiceservice/ise/API.html): sign "host/date/request-line" with HMAC-SHA256
and the API secret; first frame cmd=ssb with the text (UTF-8 with a BOM, ent cn_vip); audio frames
cmd=auw with aus 1 (first), 2 (middle), 4 (last) and data.status 1, then 2 on the last; about
1280 bytes every 40 ms. The answer's data.data is base64 XML. In it each <syll> has symbol (pinyin
with a tone digit, 5 neutral) and dp_message (0 read, 16 missed, 32 added, 64 repeated, 128
replaced); its final (<phone is_yun="1">) has perr_msg (0 right, 1 final wrong, 2 tone wrong, 3 both)
and mono_tone (TONE0..TONE4, 0 neutral).
"""

from __future__ import annotations

import asyncio
import base64
import hashlib
import hmac
import json
import re
import xml.etree.ElementTree as ET
from dataclasses import dataclass
from email.utils import formatdate
from urllib.parse import urlencode

CJK = re.compile(r"[㐀-䶿一-鿿豈-﫿]")
CHUNK = 1280            # bytes of 16 kHz s16le: 40 ms
MAX_SECONDS = 20        # a card is a word or a sentence; anything longer is a mistake


class ISEError(RuntimeError):
    pass


def signed_url(api_key: str, api_secret: str, host: str, path: str = "/v2/ise", scheme: str = "wss",
               date: str | None = None) -> str:
    date = date or formatdate(usegmt=True)
    origin = f"host: {host}\ndate: {date}\nGET {path} HTTP/1.1"
    sig = base64.b64encode(hmac.new(api_secret.encode(), origin.encode(), hashlib.sha256).digest()).decode()
    auth = (f'api_key="{api_key}", algorithm="hmac-sha256", headers="host date request-line", '
            f'signature="{sig}"')
    q = urlencode({"authorization": base64.b64encode(auth.encode()).decode(), "date": date, "host": host})
    return f"{scheme}://{host}{path}?{q}"


def reference(hanzi: str) -> tuple[str, str]:
    """(category, text) for a card: its Chinese characters only (the API takes no digits or Latin),
    read_word for up to four characters, read_sentence otherwise."""
    chars = "".join(CJK.findall(hanzi))
    if not chars:
        raise ISEError("no Chinese characters to check")
    return ("read_word" if len(chars) <= 4 else "read_sentence"), chars


def frames(app_id: str, hanzi: str, pcm: bytes):
    """The JSON frames for one check, in order."""
    category, text = reference(hanzi)
    yield {"common": {"app_id": app_id},
           "business": {"sub": "ise", "ent": "cn_vip", "category": category, "cmd": "ssb", "aue": "raw",
                        "auf": "audio/L16;rate=16000", "tte": "utf-8", "rstcd": "utf8", "ttp_skip": True,
                        "text": "﻿" + text},
           "data": {"status": 0}}
    chunks = [pcm[i:i + CHUNK] for i in range(0, len(pcm), CHUNK)] or [b""]
    for i, c in enumerate(chunks):
        last = i == len(chunks) - 1
        aus = 4 if last else (1 if i == 0 else 2)
        yield {"business": {"cmd": "auw", "aus": aus},
               "data": {"status": 2 if last else 1, "data": base64.b64encode(c).decode()}}


@dataclass
class Syll:
    char: str
    symbol: str            # pinyin with a tone digit, as iFlytek expects it
    expected: int          # 1-5, from the symbol
    status: str            # "read", "missed", "added", "repeated", "replaced"
    tone_wrong: bool
    final_wrong: bool
    heard: int | None      # 1-5 from mono_tone, when given


_DP = {"0": "read", "16": "missed", "32": "added", "64": "repeated", "128": "replaced"}


def _tone(digit: str | None) -> int | None:
    if digit is None or not digit.isdigit():
        return None
    t = int(digit)
    return 5 if t in (0, 5, 6, 7, 8, 9) else t


def syllables(xml: str) -> tuple[list[Syll], dict]:
    """The syllables of the reference text in order (silences dropped) and the overall scores."""
    root = ET.fromstring(xml)
    scores = {}
    for el in root.iter():
        if el.tag in ("read_word", "read_sentence") and el.get("total_score"):
            scores = {k: float(v) for k, v in el.attrib.items() if k.endswith("_score")}
    out = []
    for s in root.iter("syll"):
        char, symbol = s.get("content", ""), s.get("symbol", "")
        if not CJK.search(char):
            continue  # sil / fil
        status = _DP.get(s.get("dp_message", "0"), "read")
        if status == "added":
            continue  # not part of the card
        fin = next((p for p in s.iter("phone") if p.get("is_yun") == "1"), None)
        perr = fin.get("perr_msg", "0") if fin is not None else "0"
        mono = (fin.get("mono_tone") or "") if fin is not None else ""
        m = re.search(r"(\d)$", symbol)
        out.append(Syll(char, symbol, _tone(m.group(1) if m else None) or 5, status,
                        perr in ("2", "3"), perr in ("1", "3"),
                        _tone(mono[-1:]) if mono.upper().startswith("TONE") else None))
    return out, scores


def heard_tones(sylls: list[Syll]) -> list[int | None]:
    """One entry per syllable for tones.feedback: None where the tone was fine (or not said); the heard
    tone where iFlytek flagged it and named a different one; 0 where it flagged it without saying which
    (iFlytek's mono_tone may be the tone it expected rather than the one it heard)."""
    out = []
    for s in sylls:
        if s.status != "read" or not s.tone_wrong:
            out.append(None)
        elif s.heard and s.heard != s.expected:
            out.append(s.heard)
        else:
            out.append(0)
    return out


async def assess(app_id: str, api_key: str, api_secret: str, hanzi: str, pcm: bytes,
                 host: str = "ise-api-sg.xf-yun.com", scheme: str = "wss", timeout: float = 35) -> str:
    """Send one recording; return iFlytek's XML result."""
    if len(pcm) > MAX_SECONDS * 32000:
        raise ISEError(f"recording longer than {MAX_SECONDS} seconds")
    import websockets  # only needed here

    url = signed_url(api_key, api_secret, host, scheme=scheme)
    result = ""

    async def run():
        nonlocal result
        async with websockets.connect(url, open_timeout=8, close_timeout=2, max_size=4 * 2 ** 20) as ws:
            for f in frames(app_id, hanzi, pcm):
                await ws.send(json.dumps(f))
                if f["data"]["status"] == 1:
                    await asyncio.sleep(0.04)
            async for raw in ws:
                msg = json.loads(raw)
                if msg.get("code", 0) != 0:
                    raise ISEError(f"iFlytek error {msg.get('code')}: {msg.get('message', '')}"[:200])
                data = msg.get("data") or {}
                if data.get("status") == 2:
                    result = base64.b64decode(data.get("data", "")).decode("utf-8", "replace")
                    return

    await asyncio.wait_for(run(), timeout)
    if not result:
        raise ISEError("iFlytek sent no result")
    return result
