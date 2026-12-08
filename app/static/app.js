// Liessure front end: an endless feed of things that are better than a scroll.
"use strict";

const LABELS = {
  wikipedia: "Wikipedia", news: "News", game: "Games", video: "Videos", movie: "Movies",
  show: "Series", song: "Music", photo: "Photos", language: "Telugu", homelab: "Home lab",
  job: "Jobs", skill: "Skills", telemetry: "Lab health", home: "Home", math: "Math", recall: "Recall", todo: "To do", infosec: "Infosec", bite: "Bite-size", lesson: "Lessons", career: "Careers", kquiz: "K-drama", geoquiz: "Geography", mylab: "Your lab", focus: "Focus", trivia: "Jeopardy!", exercise: "Exercise", recommend: "Recommendations", session: "Claude sessions",
};
const android = window.LiessureAndroid || null; // injected by the Android app
// The page's own words in the reader's language (/api/me's lang); cards carry their own.
let UI_LANG = "en";
const UI = {
  es: {
    "Open": "Abrir", "Details": "Detalles", "Hide details": "Ocultar", "Hide": "Ocultar", "Play here": "Reproducir",
    "Everything": "Todo", "Check": "Comprobar", "Hint": "Pista", "Show answer": "Ver respuesta",
    "Scratch pad": "Borrador", "Help me fix it": "Ayúdame", "Your answer": "Tu respuesta",
    "Wikipedia": "Wikipedia", "News": "Noticias", "Videos": "Vídeos", "Movies": "Películas", "Series": "Series",
    "Music": "Música", "Photos": "Fotos", "Math": "Mates", "Recall": "Repaso", "Bite-size": "Bocados",
    "Lessons": "Lecciones", "Home": "Casa", "Languages": "Idiomas", "Careers": "Carreras",
    "Make flashcards": "Hacer tarjetas", "Making…": "Haciendo…", "Made": "Hechas", "Couldn't make them": "No se pudieron hacer",
    "Show answer": "Ver respuesta", "Again": "Otra vez", "Good": "Bien", "Next in": "Próxima en", "day": "día",
    "days": "días", "Back in a few minutes": "Vuelve en unos minutos", "Couldn't save that": "No se pudo guardar",
    "Exit flashcards": "Salir de tarjetas", "All done for now.": "Todo listo por ahora.", "Flashcards": "Tarjetas",
    "Study selected": "Estudiar las elegidas", "Close": "Cerrar", "New deck": "Mazo nuevo", "Deck name": "Nombre del mazo",
    "Create": "Crear", "Add a card": "Añadir una tarjeta", "Front": "Frente", "Back": "Reverso", "Add": "Añadir",
    "Import (CSV, Quizlet export, Anki .apkg)": "Importar (CSV, Quizlet, Anki .apkg)", "Import": "Importar",
    "No decks yet: make one or import one.": "Aún no hay mazos: crea o importa uno.", "Delete deck": "Borrar mazo",
    "cards": "tarjetas", "due": "pendientes", "Added.": "Añadida.", "Importing…": "Importando…",
    "Imported": "Importadas", "Couldn't import that": "No se pudo importar",
    "Teacher's notes (to Practice)": "Notas de la profesora (a Practice)", "Paste the notes from the lesson chat": "Pega las notas del chat de la clase",
    "About the class (optional)": "Sobre la clase (opcional)", "Send notes": "Enviar notas", "Send PDF": "Enviar PDF",
    "Sent to Practice as a draft. Review it there to make the cards.": "Enviado a Practice como borrador. Revísalo allí para hacer las tarjetas.",
    "Open Practice": "Abrir Practice", "Sending…": "Enviando…",
    "Lesson (optional)": "Clase (opcional)", "Make cards": "Hacer tarjetas", "Hear it": "Escuchar", "Say it": "Decirlo", "Checking…": "Revisando…",
    "Listening…": "Escuchando…", "No microphone": "Sin micrófono", "Missed syllable": "Faltó la sílaba",
    "Couldn't check that": "No se pudo revisar", "Cards from PDF": "Tarjetas desde PDF", "already in the deck": "ya en el mazo",
    "Couldn't tick it off the To Do list": "No se pudo marcar en la lista",
    "Listen": "Escuchar", "Stop": "Parar", "Skip": "Saltar", "Loading…": "Cargando…", "Starting…": "Empezando…",
    "Nothing more to read right now.": "No hay más para leer ahora.",
    "To do": "Pendiente", "Study further": "Estudiar más", "Implement": "Implementar",
    "On the To Do list": "En la lista", "Couldn't add it to the To Do list": "No se pudo añadir a la lista",
    "What is…?": "¿Qué es…?", "Not quite. Try again, or show the answer.": "Casi. Inténtalo otra vez o mira la respuesta.",
    "Answer": "Respuesta",
    "Lyrics": "Letra", "Hide lyrics": "Ocultar letra", "Lyrics from": "Letra de",
    "follows the song when you play it here": "sigue la canción si la reproduces aquí",
    "No lyrics found for this song.": "No se encontró la letra.", "Couldn't get the lyrics right now.": "No se pudo cargar la letra.",
    "Done": "Hecho", "Not now": "Ahora no", "Nice.": "¡Bien!", "exercise": "ejercicio", "exercises": "ejercicios",
    "today": "hoy", "Okay, no exercise for a couple of hours.": "Vale, nada de ejercicio por un par de horas.",
    "Get it": "Conseguir", "Requesting…": "Pidiendo…", "Requested": "Pedido", "Already requested": "Ya pedido",
    "Couldn't request it": "No se pudo pedir",
    "Map": "Mapa", "Hide map": "Ocultar mapa", "Open in Maps": "Abrir en Mapas",
    "approximate route (straight lines between places)": "ruta aproximada (líneas rectas entre lugares)",
    "Search cards you've seen": "Buscar tarjetas que ya viste", "Later": "Después", "Done": "Hecho",
    "Done ✓": "Hecho ✓", "Later ↻": "Después ↻", "Back again": "De nuevo", "empty": "vacío",
    "Back to the feed": "Volver al feed", "Remove from Later": "Quitar de Después", "Found": "Encontradas",
    "Nothing found.": "No hay resultados.",
    "Not interested": "No me interesa", "Right!": "¡Correcto!", "Not quite.": "Casi, pero no.",
    "Right. You remembered it.": "Correcto. Lo recordaste.", "Not quite. It'll come back sooner.": "Casi. Volverá pronto.",
    "K-drama": "K-drama", "Hide everything about:": "Ocultar todo sobre:", "Hide": "Ocultar",
    "a word, e.g. golf": "una palabra, p. ej. golf", "Just this card": "Solo esta tarjeta",
    "Hidden topics: ": "Temas ocultos: ", "sports": "deportes", "alcohol": "alcohol",
    "animal products": "productos animales",
    // Card labels and buttons the server writes in English (tl() translates each " · " part).
    "Movie on Jellyfin": "Película en Jellyfin", "Series on Jellyfin": "Serie en Jellyfin",
    "Episode on Jellyfin": "Episodio en Jellyfin", "Next up on Jellyfin": "Lo siguiente en Jellyfin",
    "Song": "Canción", "Photo in Immich": "Foto en Immich", "Memory in Immich": "Recuerdo en Immich",
    "On this day": "Un día como hoy", "Video": "Vídeo", "Nebula": "Nebula", "Wikipedia": "Wikipedia",
    "Game on RomM": "Juego en RomM", "solar": "energía solar", "weather": "el tiempo",
    "puzzle": "acertijo", "combinatorics": "combinatoria", "algebra": "álgebra", "fractions": "fracciones",
    "geometry": "geometría", "mental arithmetic": "cálculo mental", "number theory": "teoría de números",
    "percentages": "porcentajes", "probability": "probabilidad", "sequences": "sucesiones",
    "Play in Symfonium": "Reproducir en Symfonium", "Album": "Álbum", "Tutor me": "Explícamelo paso a paso",
    "Watch the trailer": "Ver el tráiler", "Watch a lesson here": "Ver una lección aquí", "Hear it": "Escuchar",
    "More info": "Más información", "Open link": "Abrir enlace", "Search": "Buscar", "Original": "Original",
    "Play in browser": "Jugar en el navegador", "Play in Argosy": "Jugar en Argosy",
    "Taken": "Tomada", "Where": "Dónde", "Coordinates": "Coordenadas", "Camera": "Cámara", "Lens": "Objetivo",
    "Exposure": "Exposición", "Size": "Tamaño", "Map": "Mapa", "What's nearby": "Qué hay cerca",
    "Description": "Descripción", "Details": "Detalles", "Geography": "Geografía", "Jeopardy!": "Jeopardy!",
    "Focus": "Enfoque", "What you're studying": "Lo que estás estudiando", "Start studying it": "Empezar a estudiarlo",
    "Cards that make you better at it, from its own docs, blog and changelog.":
      "Tarjetas para mejorar en ello, de su propia documentación, blog y novedades.",
    "Stop studying this": "Dejar de estudiarlo", "Saving…": "Guardando…", "Couldn't add it": "No se pudo añadir",
    "Added. Its first cards are being written; they'll turn up in the feed and under the Focus chip.":
      "Añadido. Se están escribiendo sus primeras tarjetas; aparecerán en el feed y en el chip Enfoque.",
    "new": "novedad", "Topic, e.g. Cloudflare": "Tema, p. ej. cerámica",
    "Why: e.g. use all of its capabilities, at work and in the home lab": "Por qué: p. ej. para empezar a hacer piezas en casa",
    "Sources, one per line (optional): a docs site, its llms.txt, a blog feed": "Fuentes, una por línea (opcional): un sitio, su llms.txt, el feed de un blog",
  },
};
const t = (s) => (UI[UI_LANG] && UI[UI_LANG][s]) || s;
// A label the server wrote in English ("Math · puzzle", "On this day, 2 years ago · Kyoto"), part by part.
const AGO = { es: (n) => `Un día como hoy, hace ${n} año${n === "1" ? "" : "s"}` };
function tl(s) {
  if (!s || !UI[UI_LANG]) return s;
  return String(s).split(" · ").map((part) => {
    const ago = /^On this day, (\d+) years? ago$/.exec(part);
    if (ago && AGO[UI_LANG]) return AGO[UI_LANG](ago[1]);
    return t(part);
  }).join(" · ");
}
const feed = document.getElementById("feed");
const sentinel = document.getElementById("sentinel");
const chips = document.getElementById("chips");
let filter = new Set();
let loading = false;
let generation = 0;
let configured = [];
let offline = false;
let shown = new Set(); // keys of cards on screen, so saved ones aren't repeated

