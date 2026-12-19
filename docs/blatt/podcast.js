/* Podcast-Seite „Zwischen den Zeilen“: Folgen aus daten/podcast.json, Spieler mit Tonspur, Kapiteln, Tempo und Quellen-Fenster.
   ?folge=<id> wählt eine Folge, ?t=<Sekunden> springt an eine Stelle. */
(() => {
  const wurzel = document.getElementById("pc");
  const buehne = document.getElementById("pc-buehne");
  const liste = document.getElementById("pc-liste");
  const fenster = document.getElementById("pc-fenster");
  const q = new URLSearchParams(location.search);
  const monat = new Date().getMonth() + 1;
  wurzel.dataset.zeit = monat >= 3 && monat <= 5 ? "fruehling" : monat >= 6 && monat <= 8 ? "sommer" : monat >= 9 && monat <= 11 ? "herbst" : "winter";

  const TEMPI = [0.75, 1, 1.25];
  const SPEICHER = "boniblatt.podcast.tempo";
  let tempo = 1;
  try { tempo = +(localStorage.getItem(SPEICHER) || 1); } catch (e) {}
  if (!TEMPI.includes(tempo)) tempo = 1;

  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
  const datumLang = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
  const datumKurz = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const heute = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());
  const istNeu = (f) => { const t = (Date.parse(heute) - Date.parse(f.datum)) / 864e5; return t >= 0 && t <= 1; };   // Montag und Dienstag
  const SPIEL = '<svg class="spiel" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>';
  const PAUSE = '<svg class="pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>';
  const INFO = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>';
  const BUCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/><path d="M9 8h7M9 11.5h5"/></svg>';

  const audio = new Audio();
  audio.preload = "metadata";
  let folgen = [], aktiv = null, el = {}, ctx = null, analyser = null, daten = null, rafId = 0;

  // ---------- Darstellung ----------
  function balken(werte) {
    const breite = buehne.clientWidth || innerWidth;
    const n = breite < 520 ? 80 : breite < 900 ? 140 : werte.length;
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = Math.floor((i * werte.length) / n), b = Math.max(a + 1, Math.floor(((i + 1) * werte.length) / n));
      let m = 0; for (let j = a; j < b; j++) m = Math.max(m, werte[j]);
      out.push(`<i style="--h:${m.toFixed(2)}"></i>`);
    }
    return out.join("");
  }
  function zeigeFolge(f, abspielen, start) {
    aktiv = f;
    const neu = istNeu(f);
    buehne.dataset.zustand = "aus";
    buehne.innerHTML = `<div class="pc-glut" aria-hidden="true"></div>
      <div class="pc-zeile"><span class="etikett">Folge ${f.nummer} · ${datumLang(f.datum)} · ${Math.round(f.dauer / 60)} Min.</span>${neu ? '<span class="etikett pc-neu">Neu</span>' : ""}
        <span class="pc-ki" title="Ein KI-Podcast: Stimmen und Gespräche sind KI-generiert (${esc(String(f.stimmen || "ElevenLabs").replace(/^KI-generiert\s*/, "").replace(/^\(|\)$/g, ""))}). Die Inhalte sind recherchiert, Faktenstand ${esc(f.stand)}.">${INFO}KI-generiert</span></div>
      <h2><small>Zwischen den Zeilen</small>${esc(f.titel)}</h2>
      <p class="pc-text">${esc(f.beschreibung)}</p>
      <div class="pc-spieler">
        <button class="pc-knopf" type="button" aria-label="Abspielen">${SPIEL}${PAUSE}</button>
        <div class="pc-spur" role="slider" tabindex="0" aria-label="Stelle in der Folge" aria-valuemin="0" aria-valuemax="${f.dauer}" aria-valuenow="0" aria-valuetext="00:00">
          <div class="pc-balken hinten">${balken(f.welle)}</div><div class="pc-balken vorn">${balken(f.welle)}</div>
          <div class="pc-marken">${f.kapitel.slice(1).map((k) => `<i style="left:${(100 * k.t / f.dauer).toFixed(2)}%" title="${esc(k.titel)}"></i>`).join("")}</div>
          <span class="pc-zeiger">00:00</span>
        </div>
        <div class="pc-leiste"><span class="pc-zeit">00:00 / ${fmt(f.dauer)}</span><span class="pc-kapitel-jetzt">${esc(f.kapitel[0]?.titel || "")}</span>
          <div class="pc-tempo" role="group" aria-label="Abspieltempo">${TEMPI.map((t) => `<button type="button" data-t="${t}" aria-pressed="${t === tempo}">${String(t).replace(".", ",")}×</button>`).join("")}</div>
          <button class="pc-quellen-knopf" type="button">${BUCH}Quellen (${f.quellen.length})</button></div>
      </div>
      <nav class="pc-kapitel" aria-label="Kapitel">${f.kapitel.map((k, i) => `<button type="button" data-i="${i}"><b>${fmt(k.t)}</b><span>${esc(k.titel)}</span></button>`).join("")}</nav>`;
    el = {
      knopf: buehne.querySelector(".pc-knopf"), glut: buehne.querySelector(".pc-glut"), spur: buehne.querySelector(".pc-spur"), vorn: buehne.querySelector(".pc-balken.vorn"),
      zeit: buehne.querySelector(".pc-zeit"), kap: buehne.querySelector(".pc-kapitel-jetzt"), zeiger: buehne.querySelector(".pc-zeiger"),
      kapKnoepfe: [...buehne.querySelectorAll(".pc-kapitel button")],
    };
    audio.pause();
    audio.src = "podcast/" + f.datei + (f.fassung > 1 ? "?v=" + f.fassung : "");   // neue Fassung = neue Adresse, kein alter Cache
    audio.defaultPlaybackRate = audio.playbackRate = tempo;
    if (start) springe(start);
    binden();
    stand();
    liste.querySelectorAll(".pc-folge").forEach((k) => k.classList.toggle("laeuft", k.dataset.id === f.id));
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: f.titel, artist: "Zwischen den Zeilen – Podcast vom Boniblatt", album: `Folge ${f.nummer}`,
        artwork: [192, 512].map((g) => ({ src: new URL(`bilder/podcast-${g}.png`, location.href).href, sizes: `${g}x${g}`, type: "image/png" })) });
    }
    if (abspielen) spielen();
  }
  // Alle Folgen als Liste: je Folge eine Zeile über die ganze Breite – links klein die beiden Stimmen der Folge (Hauptmoderation und
  // zweite Stimme, Bilder aus daten/podcast-besetzung.json), daneben Nummer, Titel und Kurztext. So bleibt es auch bei 20 Folgen überschaubar.
  let besetzung = null;
  const kopf = (g) => g ? `<span class="pc-kopf" style="--nr:${+g.farbe || 0}">${g.bild ? `<img src="${esc(g.bild)}" alt="" width="384" height="384" loading="lazy" decoding="async">` : `<b>${esc(g.name.charAt(0))}</b>`}</span>` : "";
  function koepfe(f) {
    const fig = (besetzung && besetzung.figuren) || {};
    // Ein eigener, nur für diese Folge erdachter Gast („GAST“) hat kein Bild: Er bekommt den Anfangsbuchstaben auf einer Farbscheibe.
    const gast = f.gast && (fig[f.gast.key] || (f.gast.name ? { name: f.gast.name, farbe: 4 } : null));
    const paar = [fig[besetzung && besetzung.gastgeber], gast].filter(Boolean);
    if (!paar.length) return "";
    return `<div class="pc-koepfe"><span class="pc-paar" aria-hidden="true">${paar.map(kopf).join("")}</span><span class="pc-namen">${paar.map((g) => esc(g.name)).join(" und ")}</span></div>`;
  }
  // Wann kommt die nächste Folge? Der erste Montag nach heute, für den es noch keine Folge gibt und den die Verwaltung nicht ausgesetzt
  // hat (blatt/lage.js → podcastPause). Ist das der kommende Montag, bleibt es bei „nächsten Montag“.
  let pausen = [], termine = [];
  function naechsteFolge() {
    const aus = new Set(pausen), da = new Set(termine), plus = (t, n) => new Date(Date.parse(t + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);
    const heute = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());
    let erster = "", t = heute;
    for (let i = 0; i < 400; i++) {
      t = plus(t, 1); if (new Date(t + "T12:00:00Z").getUTCDay() !== 1) continue;
      if (!erster) erster = t;
      if (!aus.has(t) && !da.has(t)) break;
    }
    return t === erster ? "erscheint nächsten Montag." : `erscheint am ${new Date(t + "T12:00:00Z").toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })}.`;
  }
  function zeigeListe() {
    const mit =(f) => { const n = [besetzung?.figuren?.[besetzung.gastgeber]?.name, f.gast?.name].filter(Boolean); return n.length ? ` mit ${n.join(" und ")}` : ""; };
    liste.innerHTML = folgen.map((f, i) => `<article class="k da pc-folge" style="--i:${Math.min(i, 8)}" data-id="${esc(f.id)}" tabindex="0" role="button" aria-label="Folge ${f.nummer} abspielen: ${esc(f.titel)}${esc(mit(f))}">
        ${koepfe(f)}
        <span class="pc-nr"><span>${istNeu(f) ? "<b>Neu</b> · " : ""}Folge ${f.nummer}</span><i> · </i><span>${datumKurz(f.datum)} · ${Math.round(f.dauer / 60)} Min.</span></span>
        <h4>${esc(f.titel)}</h4><p>${esc(f.beschreibung)}</p>
        <span class="pc-los" aria-hidden="true">${SPIEL}</span></article>`).join("")
      + `<div class="k da pc-folge pc-bald" aria-hidden="true"><strong>Die nächste Folge</strong><p>${esc(naechsteFolge())}</p></div>`;
    document.getElementById("pc-anzahl").textContent = folgen.length === 1 ? "1 Folge" : `${folgen.length} Folgen`;
    liste.querySelectorAll(".pc-folge[data-id]").forEach((k) => {
      const los = () => { const f = folgen.find((x) => x.id === k.dataset.id); if (f && f !== aktiv) zeigeFolge(f, true); else if (f) spielen(); buehne.scrollIntoView({ behavior: "smooth", block: "start" }); };
      k.addEventListener("click", los);
      k.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); los(); } });
    });
  }

  // ---------- Abspielen ----------
  // Hintergrundwiedergabe: Auf Handys und Tablets läuft der Ton direkt über das Audio-Element, nicht durch Web Audio. Sonst hält
  // der Browser (vor allem auf dem iPhone) die Web-Audio-Schicht an, sobald die Seite im Hintergrund oder der Bildschirm gesperrt ist –
  // und die Folge verstummt. Der Knopf „atmet“ dort stattdessen in einem ruhigen, festen Takt. Am Rechner misst er weiter den echten Pegel.
  const BERUEHR = matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 1;
  function pegelStart() {
    if (BERUEHR || analyser || !window.AudioContext) return;
    try {
      ctx = new AudioContext();
      const quelle = ctx.createMediaElementSource(audio);
      analyser = ctx.createAnalyser(); analyser.fftSize = 1024; daten = new Float32Array(analyser.fftSize);
      quelle.connect(analyser); analyser.connect(ctx.destination);
    } catch (e) { analyser = null; }
  }
  function pegel() {
    if (!audio.paused) {
      let w;
      if (analyser) {
        analyser.getFloatTimeDomainData(daten);
        let s = 0; for (let i = 0; i < daten.length; i++) s += daten[i] * daten[i];
        w = Math.min(1, Math.sqrt(s / daten.length) * 4);
      } else { const z = audio.currentTime; w = 0.2 + 0.11 * Math.sin(z * 2.3) + 0.07 * Math.sin(z * 5.9 + 1); }
      setzePegel(w.toFixed(3));
    }
    rafId = audio.paused || document.hidden ? 0 : requestAnimationFrame(pegel);
  }
  // Der Pegel steht nur an den zwei Stellen, die ihn brauchen (Knopf und Glut) – nicht an der ganzen Bühne mit ihren 480 Balken.
  function setzePegel(w) { el.knopf?.style.setProperty("--pegel", w); el.glut?.style.setProperty("--pegel", w); }
  function spielen() {
    pegelStart();
    if (ctx?.state === "suspended") ctx.resume();
    audio.playbackRate = tempo;
    audio.play().catch(() => {});
  }
  function springe(sek) {
    const d = audio.duration || aktiv?.dauer || 0;
    const ziel = Math.max(0, Math.min(d - 0.5, sek));
    if (audio.readyState >= 1) audio.currentTime = ziel;
    else audio.addEventListener("loadedmetadata", () => { audio.currentTime = ziel; }, { once: true });
    stand(ziel);
  }
  function stand(t = audio.currentTime) {
    if (!aktiv || !el.spur) return;
    const d = audio.duration || aktiv.dauer;
    el.vorn.style.setProperty("--fort", Math.min(1, t / d).toFixed(4));
    el.zeit.textContent = `${fmt(t)} / ${fmt(d)}`;
    el.spur.setAttribute("aria-valuenow", Math.round(t)); el.spur.setAttribute("aria-valuetext", fmt(t));
    let k = 0; aktiv.kapitel.forEach((x, i) => { if (t >= x.t - 0.2) k = i; });
    if (el.kapAktiv !== k) {
      el.kapAktiv = k; el.kap.textContent = aktiv.kapitel[k]?.titel || "";
      el.kapKnoepfe.forEach((b, i) => b.classList.toggle("jetzt", i === k));
    }
    if (fenster.open) quellenStand(t);
  }
  // Läuft die Folge, während das Quellen-Fenster offen ist, hebt es die Quelle hervor, über die gerade gesprochen wird, und holt sie
  // ins Bild. Wer selbst in der Liste blättert, wird dabei ein paar Sekunden lang nicht gestört.
  let qJetzt = null, qBlaettern = 0;
  function quellenStand(t = audio.currentTime, sofort = false) {
    const ql = document.getElementById("pc-qliste"), alle = [...ql.querySelectorAll(".pc-q")];
    const gestartet = aktiv && (t > 0.5 || !audio.paused);
    let zeit = null; if (gestartet) for (const x of aktiv.quellen) if (x.t <= t + 0.4 && (zeit === null || x.t > zeit)) zeit = x.t;
    // „gerade“: Die Aussage zu dieser Quelle fiel in den letzten 75 Sekunden; danach gilt sie nur noch als zuletzt genannt.
    const art = zeit === null ? "" : t - zeit <= 75 ? "jetzt" : "zuletzt", merk = zeit + "|" + art;
    if (merk === qJetzt && !sofort) return; qJetzt = merk;
    let erste = null;
    alle.forEach((q) => { const an = zeit !== null && +q.dataset.t === zeit; q.classList.toggle("jetzt", an && art === "jetzt"); q.classList.toggle("zuletzt", an && art === "zuletzt"); if (an && !erste) erste = q; });
    if (erste && (sofort || Date.now() - qBlaettern > 6000)) { const ziel = erste.offsetTop - ql.offsetTop - ql.clientHeight * 0.3; ql.scrollTo({ top: Math.max(0, ziel), behavior: sofort ? "auto" : "smooth" }); }
  }
  ["wheel", "touchmove", "keydown"].forEach((n) => document.getElementById("pc-qliste").addEventListener(n, () => { qBlaettern = Date.now(); }, { passive: true }));
  function binden() {
    el.knopf.addEventListener("click", () => (audio.paused ? spielen() : audio.pause()));
    const anteil = (e) => { const r = el.spur.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); };
    // Maus: springt sofort und zieht mit. Finger: Die Leiste ist so breit wie der Bildschirm – wer beim Blättern darauf landet, soll
    // nicht versehentlich springen. Darum zählt beim Finger erst das Loslassen (Tippen) oder ein Ziehen zur Seite; senkrechtes
    // Wischen rollt die Seite (touch-action: pan-y), der Browser meldet dann pointercancel.
    let zieht = false, finger = null;
    const fangen = (e) => { try { el.spur.setPointerCapture(e.pointerId); } catch (x) { /* ohne Fang geht es auch */ } };
    el.spur.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") { finger = { x: e.clientX, zieht: false }; return; }
      zieht = true; fangen(e); springe(anteil(e) * (audio.duration || aktiv.dauer));
    });
    el.spur.addEventListener("pointermove", (e) => {
      const a = anteil(e), d = audio.duration || aktiv.dauer;
      el.zeiger.style.left = (a * 100).toFixed(2) + "%"; el.zeiger.textContent = fmt(a * d);
      if (finger && !finger.zieht && Math.abs(e.clientX - finger.x) > 10) { finger.zieht = true; fangen(e); }
      if (zieht || (finger && finger.zieht)) springe(a * d);
    });
    el.spur.addEventListener("pointerup", (e) => { if (finger && !finger.zieht) springe(anteil(e) * (audio.duration || aktiv.dauer)); zieht = false; finger = null; });
    el.spur.addEventListener("pointercancel", () => { zieht = false; finger = null; });
    el.spur.addEventListener("keydown", (e) => {
      const d = audio.duration || aktiv.dauer, t = audio.currentTime;
      const ziel = { ArrowLeft: t - 5, ArrowRight: t + 5, PageDown: t - 30, PageUp: t + 30, Home: 0, End: d - 1 }[e.key];
      if (ziel !== undefined) { e.preventDefault(); springe(ziel); }
    });
    buehne.querySelectorAll(".pc-tempo button").forEach((b) => b.addEventListener("click", () => {
      tempo = +b.dataset.t; audio.playbackRate = audio.defaultPlaybackRate = tempo;
      try { localStorage.setItem(SPEICHER, String(tempo)); } catch (e) {}
      buehne.querySelectorAll(".pc-tempo button").forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.t === tempo)));
    }));
    el.kapKnoepfe.forEach((b) => b.addEventListener("click", () => { springe(aktiv.kapitel[+b.dataset.i].t); spielen(); }));
    buehne.querySelector(".pc-quellen-knopf").addEventListener("click", zeigeQuellen);
  }
  audio.addEventListener("timeupdate", () => { if (!document.hidden) stand(); });   // im Hintergrund nichts zeichnen – spart Akku
  audio.addEventListener("seeked", () => stand());
  audio.addEventListener("playing", () => { buehne.dataset.zustand = "spielt"; el.knopf?.setAttribute("aria-label", "Pause"); if (!rafId && !document.hidden) rafId = requestAnimationFrame(pegel); lage(); });
  audio.addEventListener("pause", () => { buehne.dataset.zustand = "pause"; el.knopf?.setAttribute("aria-label", "Weiter abspielen"); setzePegel(0); lage(); });
  audio.addEventListener("ended", () => { buehne.dataset.zustand = "aus"; lage(); });
  ["loadedmetadata", "ratechange", "seeked"].forEach((n) => audio.addEventListener(n, lage));
  // Zurück im Vordergrund: Anzeige nachziehen, Pegel wieder anwerfen; am Rechner eine unterbrochene Web-Audio-Schicht wecken.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    stand();
    if (ctx && ctx.state !== "running" && !audio.paused) ctx.resume().catch(() => {});
    if (!audio.paused && !rafId) rafId = requestAnimationFrame(pegel);
  });
  audio.addEventListener("error", () => { if (aktiv) buehne.querySelector(".pc-text").textContent = "Die Folge konnte nicht geladen werden. Bitte später noch einmal versuchen."; });
  if ("mediaSession" in navigator) {
    const ms = navigator.mediaSession;
    ms.setActionHandler("play", spielen); ms.setActionHandler("pause", () => audio.pause());
    ms.setActionHandler("seekbackward", () => springe(audio.currentTime - 15));
    ms.setActionHandler("seekforward", () => springe(audio.currentTime + 30));
    try { ms.setActionHandler("seekto", (d) => springe(d.seekTime)); } catch (e) {}
    // Vor und zurück springt kapitelweise – so lässt sich die Folge auch am Sperrbildschirm oder mit Kopfhörertasten steuern.
    const kapitel = (r) => { if (!aktiv) return; const t = audio.currentTime, ks = aktiv.kapitel; let i = 0; ks.forEach((k, n) => { if (t >= k.t - 0.2) i = n; });
      const ziel = r > 0 ? ks[i + 1] : (t - ks[i].t > 4 ? ks[i] : ks[Math.max(0, i - 1)]); if (ziel) springe(ziel.t); };
    try { ms.setActionHandler("previoustrack", () => kapitel(-1)); ms.setActionHandler("nexttrack", () => kapitel(1)); } catch (e) {}
  }
  // Stand an das Betriebssystem melden: Fortschrittsbalken und Laufzeit auf dem Sperrbildschirm stimmen dann auch im Hintergrund.
  function lage() {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.playbackState = audio.paused ? "paused" : "playing";
    const d = audio.duration;
    if (navigator.mediaSession.setPositionState && Number.isFinite(d) && d > 0) {
      try { navigator.mediaSession.setPositionState({ duration: d, playbackRate: audio.playbackRate || 1, position: Math.min(d, Math.max(0, audio.currentTime)) }); } catch (e) {}
    }
  }
  addEventListener("keydown", (e) => {
    if (e.target !== document.body || fenster.open || !aktiv) return;
    if (e.key === " " || e.key === "k") { e.preventDefault(); audio.paused ? spielen() : audio.pause(); }
  });
  let warteResize = 0;
  addEventListener("resize", () => { clearTimeout(warteResize); warteResize = setTimeout(() => {
    if (!aktiv || !el.spur) return;
    buehne.querySelector(".pc-balken.hinten").innerHTML = el.vorn.innerHTML = balken(aktiv.welle);
  }, 200); });

  // ---------- Quellen ----------
  function zeigeQuellen() {
    const f = aktiv;
    const ql = document.getElementById("pc-qliste");
    document.getElementById("pc-fenster-titel").textContent = `Quellen zu Folge ${f.nummer}`;
    ql.innerHTML = f.kapitel.map((k, i) => {
      const bis = f.kapitel[i + 1]?.t ?? Infinity;
      const hier = f.quellen.filter((x) => x.t >= k.t - 0.5 && x.t < bis - 0.5);
      if (!hier.length) return "";
      return `<h4>${esc(k.titel)}</h4>` + hier.map((x) => {
        const eigen = /^eigene lesart/i.test(x.aussage);
        const aussage = eigen ? x.aussage.replace(/^eigene lesart:\s*/i, "") : x.aussage;
        return `<div class="pc-q" data-t="${x.t}"><i class="pc-q-ton" aria-hidden="true"><b></b><b></b><b></b></i><button type="button" data-t="${x.t}" aria-label="Zur Stelle ${fmt(x.t)} springen">${fmt(x.t)}</button>
          <strong>${esc(aussage)}${eigen ? " <em>eigene Lesart</em>" : ""}</strong>
          <span>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.quelle)}</a>` : esc(x.quelle)} · gesagt von ${esc(String(x.sprecher || "").charAt(0) + String(x.sprecher || "").slice(1).toLowerCase())}</span></div>`;
      }).join("");
    }).join("");
    ql.querySelectorAll("button[data-t]").forEach((b) => b.addEventListener("click", () => { fenster.close(); springe(+b.dataset.t - 0.4); spielen(); }));
    fenster.showModal();
    ql.scrollTop = 0;
    quellenStand(audio.currentTime, true);
  }
  fenster.querySelector(".pc-zu").addEventListener("click", () => fenster.close());
  fenster.addEventListener("click", (e) => { if (e.target === fenster) fenster.close(); });

  // ---------- Laden ----------
  // Folgen, die in der Verwaltung ausgeblendet wurden (blatt/lage.js), tauchen hier nicht auf – auch nicht über einen alten Link.
  const besetzungLaden = fetch("daten/podcast-besetzung.json", { cache: "no-cache" }).then((r) => r.json()).catch(() => null);
  Promise.all([fetch("daten/podcast.json", { cache: "no-cache" }).then((r) => r.json()), window.BONIBLATT_LAGE || Promise.resolve(null), besetzungLaden]).then(([d, lage, b]) => {
    besetzung = b; pausen = (lage && lage.podcastPause) || []; termine = (d.folgen || []).map((f) => f.datum);
    const weg = new Set((lage && lage.versteckt) || []);
    folgen = (d.folgen || []).filter((f) => !weg.has(f.id)).sort((a, b) => b.datum.localeCompare(a.datum) || b.nummer - a.nummer);
    if (!folgen.length) { buehne.querySelector(".pc-text").textContent = "Die erste Folge erscheint bald."; return; }
    zeigeListe();
    const wahl = folgen.find((f) => f.id === q.get("folge")) || folgen[0];
    zeigeFolge(wahl, false, +q.get("t") || 0);
  }).catch(() => { buehne.querySelector(".pc-text").textContent = "Die Folgen konnten nicht geladen werden."; });

  // ---------- Wer hier spricht: die Figuren (daten/podcast-besetzung.json, Bilder unter bilder/figuren/) ----------
  besetzungLaden.then((b) => {
    if (!b) return;
    const alle = Object.entries(b.figuren || {}).filter(([, f]) => f.vorstellung);
    if (!alle.length) return;
    alle.sort(([a], [c]) => (c === b.gastgeber) - (a === b.gastgeber));
    document.getElementById("pc-figuren").innerHTML = alle.map(([k, f], i) => {
      const haupt = k === b.gastgeber, themen = haupt ? "In jeder Folge dabei" : (f.themen || []).slice(0, 3).join(", ");
      return `<article class="pc-figur" style="--nr:${f.farbe ?? i % 5}">
        <div class="pc-bildfeld" aria-hidden="true"><i class="pc-sonne"></i><i class="pc-kreis"></i>
          <div class="pc-kopfbild">${f.bild ? `<img src="${esc(f.bild)}" alt="" width="384" height="384" loading="lazy" decoding="async">` : `<span>${esc(f.name.charAt(0))}</span>`}</div></div>
        <div class="pc-wer"><h4>${esc(f.name)}</h4>
          <p class="pc-rolle">${esc(f.rolle)}${haupt ? ", Hauptmoderation" : ""}</p>
          <p class="pc-ueber">${esc(f.vorstellung)}</p>
          ${(f.glaubenssaetze || []).length ? `<div class="pc-glaube"><p class="pc-glaube-titel">Glaubenssätze</p><ul>${f.glaubenssaetze.map((s) => `<li>„${esc(s)}“</li>`).join("")}</ul></div>` : ""}
          ${themen ? `<p class="pc-themen">${esc(themen)}</p>` : ""}</div></article>`; }).join("");
    document.getElementById("pc-runde").hidden = false;
  }).catch(() => {});
})();
