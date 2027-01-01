/* Lage der Seite – fragt beim Laden den Dienst (cloudflare/bestenliste, GET /lage). Gesetzt wird sie in der Verwaltung.
   • Pause: Die ganze Seite lässt sich pausieren (Umbau, Fehler, Notfall). Dann liegt ein ruhiger Hinweis über allem; die Verwaltung
     bleibt erreichbar. Mit ?durch=1 sieht man die Seite trotzdem (gilt nur für diesen Reiter).
   • Ausgeblendete Podcast-Folgen: erscheinen nicht in der Liste; für die neueste gibt es dann auch keine Werbung (Flieger, „Neu“).
   • rueck: Der Dienst nimmt Rückmeldungen an – erst dann zeigt die Startseite den Knopf dafür.
   • podcastPause: in der Verwaltung ausgesetzte Podcast-Montage ab heute – die Podcast-Seite nennt damit den Tag der nächsten Folge.
   • Bleibt die Ausgabe aus (daten/letzte.json nennt die jüngste): Gezählt werden die Werktage ohne Ausgabe (Feiertage nicht, blatt/feiertage.js). Am ersten und zweiten steht ein
     Hinweis unter dem Datum (blatt/bb.js fragt window.BONIBLATT_FEHLT). Ab dem dritten pausiert die Seite von selbst – und öffnet von
     selbst wieder, sobald eine neue Ausgabe da ist. Auf dieser Pause stehen Verweise zu Podcast und Archiv. Zum Ansehen: ?fehlt=1, ?fehlt=2, ?fehlt=3.
   Antwortet der Dienst nicht, gilt der zuletzt bekannte Stand (im Browser gemerkt), sonst: keine Pause, nichts ausgeblendet.
   Andere Skripte warten auf window.BONIBLATT_LAGE (ein Versprechen, das nach spätestens 1,2 Sekunden einen Stand liefert). */