// The last cards the server sent, kept so there's something to read when the
// network drops (see sw.js for the page and images).
const SAVED_KEY = "liessure.lastCards";
const SAVED_MAX = 60;
const cardKey = (c) => c.kind + ":" + (c.ref || c.url);
function savedCards() {
  try { return JSON.parse(localStorage.getItem(SAVED_KEY)) || []; } catch { return []; }
}
function saveCards(cards) {
  const keys = new Set(cards.map(cardKey));
  const kept = [...cards, ...savedCards().filter((c) => !keys.has(cardKey(c)))].slice(0, SAVED_MAX);
  try { localStorage.setItem(SAVED_KEY, JSON.stringify(kept)); } catch {}
}

const params = new URLSearchParams(location.search);
if (params.get("from") === "reddit") document.getElementById("banner").hidden = false;

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

let lastCard = null; // the card last opened or played, offered as context for an idea
function report(c, action) {
  lastCard = c;
  if (!c.ref) return;
  // The card's own words go along so it can come back as a recall question later.
  const body = JSON.stringify({ kind: c.kind, ref: c.ref, action, title: c.title, subtitle: c.subtitle || "",
    text: (c.blurb || "").slice(0, 4000), url: c.url || "" });
  fetch("/api/event", { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true }).catch(() => {});
}

// Google's Translate app claims translate.google.com links and drops the text in them, so on Android
// the text goes to the app the way the text-selection "Translate" does (PROCESS_TEXT); the web link is
// the fallback (newer app versions open it in place when Translate isn't installed).
function openTranslate(tr, url) {
  if (!android) return openUrl(url);
  const e = encodeURIComponent;
  openUrl("intent:#Intent;action=android.intent.action.PROCESS_TEXT;type=text/plain;" +
    "package=com.google.android.apps.translate;B.android.intent.extra.PROCESS_TEXT_READONLY=true;" +
    `S.android.intent.extra.PROCESS_TEXT=${e(tr.text)};S.browser_fallback_url=${e(url)};end`);
}

function openUrl(url, inApp) {
  // Jellyfin's phone app takes no deep links, so the Android app shows its web page itself.
  if (android && inApp && android.openInApp) android.openInApp(url);
  else if (android) android.openUrl(url);
  else window.open(url, "_blank", "noopener");
}

// An image source that is briefly down (Immich or Jellyfin restarting, /img
// answering 502) used to leave the card as bare text for good. Try again a
// couple of times before giving up; the "try" parameter only defeats the
// browser's memory of the failure, the server ignores it.
const IMAGE_RETRY_MS = [2000, 6000];

function retryImage(img, src) {
  let attempt = 0;
  img.onerror = () => {
    if (attempt >= IMAGE_RETRY_MS.length) { img.remove(); return; }
    const wait = IMAGE_RETRY_MS[attempt++];
    setTimeout(() => {
      if (!img.isConnected) return; // the card left the page meanwhile
      img.src = src + (src.includes("?") ? "&" : "?") + "try=" + attempt;
    }, wait);
  };
  img.src = src;
}

// "2024-05-03" -> "Friday, May 3, 2024 · 2 years ago" (or "viernes, 3 de mayo de 2024 · hace 2 años").
function photoDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  if (!m) return "";
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  let out;
  try {
    out = d.toLocaleDateString(UI_LANG, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  } catch { out = iso.slice(0, 10); }
  const now = new Date();
  let years = now.getFullYear() - d.getFullYear();
  if (now.getMonth() < d.getMonth() || (now.getMonth() === d.getMonth() && now.getDate() < d.getDate())) years--;
  try {
    const rel = new Intl.RelativeTimeFormat(UI_LANG, { numeric: "auto" });
    if (years >= 1) out += " · " + rel.format(-years, "year");
    else {
      const days = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - d) / 86400000);
      if (days >= 0 && days < 60) out += " · " + rel.format(-days, "day");
      else if (days >= 60) out += " · " + rel.format(-Math.floor(days / 30), "month");
    }
  } catch { /* no relative time in this browser: the date alone */ }
  return out;
}

function renderCard(c) {
  const card = el("article", "card " + c.kind);
  card.card = c; // podcast mode finds the readable cards on the page
  if (c.ref && !c.again) watchViews(card);
  if (c.image) {
    const img = el("img", "media");
    img.loading = "lazy";
    img.alt = "";
    retryImage(img, c.image);
    card.append(img);
  }
  if (c.again) card.classList.add("again");
  enableSwipe(card, c);
  const body = el("div", "body");
  if (c.again) body.append(el("div", "label", "↻ " + t("Back again")));
  const nope = el("button", "nope", "✕");
  nope.title = nope.ariaLabel = t("Not interested");
  nope.onclick = () => notInterested(c, card);
  body.append(nope);
  body.append(el("div", "label", tl(c.label)));
  // A photo's date, written out in the reader's language, where it's seen without opening details.
  const taken = c.photo && c.photo.when ? photoDate(c.photo.when) : "";
  const untitled = taken && c.title === c.photo.when; // no place: the title was the bare date
  body.append(el("h2", "title", untitled ? taken : c.title));
  if (taken && !untitled) body.append(el("div", "photo-date", "📅 " + taken));
  if (c.subtitle) body.append(el("div", "subtitle", c.kind === "photo" ? tl(c.subtitle) : c.subtitle));
  if (c.why) body.append(el("p", "why", c.why));
  if (c.blurb) {
    const p = el("p", "blurb clamp", c.blurb);
    let read = false;
    p.onclick = () => {
      p.classList.toggle("clamp");
      // Reading it in the feed counts too: it can come back as a recall question.
      if (!read && !p.classList.contains("clamp")) { read = true; report(c, "read"); }
    };
    body.append(p);
  }

  if (c.quiz && (c.quiz.choices || c.quiz.answer !== undefined)) body.append(renderQuiz(c));
  if (c.flash) body.append(renderFlash(c, card));
  if (c.exercise && c.exercise.id) body.append(renderExercise(c, card));
  if (c.request && c.request.tmdb) {
    // Get it: a Jellyseerr request; Radarr or Sonarr fetch it into the library.
    const get = el("button", "primary", "⬇ " + t("Get it"));
    get.onclick = async () => {
      get.disabled = true;
      get.textContent = t("Requesting…");
      try {
        const r = await fetch("/api/recommend/get", { method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify(c.request) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j.detail || r.status);
        get.textContent = j.status === "already requested" ? "✓ " + t("Already requested") : "✓ " + t("Requested");
        report(c, "play");
      } catch (e) { get.textContent = "⬇ " + t("Get it"); get.disabled = false; alert(t("Couldn't request it") + ": " + e.message); }
    };
    actions.prepend(get);
  }

  const actions = el("div", "actions");
  if (c.more && c.more.url) {
    // Long text (a job description) fetched the first time it's opened, shown as text.
    const box = el("div", "more");
    box.hidden = true;
    const btn = el("button", "", c.more.label || "More");
    let loaded = false;
    btn.onclick = async () => {
      box.hidden = !box.hidden;
      btn.textContent = box.hidden ? (c.more.label || "More") : "Hide";
      if (box.hidden || loaded) return;
      box.textContent = "Loading…";
      try {
        const r = await fetch(c.more.url);
        if (!r.ok) throw new Error(r.status);
        box.textContent = (await r.json()).text || "Nothing to show.";
        loaded = true;
      } catch {
        box.textContent = "Couldn't load it right now.";
      }
    };
    actions.append(btn);
    body.append(box);
  }
  if ((c.details && c.details.length) || (c.photo && c.photo.id)) {
    const more = el("div", "details");
    more.hidden = true;
    if (c.details && c.details.length) {
      const dl = el("dl");
      for (const d of c.details) {
        if (d.url) continue;
        dl.append(el("dt", "", tl(d.label)), el("dd", "", d.value));
      }
      more.append(dl);
      const links = el("div", "actions");
      for (const d of c.details.filter((x) => x.url)) {
        const l = el("a", "", tl(d.label));
        l.href = d.url;
        l.onclick = (e) => { e.preventDefault(); openUrl(d.url); };
        links.append(l);
      }
      more.append(links);
    }
    if (c.photo && c.photo.id) {
      const found = el("p", "why");
      const ident = el("button", "", "Identify");
      ident.onclick = async () => {
        ident.disabled = true;
        found.textContent = "Looking at it…";
        try {
          const r = await fetch(`/api/photo/${c.photo.id}/identify`, { method: "POST" });
          if (!r.ok) throw new Error(r.status);
          found.textContent = (await r.json()).text;
        } catch {
          found.textContent = "Couldn't identify it right now.";
          ident.disabled = false;
        }
      };
      const claude = el("button", "", "Ask Claude");
      claude.onclick = () => askClaude(c);
      const row = el("div", "actions");
      row.append(ident, claude);
      more.append(row, found);
    }
    const label = c.details_label || t("Details");
    const toggle = el("button", "", label);
    toggle.onclick = () => { more.hidden = !more.hidden; toggle.textContent = more.hidden ? label : t("Hide details"); };
    actions.append(toggle);
    body.append(more);
  }
  if (c.embed && c.embed.src) {
    const play = el("button", "primary", "▶ " + (tl(c.embed.label) || t("Play here")));
    play.onclick = () => { playInline(card, c.embed); play.remove(); report(c, "play"); };
    actions.append(play);
  }
  // A place: Map shows it in the card (OpenStreetMap), with a way out to the phone's maps app.
  const g = c.geo && c.geo.lat != null ? c.geo
    : (c.photo && c.photo.lat != null ? { lat: c.photo.lat, lon: c.photo.lon, name: c.title } : null);
  if (g) {
    const mapBtn = el("button", "", t("Map"));
    let shown = null;
    mapBtn.onclick = () => {
      if (shown) { shown.remove(); shown = null; mapBtn.textContent = t("Map"); return; }
      shown = el("div", "map");
      const f = document.createElement("iframe");
      const d = 0.02;
      f.src = "https://www.openstreetmap.org/export/embed.html?" + new URLSearchParams({
        bbox: [g.lon - d, g.lat - d * 0.6, g.lon + d, g.lat + d * 0.6].join(","), layer: "mapnik",
        marker: `${g.lat},${g.lon}` });
      f.loading = "lazy";
      const out = el("a", "", t("Open in Maps"));
      const geoUri = `geo:${g.lat},${g.lon}?q=${g.lat},${g.lon}(${encodeURIComponent(g.name || "")})`;
      const osm = `https://www.openstreetmap.org/?mlat=${g.lat}&mlon=${g.lon}#map=14/${g.lat}/${g.lon}`;
      out.href = osm;
      out.onclick = (e) => { e.preventDefault(); openUrl(android ? geoUri : osm); };
      shown.append(f, out);
      body.insertBefore(shown, actions);
      mapBtn.textContent = t("Hide map");
      const box = shown;
      drawRoute(c, g, box, f);
    };
    actions.append(mapBtn);
  }
  if (c.kind === "song" && c.ref) actions.append(lyricsButton(c, card, body, actions));
  if (LISTENS.has(c.kind)) actions.append(listenButton(c));
  if (CAN_TODO && c.kind !== "todo" && c.title) {
    // Onto the To Do list: to read up on it, or to build it.
    const td = el("button", "", "＋ " + t("To do"));
    td.onclick = () => {
      const pick = el("div", "quiz-row");
      const done = (msg) => { pick.remove(); td.textContent = msg; };
      for (const [why, label] of [["study", t("Study further")], ["implement", t("Implement")]]) {
        const b = el("button", "chip", label);
        b.onclick = async () => {
          pick.querySelectorAll("button").forEach((x) => { x.disabled = true; });
          try {
            const r = await fetch("/api/todo/from-card", { method: "POST", headers: { "content-type": "application/json" },
              body: JSON.stringify({ card: { title: c.title, subtitle: c.subtitle, blurb: c.blurb, url: c.url }, why }) });
            if (!r.ok) throw new Error((await r.json().catch(() => ({}))).detail || r.status);
            done("✓ " + t("On the To Do list"));
            td.disabled = true;
          } catch (e) { done("＋ " + t("To do")); alert(t("Couldn't add it to the To Do list") + ": " + e.message); }
        };
        pick.append(b);
      }
      td.after(pick);
      td.onclick = null;
    };
    actions.append(td);
  }
  if (MAKES_FLASHCARDS.has(c.kind)) {
    const mk = el("button", "", t("Make flashcards"));
    mk.onclick = async () => {
      mk.disabled = true;
      mk.textContent = t("Making…");
      try {
        const r = await fetch("/api/decks/from-card", { method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ card: c }) });
        if (!r.ok) throw new Error(r.status);
        const made = (await r.json()).made;
        mk.textContent = `${t("Made")} ${made.length} 🃏`;
      } catch {
        mk.textContent = t("Couldn't make them");
        mk.disabled = false;
      }
    };
    actions.append(mk);
  }
  if (c.url) {
    const go = el("a", (c.embed && c.embed.src) || c.quiz ? "" : "primary", tl(c.open_label) || t("Open"));
    go.href = c.url;
    go.target = "_blank";
    go.rel = "noopener";
    go.onclick = (e) => {
      e.preventDefault();
      report(c, "open");
      if (c.translate && c.translate.text) openTranslate(c.translate, c.url); else openUrl(c.url, c.open_in_app);
    };
    actions.append(go);
  }
  for (const a of c.actions || []) {
    if (a.speak) {
      const b = el("button", "", tl(a.label));
      b.onclick = () => speak(a.speak);
      actions.append(b);
      continue;
    }
    if (a.app) {
      if (!android) continue; // app launch only makes sense on the phone
      const b = el("button", "", tl(a.label));
      b.onclick = () => {
        if (a.song && android.playSong) {
          android.playSong(a.app, a.song.title || "", a.song.artist || "", a.song.album || "");
          report(c, "play");
        } else android.launchApp(a.app);
      };
      actions.append(b);
    } else if (a.url) {
      if (a.android && !android) continue; // e.g. argosy:// only means something on the phone
      const l = el("a", "", tl(a.label));
      l.href = a.url;
      l.onclick = (e) => {
        e.preventDefault();
        if (a.assist) assisted(c, a.assist);
        if (a.translate) openTranslate(a.translate, a.url); else openUrl(a.url, a.in_app);
      };
      actions.append(l);
    }
  }
  body.append(actions);
  card.append(body);

  if (c.image) card.querySelector(".media").onclick = () => { report(c, "open"); openUrl(c.url, c.open_in_app); };
  return card;
}

