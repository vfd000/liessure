"""Mandarin tone feedback: what tone each syllable should be spoken in, and what to say when one was off.

Independent of the speech service. A pronunciation service (see docs/italki-and-pronunciation.md) hears
the learner and reports a tone per syllable; `feedback` compares that with what the word needs.

The tones a word is *written* with aren't always the ones it's *said* with, so the target is the spoken
tone after the standard sandhi rules:
- two third tones in a row: the first is said as a second tone (你好 nǐ hǎo is said ní hǎo);
- 不 bù before a fourth tone is said bú (不是 bú shì);
- 一 yī is said yí before a fourth tone and yì before the others, but stays yī at the end of a word
  and when counting or in dates (第一, 一月, 十一).
"""

from __future__ import annotations

from dataclasses import dataclass

from .italki import tones as written_tones

NAMES = {1: "1st tone (high and level)", 2: "2nd tone (rising)", 3: "3rd tone (dipping)",
         4: "4th tone (falling)", 5: "neutral tone (light and short)"}


def spoken(hanzi: str, pinyin: str) -> list[tuple[str, int]]:
    """[(syllable, spoken tone)] for a word or phrase. Hanzi line up with syllables when the counts match;
    if they don't, the 不/一 rules are skipped and only the third-tone rule applies."""
    syl = written_tones(pinyin)
    out = [list(x) for x in syl]
    chars = [c for c in hanzi if "㐀" <= c <= "鿿"]
    aligned = len(chars) == len(syl)
    for i, (base, tone) in enumerate(syl):
        nxt = syl[i + 1][1] if i + 1 < len(syl) else None
        ch = chars[i] if aligned else ""
        if ch == "不" and base == "bu" and nxt == 4:
            out[i][1] = 2
        elif ch == "一" and base == "yi" and nxt is not None:
            prev = chars[i - 1] if aligned and i > 0 else ""
            if (prev and prev in "第十") or (aligned and chars[i + 1] in "月号日"):
                continue  # ordinals and dates keep yī
            out[i][1] = 2 if nxt == 4 else 4
    # Third tone before third tone: from the end of each run backwards, all but the last turn rising.
    # (Real speech groups long runs by meaning; this is the plain two-syllable rule extended.)
    i = 0
    while i < len(out):
        if out[i][1] == 3:
            j = i
            while j + 1 < len(out) and out[j + 1][1] == 3:
                j += 1
            for k in range(i, j):
                out[k][1] = 2
            i = j + 1
        else:
            i += 1
    return [(b, t) for b, t in out]


@dataclass
class Miss:
    index: int        # 0-based syllable
    syllable: str     # plain pinyin
    heard: int
    expected: int

    def say(self) -> str:
        if not self.heard:  # the service said the tone was off without saying which one it heard
            return (f"Syllable {self.index + 1}, {self.syllable}: the tone was off; "
                    f"it should be the {NAMES[self.expected]}.")
        return (f"Syllable {self.index + 1}, {self.syllable}: you said the {NAMES[self.heard]}; "
                f"it should be the {NAMES[self.expected]}.")


def feedback(hanzi: str, pinyin: str, heard: list[int | None]) -> list[Miss]:
    """The syllables whose heard tone isn't the spoken target. `heard` has one tone per syllable
    (1-5; 0 where the tone was wrong but which one wasn't said; None where it was fine or couldn't be
    told); a length mismatch compares what lines up."""
    target = spoken(hanzi, pinyin)
    misses = []
    for i, ((base, want), got) in enumerate(zip(target, heard)):
        if got is None or got == want:
            continue
        # A neutral tone heard as a light 1st/3rd/4th is common and minor; still flag it, it's the point.
        misses.append(Miss(i, base, got, want))
    return misses


def summary(misses: list[Miss]) -> str:
    if not misses:
        return "Tones all right."
    return " ".join(m.say() for m in misses)
