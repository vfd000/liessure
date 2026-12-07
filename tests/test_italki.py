import json

import httpx

from app import italki
from app.store import Store
from app.main import create_app
from fastapi.testclient import TestClient
from tests.test_app import fake_backend, full_settings, make_client

NOTES = """Lesson notes 1 Dec
1. 你好 nǐ hǎo hello
2. 谢谢 (xiè xie) - thank you
3. 喝 / he1 / to drink
咖啡
kā fēi
coffee
nǐ hǎo ma 你好吗 how are you
我们 wǒmen: we, us
了 is used after a verb to show the action is complete, for example 我吃了 means I already ate.
吃饭
to eat a meal
你好 nǐ hǎo hi
"""


def test_parse_notes_reads_every_shape_and_keeps_the_rest():
    p = italki.parse_notes(NOTES)
    got = [(v.hanzi, v.pinyin, v.english) for v in p.vocab]
    assert got == [
        ("你好", "nǐ hǎo", "hello"),
        ("谢谢", "xiè xie", "thank you"),
        ("喝", "hē", "to drink"),            # tone number turned into a mark
        ("咖啡", "kā fēi", "coffee"),         # three-line block
        ("你好吗", "nǐ hǎo ma", "how are you"),  # pinyin before the hanzi
        ("我们", "wǒmen", "we, us"),
        ("吃饭", "", "to eat a meal"),        # hanzi, then English on the next line
    ]                                          # the second 你好 is a duplicate
    assert p.other[0] == "Lesson notes 1 Dec"
    assert p.other[1].startswith("了 is used")  # an explanation, not a gloss
    assert p.vocab[0].card() == ("你好", "nǐ hǎo\nhello")


def test_english_that_spells_pinyin_stays_english():
    v = italki.parse_line("换 huàn to change")
    assert (v.pinyin, v.english) == ("huàn", "to change")
    v = italki.parse_line("他 he")  # no tone: "he" is the gloss, not pinyin
    assert (v.pinyin, v.english) == ("", "he")


def test_pinyin_helpers():
    assert italki.normalize_pinyin("ni3 hao3 lv4 xie4xie5 zhou1 gui4 liu4") == "nǐ hǎo lǜ xièxie zhōu guì liù"
    assert italki.normalize_pinyin("nǐ hǎo") == "nǐ hǎo"
    assert italki.split_syllables("xièxie") == ["xiè", "xie"]
    assert italki.split_syllables("hello") is None
    assert italki.tones("nǐ hǎo ma") == [("ni", 3), ("hao", 3), ("ma", 5)]
    assert italki.tones("bu4 shi4") == [("bu", 4), ("shi", 4)]


def test_dedupe_against_the_deck():
    vs = [italki.Vocab("你好", "nǐ hǎo", "hello"), italki.Vocab("你 好", "", "hi"), italki.Vocab("再见", "zàijiàn", "bye")]
    assert [v.hanzi for v in italki.dedupe(vs, {"再见。"})] == ["你好"]


def test_notes_api_without_llm_makes_vocab_cards_once():
    with make_client(full_settings()) as c:
        dry = c.post("/api/italki/notes", json={"text": NOTES, "dry_run": True}).json()
        assert len(dry["vocab"]) == 7 and "id" not in dry
        assert dry["note"] == "no concept cards: the LLM isn't set up"
        assert not c.get("/api/decks").json()["decks"]  # a dry run changes nothing

        r = c.post("/api/italki/notes", json={"text": NOTES, "lesson": "Sylvia, 30 Nov"}).json()
        assert len(r["vocab"]) == 7 and r["id"]
        decks = {d["name"]: d for d in c.get("/api/decks").json()["decks"]}
        assert "italki vocabulary" in decks and "italki grammar" not in decks

        again = c.post("/api/italki/notes", json={"text": NOTES}).json()
        assert again["vocab"] == [] and again["skipped"] == 7  # the same notes twice make nothing new

        listed = c.get("/api/italki/notes").json()["notes"]
        assert [n["lesson"] for n in listed][-1] == "Sylvia, 30 Nov" and listed[-1]["vocab"] == 7
        full = c.get(f"/api/italki/notes/{r['id']}").json()
        assert full["text"] == NOTES
        assert c.get("/api/italki/notes/999").status_code == 404


def test_notes_api_with_llm_makes_concept_cards():
    calls = []

    def handler(request: httpx.Request) -> httpx.Response:
        if request.url.path != "/v1/chat/completions":
            return fake_backend(request)
        body = json.loads(request.content)
        calls.append(body)
        assert body["messages"][0]["content"] == italki.CONCEPT_SYSTEM
        out = {"cards": [
            {"front": "What does 了 after a verb show?", "back": "The action is complete. 我吃了 wǒ chī le: I ate."},
            {"front": "", "back": "dropped: no front"},
        ]}
        return httpx.Response(200, json={"choices": [{"message": {"content": json.dumps(out)}}]})

    s = full_settings(llm_url="http://llm.test", llm_key="llmk")
    app = create_app(s, transport=httpx.MockTransport(handler), store=Store(":memory:"), run_curator=False)
    with TestClient(app) as c:
        r = c.post("/api/italki/notes", json={"text": NOTES}).json()
        assert r["concepts"] == [{"front": "What does 了 after a verb show?",
                                  "back": "The action is complete. 我吃了 wǒ chī le: I ate."}]
        assert "<notes>" in calls[0]["messages"][1]["content"]
        decks = {d["name"] for d in c.get("/api/decks").json()["decks"]}
        assert decks == {"italki vocabulary", "italki grammar"}
        # The same concept again isn't added twice.
        assert c.post("/api/italki/notes", json={"text": NOTES}).json()["concepts"] == []