// ------------------------------------------------------------------ map routes
// "The pipeline runs from A to B": the server names and finds the places; Leaflet draws a dashed line
// between them (straight segments, so approximate). Falls back to the plain pin when there's no route.
let leaflet = null;
function loadLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (leaflet) return leaflet;
  const base = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/";
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = base + "leaflet.min.css";
  document.head.append(css);
  leaflet = new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = base + "leaflet.min.js";
    s.onload = () => ok(window.L);
    s.onerror = () => { leaflet = null; fail(new Error("leaflet")); };
    document.head.append(s);
  });
  return leaflet;
}

async function drawRoute(c, g, box, pinFrame) {
  if (!c.blurb && !c.subtitle) return;
  let points = [];
  try {
    const r = await fetch("/api/geo/route", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ card: { title: c.title, subtitle: c.subtitle, blurb: c.blurb, geo: c.geo } }) });
    points = (await r.json()).points || [];
  } catch { return; }
  if (points.length < 2 || !box.isConnected) return;
  let L;
  try { L = await loadLeaflet(); } catch { return; }
  if (!box.isConnected) return;
  const div = el("div", "route-map");
  pinFrame.replaceWith(div);
  const m = L.map(div, { scrollWheelZoom: false });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    { maxZoom: 18, attribution: "© OpenStreetMap" }).addTo(m);
  const ll = points.map((p) => [p.lat, p.lon]);
  L.polyline(ll, { color: "#d33", weight: 4, dashArray: "8 8" }).addTo(m);
  points.forEach((p, i) => L.circleMarker([p.lat, p.lon], { radius: i === 0 || i === points.length - 1 ? 7 : 4,
    color: "#d33", fillOpacity: 1 }).bindTooltip(p.name).addTo(m));
  if (g) L.marker([g.lat, g.lon]).bindTooltip(g.name || c.title).addTo(m);
  m.fitBounds(L.latLngBounds(g ? ll.concat([[g.lat, g.lon]]) : ll), { padding: [20, 20] });
  div.after(el("p", "why", `${points.map((p) => p.name).join(" → ")} · ${t("approximate route (straight lines between places)")}`));
}

// ------------------------------------------------------------------ flashcards
const MAKES_FLASHCARDS = new Set(["wikipedia", "news", "bite", "infosec", "homelab"]);
let study = null; // flashcard-only mode: {decks: [ids], skip: [ids]}

// Front shown; Show answer reveals the back; Again (soon) or Good (spaced out).
function renderFlash(c, cardEl) {
  const box = el("div", "quiz");
  const back = el("p", "flash-back", c.flash.back);
  back.hidden = true;
  const showBtn = el("button", "primary", t("Show answer"));
  const row = el("div", "quiz-row");
  row.hidden = true;
  const result = el("p", "quiz-result");
  const grade = async (good) => {
    row.querySelectorAll("button").forEach((b) => { b.disabled = true; });
    try {
      const pr = String(c.flash.id).startsWith("pr:");
      const r = await fetch(pr ? "/api/practice/grade" : `/api/flashcards/${c.flash.id}/grade`, { method: "POST",
        headers: { "content-type": "application/json" }, body: JSON.stringify(pr ? { id: c.flash.id, good } : { good }) });
      if (!r.ok) throw new Error(String(r.status));
      const g = await r.json();
      const days = Math.max(0, Math.round((g.due * 1000 - Date.now()) / 86400000));
      result.textContent = good ? `${t("Next in")} ${days} ${t(days === 1 ? "day" : "days")}` : t("Back in a few minutes");
    } catch { result.textContent = t("Couldn't save that"); }
    if (study) setTimeout(nextStudyCard, 500);
  };
  const again = el("button", "", t("Again"));
  const good = el("button", "primary", t("Good"));
  again.onclick = () => grade(false);
  good.onclick = () => grade(true);
  row.append(again, good);
  showBtn.onclick = () => { back.hidden = false; row.hidden = false; showBtn.remove(); report(c, "play"); };
  box.append(showBtn, back, row, result);
  if (c.flash.hanzi) box.append(toneRow(c.flash.hanzi, c.flash.pinyin || ""));
  else if (/[\u3400-\u9fff]/.test(c.title)) box.append(toneRow(c.title, (c.flash.back || "").split("\n")[0]));
  return box;
}

// Chinese cards: hear it (the device's own Chinese voice) and, with the tone check set up, say it and
// hear which syllable's tone was off.
let TONE_CHECK = false;

