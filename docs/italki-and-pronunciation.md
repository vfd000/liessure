# italki lesson notes and Mandarin pronunciation practice

> **Since December 2026 lesson cards live in Practice.** Liessure no longer makes its own cards from
> notes: it sends them to Practice as a draft lesson, and shows Practice's cards in the feed (`app/practice.py`).
> `app/italki.py` keeps the pinyin helpers the tone check uses, and its notes parser, which could move
> into Practice as a deterministic first pass. The rest of this page is the original research.

Status: notes import (paste or PDF) and the tone check built (this branch). The tone check uses
iFlytek, his pick ("all I'm doing is practicing Chinese"), and waits on an iFlytek account and keys.

## What italki gives us

- **No API, no MCP server for students.** The only public tools are third-party scrapers of the
  teacher directory.
- **The terms forbid automated access** ("Spidering, crawling, or accessing the site through any
  automated means is not allowed", per ToS;DR's reading of italki's terms). A scraper of the
  logged-in site, or of the web app's own `/api/v2` endpoints, would break them and could cost the
  account. Not built.
- **Email carries bookings, not content.** From `noreply@italki.com`:
  - *Your lesson request has been accepted by …*: teacher, teacher user id, course, lesson id,
    date and time with UTC offset, and an iCal link holding exact UTC start and end.
  - *Your lesson with … will start on …*: a reminder with the same fields.
  - *Please confirm your lesson*, *Leave a review*: after the lesson.
  - *New Message(s) on italki*: a ping only. The message text is not in the mail.
  - The teacher's lesson notes are never emailed.
- **Where the notes live:** the teacher types them in the classroom chat; italki says notes and
  feedback "remain accessible from your account". The classroom's notes panel is the student's own.
- **Smart Lessons** (italki's AI summary: topics, vocabulary, grammar) only exist for lessons in the
  italki Classroom with audio recording on for both sides, from teachers who offer it. They show on
  the lesson page; no export or email.

## Ingest: paste or share, then Liessure does the rest

Since the content can't be fetched without breaking the terms, the person copies the teacher's notes
(chat or lesson page) and pastes them into Liessure, or into Claude, which posts them to the same API.

`POST /api/italki/notes` `{text, lesson?, concepts=true, dry_run=false}`

`POST /api/italki/notes/pdf?lesson=&concepts=&dry_run=` with the PDF as the body: the notes she sends
as a PDF. The text comes from poppler's `pdftotext -layout` (installed in the image), which keeps
pinyin written above its hanzi (ruby style) on the line just above them. The parser queues those
syllables and gives each hanzi one, so 你的猫叫什么（名字）？ gets nǐ de māo jiào shén me míng zì. Plain
extraction (and pypdf) moves a bracketed word's pinyin past the next sentence, so it isn't used.
First real test, the 1 Dec 2026 notes: 43 cards, all with the right pinyin; only the header line unread.

1. `app/italki.py` reads vocabulary lines in the shapes teachers use: hanzi, pinyin, English on one
   line in any order, with brackets, dashes, colons, slashes, bars or tabs between; tone numbers
   (`ni3 hao3`) turned into marks; or a three-line block (hanzi / pinyin / English). English that
   happens to spell pinyin ("to change") stays English: pinyin needs a tone, except usual neutral
   syllables (ma, le, men) and repeats (xiè xie).
2. Vocabulary cards go to the deck **italki vocabulary**: front hanzi, back pinyin and English.
3. The rest of the notes (explanations, examples) and the whole text go to the LLM with a prompt that
   makes 0 to 6 **concept cards** (grammar, patterns, usage) into **italki grammar**, using only what
   the notes say.
4. Dedupe: a card whose front matches one already in the deck (ignoring spaces and punctuation) isn't
   made again, so pasting the same notes twice is harmless.
5. The notes are kept (`lesson_notes` table): `GET /api/italki/notes`, `GET /api/italki/notes/{id}`.
   That's "show me my italki notes".

Cards review through the existing spaced repetition (1, 3, 7, 21, 60, 180 days) in the feed or in
flashcard-only mode. The decks dialog has a paste box.

Next, small: an Android share target ("Share to Liessure" from the italki app's chat), and a
Liessure namespace on the Concierge (`liessure.italki_notes_add`, `liessure.italki_notes_list`,
`liessure.italki_note`) wrapping these three routes, so Claude can file notes he pastes in a chat.

## Scheduling help

Read only, from Gmail and the calendar, no italki sign-in:
- The accepted and reminder mails give every booked lesson's time and id; the calendar shows free
  time. Claude can say when the next lesson is, spot a week without one, and suggest slots that fit.
- Booking stays his: italki's teacher calendar is behind the sign-in. Claude can draft the message
  to the teacher asking for a time, for him to send.
- If he wants Claude to read a teacher's open slots or book, that needs a browser sign-in with a
  login in the BB Automation vault and his yes, and runs against the terms' automation clause.

## Pronunciation practice with tone feedback

Goal: a card shows 谢谢, he says it, and hears "syllable 2, xie: you said the 4th tone; it should be
the neutral tone", then the correct version.

`app/tones.py` (built) is the service-independent half: the tone each syllable should be *spoken* in
after sandhi (你好 is said ní hǎo; 不是 bú shì; 一个 yí gè, 一天 yì tiān, but 第一 and 一月 keep yī), and
the feedback sentence from one heard tone per syllable.

What hears the tone (researched 2 Dec 2026, vendor docs):

| Service | Heard tone per syllable? | Neutral tone? | Cost at ~300 tries a day | Data |
|---|---|---|---|---|
| Azure pronunciation assessment, zh-CN | No: phoneme accuracy scores only; prosody and "what was heard" alternatives are en-US only | n/a | about $0 to 15 a month (5 free hours) | Real-time audio not stored |
| AWS Transcribe, Google Speech-to-Text | No pronunciation assessment | n/a | n/a | n/a |
| iFlytek (Singapore host) | `tone_score`, per-phone `mono_tone`, "modulation error" flag; unclear if heard or expected | Yes in reference text | about $27 a month; 100k calls free for 3 months | Chinese provider |
| Alibaba `cn.word.score` | Yes: per character `tone` (0 to 4) and tone probabilities | Yes (0) | not published | Chinese provider, audio kept about 20 days |
| Tencent oral evaluation | Yes: `RefTone` vs `HypothesisTone` | No (1 to 4 only) | not published internationally | Chinese provider |
| SpeechSuper | Unknown (docs behind contact form) | ? | about $36 to 54 a month (2022 listing) | ? |
| Self-hosted pitch contour | Yes, our own: align to the known pinyin, pitch with parselmouth, classify each syllable's contour | Yes (short, low energy) | free, CPU | Stays home |

Chosen: **iFlytek** (his call, 2 Dec 2026). It's the one service that says per syllable that the tone
was wrong, and its free tier (100k calls over 3 months, then about $0.003 a call) covers practice.

Built (`app/ise.py`, `POST /api/tones/check`):
- The card plays the hanzi with the device's own Chinese voice (browser speech synthesis: free, no key).
- **Say it** records 16 kHz, 16-bit mono PCM in the page and posts it with the card's hanzi and pinyin.
- The server streams it to iFlytek (`wss://ise-api-sg.xf-yun.com/v2/ise`, HMAC-signed, `ent=cn_vip`,
  `read_word` up to four characters, `read_sentence` beyond). Only the Chinese characters go as the
  reference text; the API takes no digits or Latin.
- From the XML, each syllable's final (`is_yun=1`) gives `perr_msg` 2 or 3 for a wrong tone, and
  `mono_tone`. Where `mono_tone` differs from the expected tone it's taken as the heard tone ("you said
  the 4th tone"); where it repeats the expected tone (the docs don't say which it is) the answer is only
  "the tone was off". To be checked on the first real recordings.
- `tones.feedback` then names the syllable and the tone it should be, after sandhi, and the card says it
  and plays the word again. Missed syllables and wrong finals are returned too.

Settings: `ISE_APP_ID`, `ISE_API_KEY`, `ISE_API_SECRET` (from the iFlytek global console's ISE app),
`ISE_HOST` (default the Singapore host). Without them the Say it button doesn't show.

Waiting on him: an iFlytek global account (global.xfyun.cn) and an ISE app's three keys, then a deploy.
Recordings go to iFlytek, a Chinese provider; he said that's fine for Chinese practice.