def test_spoken_tones_follow_sandhi():
    from app import tones
    assert tones.spoken("你好", "nǐ hǎo") == [("ni", 2), ("hao", 3)]
    assert tones.spoken("不是", "bù shì") == [("bu", 2), ("shi", 4)]
    assert tones.spoken("不好", "bù hǎo") == [("bu", 4), ("hao", 3)]
    assert tones.spoken("一个", "yī gè") == [("yi", 2), ("ge", 4)]
    assert tones.spoken("一天", "yī tiān") == [("yi", 4), ("tian", 1)]
    assert tones.spoken("第一", "dì yī") == [("di", 4), ("yi", 1)]
    assert tones.spoken("一月", "yī yuè") == [("yi", 1), ("yue", 4)]
    assert tones.spoken("我很好", "wǒ hěn hǎo") == [("wo", 2), ("hen", 2), ("hao", 3)]


def test_tone_feedback_names_the_wrong_syllable():
    from app import tones
    # 谢谢 xièxie: the second syllable is neutral; saying it falling is the miss.
    misses = tones.feedback("谢谢", "xiè xie", [4, 4])
    assert [(m.syllable, m.heard, m.expected) for m in misses] == [("xie", 4, 5)]
    assert tones.summary(misses) == ("Syllable 2, xie: you said the 4th tone (falling); "
                                     "it should be the neutral tone (light and short).")
    # Saying 你好 as written (two 3rd tones) is the classic slip.
    assert [m.index for m in tones.feedback("你好", "nǐ hǎo", [3, 3])] == [0]
    assert tones.summary(tones.feedback("你好", "nǐ hǎo", [2, None])) == "Tones all right."


# pdftotext -layout output of a teacher's notes: ruby pinyin on the line above its hanzi.
RUBY = """26.12.1 Notes
    nǐ   zhù zài nǎ ér
1. 你 住   在   哪 儿？Where do you live?
 nǐ de māo jiào shén me míng zì
2. 你的猫叫什么（名字）？What is your cat's name?
   wǒ de míng zì shì
3. 我的名字是 Axl。My name is Axl.
 zài
4. 在   in/on/at
"""


def test_ruby_pinyin_from_a_pdf_layout():
    p = italki.parse_notes(RUBY)
    got = [(v.hanzi, v.pinyin, v.english) for v in p.vocab]
    assert got == [
        ("你住在哪儿？", "nǐ zhù zài nǎ ér", "Where do you live?"),
        ("你的猫叫什么（名字）？", "nǐ de māo jiào shén me míng zì", "What is your cat's name?"),
        ("我的名字是 Axl。", "wǒ de míng zì shì", "My name is Axl"),
        ("在", "zài", "in; on; at"),
    ]
    assert p.other == ["26.12.1 Notes"]


def test_notes_pdf_route(monkeypatch):
    monkeypatch.setattr(italki, "pdf_text", lambda data: RUBY)
    with make_client(full_settings()) as c:
        assert c.post("/api/italki/notes/pdf", content=b"not a pdf").status_code == 400
        r = c.post("/api/italki/notes/pdf?dry_run=true", content=b"%PDF-1.7 ...").json()
        assert len(r["vocab"]) == 4 and "id" not in r


# Week two's shapes: glossed lists on one line, "=" alternatives, a +verb slot, an apostrophe in English.
RUBY_LISTS = """ qù nián               jīn nián            mínɡ nián
去年 last year/今年 this year/明年 next year
 nǐ jiào shén me mínɡ zi      nǐ de mínɡ zi jiào shì shén me
你叫什么名字？=你的名字叫/是什么？What is your name?
zěn me
怎么+verb how to do
 nǎ lǐ   nǎ ér
哪里/哪儿 where
shànɡ
上 on/upon
diǎn
点 o’clock
"""


def test_ruby_lists_alternatives_and_slots():
    got = [(v.hanzi, v.pinyin, v.english) for v in italki.parse_notes(RUBY_LISTS).vocab]
    assert got == [
        ("去年", "qù nián", "last year"), ("今年", "jīn nián", "this year"), ("明年", "míng nián", "next year"),
        ("你叫什么名字？", "nǐ jiào shén me míng zi", "What is your name?"),
        ("你的名字叫/是什么？", "nǐ de míng zi jiào shì shén me", "What is your name?"),
        ("怎么+verb", "zěn me", "how to do"),
        ("哪里/哪儿", "nǎ lǐ nǎ ér", "where"),
        ("上", "shàng", "on; upon"),     # "on" is English here, not pinyin; the queue doesn't drift
        ("点", "diǎn", "o’clock"),
    ]