function hearIt(hanzi) {
  const u = new SpeechSynthesisUtterance(hanzi.replace(/[A-Za-z]+/g, ""));
  u.lang = "zh-CN";
  u.rate = 0.8;
  const v = speechSynthesis.getVoices().find((x) => /^zh[-_]CN/i.test(x.lang));
  if (v) u.voice = v;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

function toneRow(hanzi, pinyin) {
  const row = el("div", "quiz-row");
  const out = el("p", "quiz-result");
  const hear = el("button", "", "🔊 " + t("Hear it"));
  hear.onclick = () => hearIt(hanzi);
  row.append(hear);
  if (TONE_CHECK && navigator.mediaDevices) {
    const say = el("button", "", "🎙 " + t("Say it"));
    let rec = null;
    say.onclick = async () => {
      if (rec) { say.disabled = true; out.textContent = t("Checking…"); return rec.stop(); }
      try { rec = await recordPcm(); } catch { out.textContent = t("No microphone"); return; }
      say.textContent = "⏹ " + t("Done");
      out.textContent = t("Listening…");
      const pcm = await rec.done;
      rec = null;
      try {
        const r = await fetch("/api/tones/check?" + new URLSearchParams({ hanzi, pinyin }),
          { method: "POST", body: pcm });
        const j = await r.json();
        if (!r.ok) throw new Error(j.detail || "");
        const extra = j.missed.length ? ` ${t("Missed syllable")} ${j.missed.join(", ")}.` : "";
        out.textContent = j.summary + extra;
        if (j.misses.length) setTimeout(() => hearIt(hanzi), 400);
      } catch (e) { out.textContent = e.message || t("Couldn't check that"); }
      say.disabled = false;
      say.textContent = "🎙 " + t("Say it");
    };
    row.append(say);
  }
  const box = el("div", "");
  box.append(row, out);
  return box;
}

// 16 kHz, 16-bit mono PCM from the microphone, until stop() (or 15 seconds).
async function recordPcm() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true } });
  const ctx = new AudioContext({ sampleRate: 16000 });
  const src = ctx.createMediaStreamSource(stream);
  const node = ctx.createScriptProcessor(4096, 1, 1);
  const parts = [];
  node.onaudioprocess = (e) => parts.push(new Float32Array(e.inputBuffer.getChannelData(0)));
  src.connect(node);
  node.connect(ctx.destination);
  let finish;
  const done = new Promise((res) => { finish = res; });
  const stop = () => {
    clearTimeout(timer);
    node.disconnect(); src.disconnect();
    stream.getTracks().forEach((tr) => tr.stop());
    ctx.close();
    const n = parts.reduce((a, p) => a + p.length, 0);
    const pcm = new Int16Array(n);
    let i = 0;
    for (const p of parts) for (const x of p) pcm[i++] = Math.max(-1, Math.min(1, x)) * 0x7fff;
    finish(pcm.buffer);
  };
  const timer = setTimeout(stop, 15000);
  return { stop, done };
}

async function nextStudyCard() {
  if (!study) return;
  let c = null;
  try {
    const q = new URLSearchParams({ decks: study.decks.join(","), skip: study.skip.join(",") });
    c = (await (await fetch("/api/flashcards/next?" + q)).json()).card;
  } catch {}
  const exit = el("button", "chip", "✕ " + t("Exit flashcards"));
  exit.onclick = () => { study = null; reset(); };
  feed.replaceChildren(exit);
  if (!c) {
    feed.append(el("div", "empty", t("All done for now.")));
    return;
  }
  study.skip.push(c.flash.id);
  feed.append(renderCard(c));
  scrollTo({ top: 0 });
}

function startStudy(deckIds) {
  study = { decks: deckIds, skip: [] };
  searching = true;
  generation++;
  nextStudyCard();
}

// The decks dialog: pick decks to study, make a deck, add a card, import CSV / Anki .apkg.
const deckDialog = (() => {
  const d = el("dialog", "ideas");
  d.innerHTML = `<form method="dialog"><h2></h2><div class="deck-list"></div>
    <div class="actions"><button class="primary" value="study" type="button"></button><button value="close"></button></div>
    <h3 class="sub"></h3><div class="quiz-row"><input class="new-deck" maxlength="80"><button type="button" class="mk-deck"></button></div>
    <h3 class="sub add-h"></h3><div class="quiz-row"><select class="add-deck"></select></div>
    <div class="quiz-row"><input class="front" maxlength="2000"><input class="back" maxlength="4000"><button type="button" class="add-card"></button></div>
    <h3 class="sub imp-h"></h3><div class="quiz-row"><input type="file" class="file" accept=".csv,.tsv,.txt,.apkg,.colpkg"><button type="button" class="imp"></button></div>
    <h3 class="sub itk-h"></h3><textarea class="itk-notes" rows="5" maxlength="200000"></textarea>
    <div class="quiz-row"><input class="itk-lesson" maxlength="4000"><button type="button" class="itk"></button></div>
    <div class="quiz-row"><input type="file" class="itk-pdf" accept=".pdf,application/pdf"><button type="button" class="itk-up"></button></div>
    <p class="why status"></p></form>`;
  document.body.append(d);
  return d;
})();

async function openDecks() {
  const d = deckDialog;
  const $ = (s) => d.querySelector(s);
  $("h2").textContent = t("Flashcards");
  $('button[value="study"]').textContent = t("Study selected");
  $('button[value="close"]').textContent = t("Close");
  $("h3.sub").textContent = t("New deck");
  $(".new-deck").placeholder = t("Deck name");
  $(".mk-deck").textContent = t("Create");
  $(".add-h").textContent = t("Add a card");
  $(".front").placeholder = t("Front");
  $(".back").placeholder = t("Back");
  $(".add-card").textContent = t("Add");
  $(".imp-h").textContent = t("Import (CSV, Quizlet export, Anki .apkg)");
  $(".imp").textContent = t("Import");
  $(".itk-h").textContent = t("Teacher's notes (to Practice)");
  $(".itk-notes").placeholder = t("Paste the notes from the lesson chat");
  $(".itk-lesson").placeholder = t("About the class (optional)");
  $(".itk").textContent = t("Send notes");
  $(".itk-up").textContent = t("Send PDF");
  const status = $(".status");
  const refresh = async () => {
    const decks = (await (await fetch("/api/decks")).json()).decks;
    const list = $(".deck-list");
    list.replaceChildren();
    $(".add-deck").replaceChildren(...decks.map((k) => { const o = el("option", "", k.name); o.value = k.id; return o; }));
    if (!decks.length) list.append(el("p", "why", t("No decks yet: make one or import one.")));
    for (const k of decks) {
      const row = el("label", "deck-row");
      const cb = el("input");
      cb.type = "checkbox";
      cb.value = k.id;
      cb.checked = true;
      const del = el("button", "chip", "🗑");
      del.type = "button";
      del.onclick = async (e) => {
        e.preventDefault();
        if (!confirm(`${t("Delete deck")} "${k.name}"?`)) return;
        await fetch(`/api/decks/${k.id}`, { method: "DELETE" });
        refresh();
      };
      row.append(cb, el("span", "", ` ${k.name} · ${k.cards} ${t("cards")} · ${k.due} ${t("due")} `), del);
      list.append(row);
    }
  };
  $('button[value="study"]').onclick = () => {
    const ids = [...d.querySelectorAll(".deck-list input:checked")].map((x) => x.value);
    d.close();
    startStudy(ids);
  };
  $(".mk-deck").onclick = async () => {
    const name = $(".new-deck").value.trim();
    if (!name) return;
    await fetch("/api/decks", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name }) });
    $(".new-deck").value = "";
    refresh();
  };
  $(".add-card").onclick = async () => {
    const front = $(".front").value.trim(), back = $(".back").value.trim();
    if (!front || !back || !$(".add-deck").value) return;
    await fetch(`/api/decks/${$(".add-deck").value}/cards`, { method: "POST",
      headers: { "content-type": "application/json" }, body: JSON.stringify({ front, back }) });
    $(".front").value = $(".back").value = "";
    status.textContent = t("Added.");
    refresh();
  };
  $(".imp").onclick = async () => {
    const f = $(".file").files[0];
    if (!f) return;
    status.textContent = t("Importing…");
    const r = await fetch("/api/decks/import?" + new URLSearchParams({ filename: f.name }), { method: "POST", body: f });
    const j = await r.json().catch(() => ({}));
    status.textContent = r.ok ? `${t("Imported")} ${j.cards} ${t("cards")}` : (j.detail || t("Couldn't import that"));
    refresh();
  };
  // Lesson cards live in Practice: notes go there as a draft lesson, reviewed and published there.
  const itkDone = async (r) => {
    const j = await r.json().catch(() => ({}));
    if (r.ok) {
      status.replaceChildren(t("Sent to Practice as a draft. Review it there to make the cards.") + " ");
      const a = el("a", "", t("Open Practice"));
      a.href = j.review;
      a.target = "_blank";
      a.rel = "noopener";
      status.append(a);
      $(".itk-notes").value = $(".itk-lesson").value = "";
    } else status.textContent = j.detail || t("Couldn't import that");
  };
  $(".itk").onclick = async () => {
    const text = $(".itk-notes").value.trim();
    if (!text) return;
    status.textContent = t("Sending…");
    await itkDone(await fetch("/api/practice/notes", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ text, description: $(".itk-lesson").value.trim() }) }));
  };
  $(".itk-up").onclick = async () => {
    const f = $(".itk-pdf").files[0];
    if (!f) return;
    status.textContent = t("Sending…");
    await itkDone(await fetch("/api/practice/notes/pdf?" + new URLSearchParams({
      description: $(".itk-lesson").value.trim(), filename: f.name }), { method: "POST", body: f }));
  };
  status.textContent = "";
  await refresh().catch(() => {});
  d.showModal();
}
document.getElementById("decks").onclick = openDecks;