(() => {
  const ZIEL = "https://boniblatt-bestenliste.ahmadmimam10.workers.dev/lage", MERK = "boniblatt-lage", WERBUNG = "Neue Podcast-Folge ist raus!";
  const LEER = { pause: false, text: "", versteckt: [], rueck: false, podcastPause: [] };
  const sauber = l => l && typeof l === "object" ? { pause: l.pause === true, text: String(l.text || "").slice(0, 240), versteckt: Array.isArray(l.versteckt) ? l.versteckt.map(String) : [], rueck: l.rueck === true,
    podcastPause: Array.isArray(l.podcastPause) ? l.podcastPause.map(String).filter(t => /^\d{4}-\d{2}-\d{2}$/.test(t)).slice(0, 30) : [] } : null;
  let stand = LEER; try { stand = sauber(JSON.parse(localStorage.getItem(MERK) || "null")) || LEER; } catch (e) { /* ohne Speicher: jedes Mal frisch */ }
  const q = new URLSearchParams(location.search);
  let durch = q.has("durch"); try { if (durch) sessionStorage.setItem("boniblatt-durch", "1"); durch = sessionStorage.getItem("boniblatt-durch") === "1"; } catch (e) { /* bleibt bei der Adresse */ }

  // ---- Bleibt die Ausgabe aus? Werktage (Mo–Fr ohne Feiertage) nach der letzten Ausgabe; der heutige zählt erst ab 6:30 Uhr UTC (7:30 Uhr Winter-,
  // 8:30 Uhr Sommerzeit) – dann sind Morgenlauf und Nachlauf durch. tage: fehlende Werktage · heute: die heutige fehlt · folgt: die
  // heutige ist noch nicht fällig.
  const tagBerlin = t => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(t);
  const werktag = d => window.BONIBLATT_TAGE ? window.BONIBLATT_TAGE.erscheint(d) : ![0, 6].includes(new Date(d + "T12:00:00Z").getUTCDay());
  function fehlt(letzte, jetzt = new Date()) {
    const probe = parseInt(q.get("fehlt"), 10);
    if (probe >= 0) return { tage: probe, heute: probe > 0, folgt: probe === 0 };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(letzte || "")) return { tage: 0, heute: false, folgt: false };
    const heute = tagBerlin(jetzt), spaet = jetzt.getUTCHours() * 60 + jetzt.getUTCMinutes() >= 390, offen = letzte < heute && werktag(heute);
    let tage = 0;
    for (let d = letzte, i = 0; i < 400; i++) { d = new Date(Date.parse(d + "T12:00:00Z") + 864e5).toISOString().slice(0, 10); if (d > heute) break; if (werktag(d) && (d < heute || spaet)) tage++; }
    return { tage, heute: offen && spaet, folgt: offen && !spaet };
  }
  window.BONIBLATT_FEHLT = fehlt;
  let auto = "";   // Text der Pause, die sich die Seite selbst verordnet (ab drei Werktagen ohne Ausgabe)

  function pause(an, text, technisch) {
    let p = document.getElementById("bb-pause");
    if (!an) { if (p) { p.remove(); document.documentElement.style.overflow = ""; } return; }
    if (!p) {
      p = document.createElement("div"); p.id = "bb-pause"; p.setAttribute("role", "alertdialog"); p.setAttribute("aria-modal", "true"); p.setAttribute("aria-label", "Das Boniblatt macht Pause");
      p.innerHTML = `<style>#bb-pause{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:28px;box-sizing:border-box;background:#f6f4ef;color:#141414;text-align:center;font:400 18px/1.5 "Bricolage Grotesque",system-ui,sans-serif}
#bb-pause img{width:min(44vw,168px);height:auto}
#bb-pause h1{margin:0;font:640 clamp(34px,7vw,58px)/1 "Fraunces",Georgia,serif;font-variation-settings:"SOFT" 100,"WONK" 1,"opsz" 144;letter-spacing:-.035em;color:#141414}
#bb-pause h1 b{color:#c8102e;font-weight:inherit}
#bb-pause p{margin:0;max-width:30em;color:#5b554d;white-space:pre-line}
#bb-pause a{position:absolute;left:0;right:0;bottom:max(18px,env(safe-area-inset-bottom));margin:auto;width:max-content;padding:8px 12px;color:#8d867b;font-size:13px;text-decoration:none}
#bb-pause a:hover,#bb-pause a:focus-visible{color:#141414;text-decoration:underline}
#bb-pause nav{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}#bb-pause nav[hidden]{display:none}
#bb-pause nav a{position:static;margin:0;padding:11px 22px;border-radius:999px;box-shadow:inset 0 0 0 1.5px #141414;color:#141414;font-size:15px;font-weight:600}
#bb-pause nav a:hover,#bb-pause nav a:focus-visible{background:#141414;color:#f6f4ef;text-decoration:none}</style>
<img src="bilder/zeichen.svg" alt=""><h1>Kurze Pause<b>.</b></h1><p></p><nav aria-label="Weiter erreichbar" hidden><a href="podcast.html?durch=1">Podcast</a><a href="./?ohne&amp;archiv&amp;durch=1">Archiv</a></nav><a href="verwaltung.html">Verwaltung</a>`;
      (document.body || document.documentElement).appendChild(p);
    }
    p.querySelector("h1").firstChild.textContent = technisch ? "Technische Pause" : "Kurze Pause";
    p.querySelector("nav").hidden = !technisch;   // Podcast und Archiv bleiben bei der selbst verordneten Pause erreichbar (?durch=1 gilt für diesen Reiter)
    p.querySelector("p").textContent = text || "Das Mainzer Boniblatt ist bald wieder da.";
    document.documentElement.style.overflow = "hidden";
  }
  // Ist die neueste Folge ausgeblendet, verschwindet auch die Werbung dafür: der Glanz am Podcast-Knopf und der Flieger im Startbild.
  function werbung(l) {
    const p = window.BONIBLATT_PODCAST, n = p && p.neueste; if (!n || !l.versteckt.includes(n.id)) return;
    p.istNeu = p.fliegt = false;
    const f = window.BONIBLATT_FLIEGER; if (f) for (const k of Object.keys(f)) if (f[k] === WERBUNG) delete f[k];
    document.querySelectorAll(".kopf-podcast.neu").forEach(x => x.classList.remove("neu"));
    document.querySelectorAll(".fu-spruchflieger").forEach(x => { if (x.textContent.includes(WERBUNG)) x.remove(); });
  }
  // Die von Hand geschaltete Pause (Verwaltung) geht vor – mit ihrem Text; sonst gilt die selbst verordnete.
  const anwenden = l => { pause((l.pause || !!auto) && !durch, l.pause ? l.text : auto, !l.pause && !!auto); werbung(l); };
  fetch("daten/letzte.json", { cache: "no-cache" }).then(r => (r.ok ? r.json() : null)).then(d => {
    const letzte = d && d.ausgabe; if (fehlt(letzte).tage < 3) return;
    const wann = /^\d{4}-\d{2}-\d{2}$/.test(letzte || "") ? " ist von " + new Date(letzte + "T12:00:00").toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" }) : " liegt mehrere Tage zurück";
    auto = `Die letzte Ausgabe${wann}. Seitdem ist keine neue erschienen – es gibt ein technisches Problem.\nDie Seite pausiert, bis wieder eine Ausgabe da ist.`;
    anwenden(stand);
  }).catch(() => { /* ohne die Angabe keine selbst verordnete Pause */ });
  const holen = () => fetch(ZIEL, { cache: "no-store" }).then(r => (r.ok ? r.json() : null)).then(l => {
    const neu = sauber(l); if (!neu) return;
    stand = neu; try { localStorage.setItem(MERK, JSON.stringify(neu)); } catch (e) { /* dann eben nicht merken */ }
    anwenden(stand);
  }).catch(() => { /* Dienst nicht erreichbar: es bleibt beim bekannten Stand */ });

  anwenden(stand);
  if (!document.body) document.addEventListener("DOMContentLoaded", () => anwenden(stand));   // Werbung, die erst später ins Bild kommt
  window.BONIBLATT_LAGE = new Promise(fertig => { const zeit = setTimeout(() => fertig(stand), 1200); holen().then(() => { clearTimeout(zeit); fertig(stand); }); });
  // Wer den Reiter offen hat und zurückkommt, bekommt eine inzwischen geschaltete Pause ebenfalls mit.
  document.addEventListener("visibilitychange", () => { if (!document.hidden) holen(); });
})();