// Swipe a card: left = done (off the feed, onto the Done list), right = later (the Later list, and back in
// the feed on a spaced schedule). Only clearly sideways drags count, so scrolling and pull-down still work.
function enableSwipe(cardEl, c) {
  let x0 = null, y0 = 0, dx = 0, sideways = false;
  const hint = el("div", "swipe-hint");
  cardEl.append(hint);
  cardEl.addEventListener("touchstart", (e) => {
    if (e.target.closest("canvas, pre, input, textarea, iframe, audio, .quiz")) { x0 = null; return; }
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; sideways = false;
  }, { passive: true });
  cardEl.addEventListener("touchmove", (e) => {
    if (x0 === null) return;
    dx = e.touches[0].clientX - x0;
    const dy = e.touches[0].clientY - y0;
    if (!sideways && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.5) sideways = true;
    if (!sideways) return;
    cardEl.style.transform = `translateX(${dx}px)`;
    cardEl.style.opacity = String(Math.max(0.35, 1 - Math.abs(dx) / 400));
    hint.textContent = dx < 0 ? t("Done ✓") : t("Later ↻");
    hint.className = "swipe-hint " + (dx < 0 ? "left" : "right");
  }, { passive: true });
  cardEl.addEventListener("touchend", () => {
    if (x0 === null) return;
    x0 = null;
    if (sideways && Math.abs(dx) > 110) {
      const state = dx < 0 ? "done" : "later";
      cardEl.style.transition = "transform .2s, opacity .2s";
      cardEl.style.transform = `translateX(${dx < 0 ? -600 : 600}px)`;
      cardEl.style.opacity = "0";
      setTimeout(() => cardEl.remove(), 200);
      fetch("/api/card-state", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ card: { ...c, again: undefined, due: undefined }, state }) })
        .then((r) => (r.status === 200 ? r.json() : null))
        .then((j) => { if (j && j.error) alert(t("Couldn't tick it off the To Do list") + ": " + j.error); })
        .catch(() => {});
    } else {
      cardEl.style.transition = "transform .15s, opacity .15s";
      cardEl.style.transform = "";
      cardEl.style.opacity = "";
      hint.className = "swipe-hint";
      setTimeout(() => { cardEl.style.transition = ""; }, 160);
    }
  }, { passive: true });
}

// "Not interested": hide this card, and (optionally) never show its topic again.
const avoidDialog = (() => {
  const d = el("dialog", "ideas");
  d.innerHTML = `<form method="dialog"><h2></h2><p class="why"></p><div class="chips"></div>
    <div class="quiz-row"><input type="text" maxlength="60"><button class="primary" value="add"></button></div>
    <div class="actions"><button value="close"></button></div><p class="why avoid-list"></p></form>`;
  document.body.append(d);
  return d;
})();
async function notInterested(c, cardEl) {
  cardEl.remove();
  const d = avoidDialog;
  d.querySelector("h2").textContent = t("Not interested");
  d.querySelector("p.why").textContent = t("Hide everything about:");
  const input = d.querySelector("input");
  input.value = "";
  input.placeholder = t("a word, e.g. golf");
  d.querySelector('button[value="add"]').textContent = t("Hide");
  d.querySelector('button[value="close"]').textContent = t("Just this card");
  const chips = d.querySelector(".chips");
  const list = d.querySelector(".avoid-list");
  const show = (terms) => { list.textContent = terms.length ? t("Hidden topics: ") + terms.join(", ") : ""; };
  const add = async (term) => {
    const r = await fetch("/api/me/avoid", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ term }) }).catch(() => null);
    if (r && r.ok) show((await r.json()).avoid);
  };
  chips.replaceChildren();
  try {
    const { avoid: terms, suggested } = await (await fetch("/api/me/avoid")).json();
    show(terms);
    for (const s of suggested) {
      const b = el("button", "chip", t(s));
      b.type = "button";
      b.setAttribute("aria-pressed", String(terms.includes(s)));
      b.onclick = async () => { await add(s); b.setAttribute("aria-pressed", "true"); };
      chips.append(b);
    }
  } catch {}
  d.querySelector("form").onsubmit = async (e) => {
    if (e.submitter && e.submitter.value === "add" && input.value.trim()) {
      e.preventDefault();
      await add(input.value.trim());
      input.value = "";
    }
  };
  d.showModal();
}

// Say a phrase: Android's text-to-speech in the app, the browser's voices elsewhere,
// Google Translate (which reads anything aloud) when neither has the language.
function speak({ text, lang, fallback }) {
  if (android && android.speak) return android.speak(text, lang, fallback || "");
  const synth = window.speechSynthesis;
  const base = (lang || "").split("-")[0];
  const voice = synth && synth.getVoices().find((v) => v.lang === lang) ||
    synth && synth.getVoices().find((v) => v.lang.split("-")[0] === base);
  if (!voice) return fallback && openUrl(fallback);
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 0.85;
  synth.cancel();
  synth.speak(u);
}

// Lyrics for a song card: synced ones follow the song playing in the card (tap a line to jump there).
function lyricsButton(c, cardEl, body, actions) {
  const b = el("button", "", "🎤 " + t("Lyrics"));
  let box = null;
  b.onclick = async () => {
    if (box) { box.remove(); box = null; b.textContent = "🎤 " + t("Lyrics"); return; }
    box = el("div", "lyrics");
    box.append(el("p", "why", t("Loading…")));
    body.insertBefore(box, actions);
    b.textContent = t("Hide lyrics");
    const shown = box;
    let ly;
    try {
      const r = await fetch(`/api/lyrics/${encodeURIComponent(c.ref)}`);
      if (!r.ok) throw new Error(r.status);
      ly = await r.json();
    } catch { if (shown === box) shown.replaceChildren(el("p", "why", t("Couldn't get the lyrics right now."))); return; }
    if (shown !== box) return;
    shown.replaceChildren();
    if (!ly.lines.length) { shown.append(el("p", "why", t("No lyrics found for this song."))); return; }
    const rows = ly.lines.map((l) => {
      const p = el("p", "lyric", l.text || "♪");
      if (ly.synced && l.t != null) {
        p.onclick = () => { const a = cardEl.querySelector("audio"); if (a) { a.currentTime = l.t; a.play(); } };
      }
      shown.append(p);
      return p;
    });
    shown.append(el("p", "why", `${t("Lyrics from")} ${ly.source}` + (ly.synced ? ` · ${t("follows the song when you play it here")}` : "")));
    if (!ly.synced) return;
    let current = -1;
    cardEl.addEventListener("timeupdate", (e) => {
      if (shown !== box || !(e.target instanceof HTMLAudioElement)) return;
      let i = -1;
      ly.lines.forEach((l, j) => { if (l.t != null && l.t <= e.target.currentTime + 0.2) i = j; });
      if (i === current) return;
      if (current >= 0) rows[current].classList.remove("now");
      current = i;
      if (i >= 0) {
        rows[i].classList.add("now");
        shown.scrollTo({ top: rows[i].offsetTop - shown.offsetTop - shown.clientHeight / 3, behavior: "smooth" });
      }
    }, true); // timeupdate doesn't bubble; capture catches it from the card's player
  };
  return b;
}

// ------------------------------------------------------------------ listening
// Read a card aloud: Android's text-to-speech in the app (speakLong, which says when it's done), the
// browser's voices elsewhere (in sentence-sized pieces: long utterances stall in some browsers).
const LISTENS = new Set(["wikipedia", "news", "bite", "infosec", "homelab", "career"]);
const spoken = {}; // utterance id -> callback when the phone finishes it
window.liessureSpoken = (id, ok) => { const f = spoken[id]; delete spoken[id]; if (f) f(ok !== false); };
let speakSeq = 0;

function speakLong(text, lang, done) {
  stopSpeaking();
  const id = "u" + (++speakSeq);
  spoken[id] = done || (() => {});
  if (android && android.speakLong) { android.speakLong(text, lang || "en", id); return id; }
  const synth = window.speechSynthesis;
  if (!synth) { setTimeout(() => window.liessureSpoken(id, false)); return id; }
  const base = (lang || "en").split("-")[0];
  const voice = synth.getVoices().find((v) => v.lang.split("-")[0] === base && v.localService) ||
    synth.getVoices().find((v) => v.lang.split("-")[0] === base);
  const pieces = text.replace(/\s+\n/g, "\n").match(/[^.!?\n]+[.!?]*\s*|\n+/g) || [text];
  const chunks = [];
  for (const p of pieces) {
    if (chunks.length && (chunks[chunks.length - 1] + p).length < 220) chunks[chunks.length - 1] += p;
    else if (p.trim()) chunks.push(p);
  }
  chunks.forEach((ch, i) => {
    const u = new SpeechSynthesisUtterance(ch);
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = lang || "en";
    if (i === chunks.length - 1) u.onend = () => window.liessureSpoken(id, true);
    u.onerror = (e) => { if (e.error !== "interrupted" && e.error !== "canceled") window.liessureSpoken(id, false); };
    synth.speak(u);
  });
  return id;
}

function stopSpeaking() {
  for (const k of Object.keys(spoken)) delete spoken[k];
  if (android && android.stopSpeaking) android.stopSpeaking();
  else if (window.speechSynthesis) window.speechSynthesis.cancel();
}

async function listenText(c) {
  const r = await fetch("/api/listen", { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ card: { title: c.title, subtitle: c.subtitle, blurb: c.blurb, url: c.url } }) });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}

let listening = null; // the Listen button that's playing, so starting another stops it

function listenButton(c) {
  const b = el("button", "", "🔊 " + t("Listen"));
  const idle = () => { b.textContent = "🔊 " + t("Listen"); b.disabled = false; if (listening === b) listening = null; };
  b.onclick = async () => {
    if (listening === b) { stopSpeaking(); idle(); return; }
    if (listening) listening.stop();
    stopPodcast();
    listening = b;
    b.stop = idle;
    b.textContent = t("Loading…");
    try {
      const { text, lang } = await listenText(c);
      if (listening !== b) return;
      b.textContent = "⏹ " + t("Stop");
      report(c, "play");
      speakLong(text, lang, idle);
    } catch { idle(); }
  };
  return b;
}

// Podcast mode: read the feed's readable cards one after another, scrolling to each; Stop ends it.
let podcast = null;

function stopPodcast() {
  if (!podcast) return;
  podcast.bar.remove();
  podcast = null;
  stopSpeaking();
}

async function podcastNext() {
  if (!podcast) return;
  const run = podcast;
  let cardEl = null;
  for (let tries = 0; tries < 3 && !cardEl; tries++) {
    cardEl = [...feed.querySelectorAll(".card")].find((x) => x.card && LISTENS.has(x.card.kind) && !run.done.has(x));
    if (!cardEl) { await load(); if (podcast !== run) return; }
  }
  if (!cardEl) { run.status.textContent = t("Nothing more to read right now."); return; }
  run.done.add(cardEl);
  const c = cardEl.card;
  cardEl.scrollIntoView({ behavior: "smooth", block: "start" });
  run.status.textContent = `🎧 ${c.title}`;
  let text = c.title, lang = "en";
  try { ({ text, lang } = await listenText(c)); } catch {}
  if (podcast !== run) return;
  report(c, "play");
  speakLong(`${c.label || ""}. ${text}`, lang, (ok) => { if (podcast === run) setTimeout(podcastNext, ok ? 800 : 300); });
}

function startPodcast() {
  if (podcast) { stopPodcast(); return; }
  if (listening) listening.stop();
  const bar = el("div", "podcast-bar");
  const status = el("span", "", t("Starting…"));
  const skip = el("button", "chip", "⏭ " + t("Skip"));
  const stop = el("button", "chip", "⏹ " + t("Stop"));
  skip.onclick = () => { stopSpeaking(); podcastNext(); };
  stop.onclick = stopPodcast;
  bar.append(status, skip, stop);
  document.body.append(bar);
  podcast = { bar, status, done: new Set() };
  podcastNext();
}
document.getElementById("podcast").onclick = startPodcast;

// Exercise cards: Done (kept; not offered again today) or Not now (no exercise cards for two hours).
function renderExercise(c, cardEl) {
  const row = el("div", "quiz-row");
  const done = el("button", "primary", "✓ " + t("Done"));
  const later = el("button", "", t("Not now"));
  const result = el("p", "quiz-result");
  const post = (path, body) => fetch(path, { method: "POST", headers: { "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  done.onclick = async () => {
    done.disabled = later.disabled = true;
    try {
      const n = await post("/api/exercise/done", c.exercise);
      result.textContent = `${t("Nice.")} ${n.today} ${t(n.today === 1 ? "exercise" : "exercises")} ${t("today")}, ~${n.minutes} min.`;
      report(c, "play");
    } catch { result.textContent = t("Couldn't save that"); done.disabled = later.disabled = false; }
  };
  later.onclick = async () => {
    done.disabled = later.disabled = true;
    try { await post("/api/exercise/not-now"); } catch {}
    result.textContent = t("Okay, no exercise for a couple of hours.");
    setTimeout(() => cardEl.remove(), 1200);
  };
  row.append(done, later);
  const box = el("div", "quiz");
  box.append(row, result);
  return box;
}

// How long each card is actually on screen (60% visible), sent in batches: lingering and scrolling past
// shape which kinds come up and what the curator picks. Nothing leaves the page but kind, ref, title, seconds.
const viewQueue = [];
const viewing = new Map(); // card element -> since (ms)
const viewObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
  const now = performance.now();
  for (const e of entries) {
    if (e.isIntersecting) { if (!viewing.has(e.target)) viewing.set(e.target, now); }
    else endView(e.target, now);
  }
}, { threshold: 0.6 }) : null;

function watchViews(cardEl) { if (viewObserver) viewObserver.observe(cardEl); }

function endView(cardEl, now) {
  const since = viewing.get(cardEl);
  if (since == null) return;
  viewing.delete(cardEl);
  const c = cardEl.card;
  const seconds = (now - since) / 1000;
  if (c && c.ref && seconds >= 0.3) viewQueue.push({ kind: c.kind, ref: String(c.ref), title: c.title || "", seconds: Math.min(3600, seconds) });
}

function flushViews(leaving) {
  if (leaving) { const now = performance.now(); for (const el of [...viewing.keys()]) endView(el, now); }
  if (!viewQueue.length) return;
  const body = JSON.stringify(viewQueue.splice(0, 60));
  if (leaving && navigator.sendBeacon) navigator.sendBeacon("/api/views", new Blob([body], { type: "application/json" }));
  else fetch("/api/views", { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true }).catch(() => {});
}
setInterval(() => flushViews(false), 15000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushViews(true); });
window.addEventListener("pagehide", () => flushViews(true));

// Hand a photo to Claude: the Claude app (Android share), the share sheet (iPhone, other
// browsers), or a text-only new chat when sharing a file isn't possible.
async function askClaude(c) {
  const p = c.photo || {};
  const where = [p.place, p.lat != null ? `${p.lat.toFixed(4)}, ${p.lon.toFixed(4)}` : ""].filter(Boolean).join(" · ");
  const text = UI_LANG === "es"
    ? `¿Qué hay en esta foto? La tomé${p.when ? " el " + p.when : ""}${where ? " en " + where : ""}. ` +
      "Identifica lo que puedas (lugares, plantas, animales, el tipo de sitio) y cuéntame sobre la zona. Responde en español."
    : `What's in this photo? I took it${p.when ? " on " + p.when : ""}${where ? " at " + where : ""}. ` +
      "Identify what you can (landmarks, plants, animals, the kind of place) and tell me about the area.";
  try {
    const blob = await (await fetch(c.image)).blob();
    if (android && android.shareImage) {
      const b64 = await new Promise((ok, bad) => {
        const r = new FileReader();
        r.onload = () => ok(String(r.result).split(",")[1]);
        r.onerror = bad;
        r.readAsDataURL(blob);
      });
      return android.shareImage(b64, blob.type || "image/jpeg", text);
    }
    const file = new File([blob], "photo.jpg", { type: blob.type || "image/jpeg" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      return await navigator.share({ files: [file], text });
    }
  } catch (e) {
    if (e && e.name === "AbortError") return; // the share sheet was dismissed
  }
  openUrl("https://claude.ai/new?" + new URLSearchParams({ q: text }));
}

// A finger-and-mouse scratch pad, for the working you'd do on paper.
function scratchPad() {
  const wrap = el("div", "scratch");
  const canvas = document.createElement("canvas");
  const bar = el("div", "scratch-bar");
  const clear = el("button", "", "Clear");
  bar.append(el("span", "why", "Scratch pad: work it out here."), clear);
  wrap.append(canvas, bar);
  let ctx, last = null;
  const fit = () => {
    const r = window.devicePixelRatio || 1, w = wrap.clientWidth || 300, h = Math.round(w * 0.6);
    canvas.width = w * r; canvas.height = h * r;
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx = canvas.getContext("2d");
    ctx.scale(r, r);
    ctx.lineWidth = 2.2; ctx.lineCap = ctx.lineJoin = "round";
    ctx.strokeStyle = getComputedStyle(document.body).color;
  };
  const at = (e) => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  canvas.onpointerdown = (e) => { if (!ctx) fit(); canvas.setPointerCapture(e.pointerId); last = at(e); };
  canvas.onpointermove = (e) => {
    if (!last) return;
    const p = at(e);
    ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(...p); ctx.stroke();
    last = p;
  };
  canvas.onpointerup = canvas.onpointercancel = () => { last = null; };
  clear.onclick = fit;
  requestAnimationFrame(fit);
  return wrap;
}

// Help used on a math problem (hint, fix-it, tutor): kept, so progress shows where help was needed.
function assisted(c, kind) {
  const q = c.quiz || {};
  fetch("/api/math/assist", { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ ref: c.ref, topic: q.topic || "", kind }) }).catch(() => {});
}

// "3/8", "-12", "1,200", "28.3", "$0.05": a number, or NaN.
function parseNum(s) {
  s = String(s).trim().replace(/[\s,$%°]/g, "").replace(/−/g, "-");
  const m = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (m) return Number(m[2]) ? Number(m[1]) / Number(m[2]) : NaN;
  return s === "" ? NaN : Number(s);
}

// Answer in place: a typed answer (math) or multiple choice (recall).
// Jeopardy-style: type the response; articles, "What is", punctuation and small typos don't count against you.
function normAnswer(s) {
  return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/^\s*(what|who|where|when)\s+(is|are|was|were)\s+/, "")
    .replace(/&/g, " and ").replace(/[^a-z0-9 ]/g, " ").replace(/\b(a|an|the)\b/g, " ")
    .replace(/\s+/g, " ").trim();
}

function editDistance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++)
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

function answerMatches(theirs, answer) {
  const got = normAnswer(theirs);
  if (!got) return false;
  // "(Edgar Allan) Poe": with or without the bracketed part; "Mark Twain (or Samuel Clemens)": either.
  const options = new Set([answer, answer.replace(/\([^)]*\)/g, ""), answer.replace(/[()]/g, "")]);
  for (const m of answer.matchAll(/\((?:or |accept:? )([^)]*)\)/gi)) options.add(m[1]);
  for (const o of options) {
    const want = normAnswer(o);
    if (!want) continue;
    if (got === want) return true;
    if (Math.abs(got.length - want.length) <= 3 && editDistance(got, want) <= Math.max(1, Math.floor(want.length / 6))) return true;
    const last = want.split(" ").pop();
    if (want.includes(" ") && last.length >= 4 && got === last) return true; // a surname is enough
    // Most of the words, or all of them plus a couple ("Madame Tussauds" for "Madame Tussauds Wax Museum",
    // "the Jordan River" for "the Jordan"); each word may have a small typo.
    const near = (x, list) => list.some((y) => y === x || (x.length > 3 && editDistance(x, y) <= 1));
    const g = got.split(" "), w = want.split(" ");
    if (g.every((x) => near(x, w)) && g.length * 2 >= w.length && g.join("").length >= 4) return true;
    if (w.every((x) => near(x, g)) && g.length - w.length <= 2) return true;
  }
  return false;
}

function renderTextQuiz(c) {
  const q = c.quiz;
  const box = el("div", "quiz");
  const row = el("div", "quiz-row");
  const input = el("input");
  input.type = "text";
  input.placeholder = t("What is…?");
  input.autocomplete = "off";
  const check = el("button", "primary", t("Check"));
  const show = el("button", "", t("Show answer"));
  const result = el("p", "quiz-result");
  const finish = (msg) => {
    result.textContent = msg;
    input.disabled = check.disabled = show.disabled = true;
    report(c, "play");
  };
  check.onclick = () => {
    if (!input.value.trim()) return;
    if (answerMatches(input.value, q.answer)) finish(`${t("Right!")} ${q.answer}`);
    else result.textContent = t("Not quite. Try again, or show the answer.");
  };
  input.onkeydown = (e) => { if (e.key === "Enter") check.onclick(); };
  show.onclick = () => finish(`${t("Answer")}: ${q.answer}`);
  row.append(input, check, show);
  box.append(row, result);
  return box;
}

function renderQuiz(c) {
  const q = c.quiz;
  if (q.text) return renderTextQuiz(c);
  const box = el("div", "quiz");
  const result = el("p", "quiz-result");
  const solution = el("p", "why", q.solution || "");
  solution.hidden = true;
  if (q.choices) {
    q.choices.forEach((text, i) => {
      const b = el("button", "choice", text);
      b.onclick = () => {
        const right = i === Number(q.answer);
        box.querySelectorAll(".choice").forEach((x, j) => {
          x.disabled = true;
          if (j === Number(q.answer)) x.classList.add("right");
        });
        if (!right) b.classList.add("wrong");
        result.textContent = q.id
          ? (right ? t("Right. You remembered it.") : t("Not quite. It'll come back sooner."))
          : (right ? t("Right!") : t("Not quite."));
        solution.hidden = !q.solution;
        report(c, "play");
        if (!q.id) return; // only recall questions are scheduled
        fetch(`/api/recall/${q.id}`, { method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ correct: right }) })
          .then((r) => r.json())
          .then((s) => {
            result.textContent += ` Next in ${s.next_in_days} day${s.next_in_days === 1 ? "" : "s"}.` +
              (s.answered_30d ? ` ${s.correct_30d} of ${s.answered_30d} right this month.` : "");
          }).catch(() => {});
      };
      box.append(b);
    });
  } else {
    const row = el("div", "quiz-row");
    const input = el("input");
    input.type = "text";
    input.inputMode = "text";
    input.placeholder = t("Your answer");
    input.autocomplete = "off";
    const check = el("button", "primary", t("Check"));
    const hint = el("button", "", t("Hint"));
    const show = el("button", "", t("Show answer"));
    if (q.scratch) {
      const pad = el("button", "", "Scratch pad");
      pad.onclick = () => { pad.remove(); box.insertBefore(scratchPad(), result); };
      row.append(pad);
    }
    let tries = 0;
    let lastWrong = "";
    // A wrong answer: the likely mistake and the steps through it, from the household LLM.
    const fix = el("button", "fix", "Help me fix it");
    const help = el("p", "why help");
    fix.onclick = async () => {
      assisted(c, "fix");
      fix.disabled = true;
      help.textContent = "Working out where it went wrong…";
      box.insertBefore(help, result.nextSibling);
      try {
        const r = await fetch("/api/math/help", { method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ question: c.title, answer: String(q.answer), theirs: lastWrong,
            solution: q.solution || "" }) });
        if (!r.ok) throw new Error(r.status);
        help.textContent = (await r.json()).help;
      } catch {
        help.textContent = "Couldn't get help right now. Try Tutor me, or the hint.";
      }
      fix.disabled = false;
    };
    // Each answered (or revealed) math card is kept server-side; the reply is the running tally.
    const progress = (correct, revealed) => {
      if (!q.topic) return;
      fetch("/api/math", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ ref: c.ref, topic: q.topic, correct, tries, revealed }) })
        .then((r) => r.json())
        .then((st) => {
          const bits = [`Today ${st.today.right}/${st.today.tried}`, `this week ${st.week.right}/${st.week.tried}`];
          if (st.streak_days) bits.push(`${st.streak_days}-day streak`);
          if (st.today.helped) bits.push(`help on ${st.today.helped} today`);
          if (st.weakest) bits.push(`weakest lately: ${st.weakest}`);
          if (st.most_help && st.most_help !== st.weakest) bits.push(`most help: ${st.most_help}`);
          box.append(el("p", "why", bits.join(" · ")));
        }).catch(() => {});
    };
    check.onclick = () => {
      const got = parseNum(input.value), want = parseNum(q.answer);
      if (Number.isNaN(got)) { result.textContent = "Type a number (fractions like 3/8 are fine)."; return; }
      tries++;
      if (Math.abs(got - want) <= Math.max(Number(q.tolerance) || 0, 1e-9 * Math.max(1, Math.abs(want)))) {
        result.textContent = tries === 1 ? "Correct, first try." : `Correct, on try ${tries}.`;
        solution.hidden = false;
        check.disabled = input.disabled = true;
        report(c, "play");
        progress(true, false);
      } else {
        result.textContent = "Not that. Try again, or get help fixing it.";
        lastWrong = input.value.trim();
        if (!row.querySelector(".fix")) row.append(fix);
      }
    };
    input.onkeydown = (e) => { if (e.key === "Enter") check.onclick(); };
    hint.onclick = () => { result.textContent = q.hint; assisted(c, "hint"); };
    show.onclick = () => {
      result.textContent = `Answer: ${q.answer}`;
      solution.hidden = false;
      if (!check.disabled) progress(false, true);
      check.disabled = input.disabled = true;
    };
    row.append(input, check, hint, show);
    box.append(row);
  }
  box.append(result, solution);
  return box;
}

// Only one thing plays at a time, like a feed should.
let playing = null;
function playInline(card, embed) {
  if (playing && playing !== card) stopInline(playing);
  playing = card;
  let player;
  if (embed.type === "audio") {
    player = el("audio", "player");
    player.controls = true;
    player.autoplay = true;
    player.src = embed.src;
  } else {
    player = el("div", "player video");
    const f = document.createElement("iframe");
    f.src = embed.src;
    f.allow = "autoplay; fullscreen; picture-in-picture";
    f.allowFullscreen = true;
    player.append(f);
  }
  const media = card.querySelector(".media");
  if (embed.type === "video" && media) media.replaceWith(player);
  else card.querySelector(".body").append(player);
}
function stopInline(card) {
  card.querySelectorAll("audio").forEach((a) => a.pause());
  card.querySelectorAll(".player.video").forEach((v) => v.remove());
}

async function load(n = 6) {
  if (loading || searching) return;
  loading = true;
  const gen = generation;
  try {
    const q = new URLSearchParams({ n });
    if (filter.size) q.set("kinds", [...filter].join(","));
    const r = await fetch("/api/feed?" + q);
    if (r.status === 401) { location.href = "/auth/login"; return; } // signed out (or the session ended)
    if (!r.ok) throw new Error(r.status);
    const { cards } = await r.json();
    if (gen !== generation) return;
    offline = false;
    if (!cards.length && !feed.children.length) {
      feed.append(el("div", "empty", "Nothing came back. Pull ↻ to try again."));
    }
    saveCards(cards);
    for (const c of cards) show(c);
  } catch (e) {
    if (gen === generation) {
      if (!offline) showSaved();
      offline = true;
    }
  } finally {
    loading = false;
  }
  // Keep filling until the sentinel is off screen (not while offline: that would spin).
  if (gen === generation && !offline && sentinel.getBoundingClientRect().top < innerHeight + 400) load();
}

let rendered = []; // the cards on screen, so Back can bring the same feed back
function show(c) {
  shown.add(cardKey(c));
  rendered.push(c);
  feed.append(renderCard(c));
}

// Offline: whatever was saved last time that isn't on screen yet.
function showSaved() {
  const rest = savedCards().filter((c) => !shown.has(cardKey(c)) && (!filter.size || filter.has(c.kind)));
  if (!rest.length) {
    if (!feed.children.length) feed.append(el("div", "empty", "Couldn't reach Liessure. ↻ to retry."));
    return;
  }
  feed.append(el("div", "offline", "Offline. Here's what you had last time; new cards come back with the connection."));
  for (const c of rest) show(c);
}

function reset() {
  generation++;
  loading = false;
  offline = false;
  searching = false;
  study = null;
  shown = new Set();
  rendered = [];
  feed.replaceChildren();
  scrollTo({ top: 0 });
  load();
}

function renderChips() {
  chips.replaceChildren();
  const all = el("button", "chip", t("Everything"));
  all.setAttribute("aria-pressed", String(filter.size === 0));
  all.onclick = () => { filter.clear(); renderChips(); reset(); };
  chips.append(all);
  for (const k of configured) {
    const b = el("button", "chip", t(LABELS[k] || k));
    b.setAttribute("aria-pressed", String(filter.has(k)));
    b.onclick = () => {
      filter.has(k) ? filter.delete(k) : filter.add(k);
      renderChips();
      reset();
    };
    chips.append(b);
  }
}

document.getElementById("refresh").onclick = reset;

// Pull down at the top for a fresh feed (the ↻ button does the same). Safari tabs already reload on a
// pull, so this is for the Android app and home-screen web apps.
(() => {
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (!android && !standalone) return;
  const ptr = document.getElementById("ptr");
  const NEED = 70;
  let startY = null, pulled = 0;
  const show = (d) => {
    ptr.style.transform = `translateY(${Math.min(d, 90) - 50}px)`;
    ptr.style.opacity = String(Math.min(d / NEED, 1));
    ptr.textContent = d >= NEED ? "↻ Release to refresh" : "↓ Pull to refresh";
  };
  addEventListener("touchstart", (e) => {
    // Not from things that scroll or draw sideways (code blocks, the math scratch pad).
    startY = scrollY <= 0 && !e.target.closest("canvas, pre, input, textarea") ? e.touches[0].clientY : null;
    pulled = 0;
  }, { passive: true });
  addEventListener("touchmove", (e) => {
    if (startY === null) return;
    pulled = (e.touches[0].clientY - startY) * 0.5;
    if (pulled > 0 && scrollY <= 0) show(pulled); else { pulled = 0; show(0); }
  }, { passive: true });
  addEventListener("touchend", () => {
    if (startY !== null && pulled >= NEED) reset();
    startY = null;
    pulled = 0;
    ptr.style.transition = "transform .2s, opacity .2s";
    show(0);
    setTimeout(() => { ptr.style.transition = ""; }, 220);
  }, { passive: true });
})();

// Signed in with SSO: say who, and offer sign-out.
fetch("/api/me").then((r) => r.json()).then((me) => {
  if (!me.sso) return;
  const out = el("a", "icon signout", "⎋");
  out.href = "/auth/logout";
  out.title = out.ariaLabel = `Sign out${me.name ? " " + me.name : ""}`;
  document.getElementById("refresh").before(out);
}).catch(() => {});

// Ideas: jot an improvement down without leaving the feed; they're kept on the server (/api/ideas).
const ideas = document.getElementById("ideas");
const ideaText = document.getElementById("idea-text");
const ideaStatus = document.getElementById("idea-status");
function showIdeas() {
  const list = document.getElementById("idea-list");
  fetch("/api/ideas").then((r) => r.json()).then(({ ideas: all }) => {
    list.replaceChildren(...all.slice(0, 8).map((i) => el("li", i.status, i.text + (i.status !== "new" ? ` (${i.status})` : ""))));
  }).catch(() => list.replaceChildren());
}
document.getElementById("idea").onclick = () => {
  const row = document.getElementById("idea-about-row");
  row.hidden = !lastCard;
  if (lastCard) document.getElementById("idea-about-title").textContent = `${lastCard.label}: ${lastCard.title}`;
  ideaStatus.hidden = true;
  showIdeas();
  ideas.showModal();
  ideaText.focus();
};
document.getElementById("idea-close").onclick = () => ideas.close();
document.getElementById("idea-form").onsubmit = async (e) => {
  e.preventDefault();
  const text = ideaText.value.trim();
  if (!text) return;
  const about = lastCard && document.getElementById("idea-about").checked
    ? `${lastCard.kind}: ${lastCard.title}` : "";
  ideaStatus.hidden = false;
  try {
    const r = await fetch("/api/ideas", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ text, about }) });
    if (!r.ok) throw new Error(r.status);
    ideaText.value = "";
    ideaStatus.textContent = "Saved. It's on the list to build.";
    showIdeas();
  } catch {
    ideaStatus.textContent = "Couldn't save it (offline?). Your text is still here.";
  }
};
// Research focus: topics this reader is studying; their cards come from the topic's own docs and posts.
const focusDialog = document.getElementById("focus-dialog");
const focusStatus = document.getElementById("focus-status");
async function refreshChips() {
  try {
    const { sources } = await (await fetch("/api/sources")).json();
    configured = Object.keys(sources).filter((k) => sources[k].configured && sources[k].weight > 0);
    renderChips();
  } catch {}
}
function showFocus(list) {
  const ul = document.getElementById("focus-list");
  ul.replaceChildren(...list.map((f) => {
    const li = el("li", "", f.topic + (f.why ? ` — ${f.why}` : ""));
    const src = (f.uses || []).map((u) => new URL(u).host).filter((h, i, a) => a.indexOf(h) === i);
    if (src.length) li.append(el("div", "subtitle", src.join(" · ")));
    const x = el("button", "chip", "✕");
    x.title = x.ariaLabel = t("Stop studying this");
    x.onclick = async (e) => {
      e.preventDefault();
      const r = await fetch(`/api/me/focus/${f.id}`, { method: "DELETE" });
      if (r.ok) { showFocus((await r.json()).focus); refreshChips(); }
    };
    li.append(x);
    return li;
  }));
}
document.getElementById("focus-open").onclick = async () => {
  focusStatus.hidden = true;
  for (const [id, s] of [["focus-h", "What you're studying"], ["focus-add", "Start studying it"], ["focus-close", "Close"],
    ["focus-intro", "Cards that make you better at it, from its own docs, blog and changelog."]]) document.getElementById(id).textContent = t(s);
  for (const id of ["focus-topic", "focus-why", "focus-sources"]) {
    const box = document.getElementById(id);
    box.placeholder = t(box.dataset.ph || (box.dataset.ph = box.placeholder));
  }
  try { showFocus((await (await fetch("/api/me/focus")).json()).focus); } catch { showFocus([]); }
  focusDialog.showModal();
};
document.getElementById("focus-close").onclick = () => focusDialog.close();
document.getElementById("focus-form").onsubmit = async (e) => {
  e.preventDefault();
  const topic = document.getElementById("focus-topic").value.trim();
  if (!topic) return;
  const why = document.getElementById("focus-why").value.trim();
  const sources = document.getElementById("focus-sources").value.split(/\s+/).filter(Boolean);
  focusStatus.hidden = false;
  focusStatus.textContent = t("Saving…");
  try {
    const r = await fetch("/api/me/focus", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ topic, why, sources }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(typeof j.detail === "string" ? j.detail : r.status);
    for (const id of ["focus-topic", "focus-why", "focus-sources"]) document.getElementById(id).value = "";
    focusStatus.textContent = t("Added. Its first cards are being written; they'll turn up in the feed and under the Focus chip.");
    const all = await (await fetch("/api/me/focus")).json();
    showFocus(all.focus);
    refreshChips();
  } catch (err) {
    focusStatus.textContent = t("Couldn't add it") + ": " + err.message;
  }
};
addEventListener("online", () => { if (offline) reset(); });
new IntersectionObserver((entries) => {
  if (entries.some((e) => e.isIntersecting)) load();
}, { rootMargin: "600px" }).observe(sentinel);

let CAN_TODO = false; // the owner, with the lists service: cards can go onto the To Do list
const whoami = fetch("/api/me").then((r) => r.json()).then((me) => { UI_LANG = me.lang || "en"; CAN_TODO = !!me.todo; TONE_CHECK = !!me.tone_check; return me; })
  .catch(() => ({}));
whoami.then(() => fetch("/api/sources")).then((r) => r.json()).then(({ language, sources }) => {
  configured = Object.keys(sources).filter((k) => sources[k].configured && sources[k].weight > 0);
  if (language) LABELS.language = language;
  renderChips();
}).catch(() => {});
// Back from an article: the same feed, where you were (not a fresh one). Saved whenever the page is left.
const FEED_STATE = "liessure.feedState";
addEventListener("pagehide", () => {
  if (searching || !rendered.length) return;
  try {
    sessionStorage.setItem(FEED_STATE, JSON.stringify({ cards: rendered.slice(-80), y: scrollY, at: Date.now(),
      filter: [...filter] }));
  } catch {}
});
function restoreFeed() {
  let st = null;
  try { st = JSON.parse(sessionStorage.getItem(FEED_STATE)); sessionStorage.removeItem(FEED_STATE); } catch {}
  if (!st || !st.cards || !st.cards.length || Date.now() - st.at > 30 * 60 * 1000) return false;
  filter = new Set(st.filter || []);
  for (const c of st.cards) show(c);
  requestAnimationFrame(() => scrollTo({ top: st.y || 0 }));
  return true;
}
whoami.then(() => { if (!restoreFeed()) load(); });

// Search the cards you've seen (server history; the cards saved on this phone when offline).
let searching = false;
let searchTimer = null;
const searchbar = document.getElementById("searchbar");
const q = document.getElementById("q");
q.placeholder = t("Search cards you've seen");
async function runSearch() {
  const term = q.value.trim();
  if (term.length < 2) return;
  searching = true;
  generation++;
  let cards = [];
  try {
    const r = await fetch("/api/history?" + new URLSearchParams({ q: term }));
    if (!r.ok) throw new Error(r.status);
    cards = (await r.json()).cards;
  } catch {
    const words = term.toLowerCase().split(/\s+/);
    cards = savedCards().filter((c) => {
      const text = [c.title, c.subtitle, c.label, c.blurb].join(" ").toLowerCase();
      return words.every((w) => text.includes(w));
    });
  }
  feed.replaceChildren(el("div", "offline", cards.length ? `${t("Found")}: ${cards.length}` : t("Nothing found.")));
  for (const c of cards) feed.append(renderCard(c));
  scrollTo({ top: 0 });
}
document.getElementById("search").onclick = () => {
  searchbar.hidden = !searchbar.hidden;
  if (!searchbar.hidden) q.focus(); else if (searching) reset();
};
// The two swipe lists: Later (also comes back by itself) and Done (out of the feed for good).
async function showList(state) {
  searching = true;
  generation++;
  let cards = [];
  try { cards = (await (await fetch(`/api/lists/${state}`)).json()).cards; } catch {}
  const title = state === "later" ? t("Later") : t("Done");
  feed.replaceChildren(el("div", "offline", cards.length ? `${title}: ${cards.length}` : `${title}: ${t("empty")}`));
  for (const c of cards) {
    const card = renderCard(c);
    const back = el("button", "", state === "done" ? t("Back to the feed") : t("Remove from Later"));
    back.onclick = () => {
      fetch("/api/card-state", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ card: { ...c, due: undefined }, state: "" }) }).catch(() => {});
      card.remove();
    };
    card.querySelector(".actions").append(back);
    feed.append(card);
  }
  scrollTo({ top: 0 });
}
document.getElementById("list-later").onclick = () => showList("later");
document.getElementById("list-done").onclick = () => showList("done");
document.getElementById("list-later").textContent = "↻ " + t("Later");
document.getElementById("list-done").textContent = "✓ " + t("Done");

document.getElementById("search-close").onclick = () => { searchbar.hidden = true; q.value = ""; if (searching) reset(); };
q.oninput = () => { clearTimeout(searchTimer); searchTimer = setTimeout(runSearch, 300); };

if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
