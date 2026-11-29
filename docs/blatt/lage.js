/* Lage der Seite – fragt beim Laden den Dienst (cloudflare/bestenliste, GET /lage). Gesetzt wird sie in der Verwaltung.
   • Pause: Die ganze Seite lässt sich pausieren (Umbau, Fehler, Notfall). Dann liegt ein ruhiger Hinweis über allem; die Verwaltung
     bleibt erreichbar. Mit ?durch=1 sieht man die Seite trotzdem (gilt nur für diesen Reiter).
   • Ausgeblendete Podcast-Folgen: erscheinen nicht in der Liste; für die neueste gibt es dann auch keine Werbung (Flieger, „Neu“).
   • rueck: Der Dienst nimmt Rückmeldungen an – erst dann zeigt die Startseite den Knopf dafür.
   Antwortet der Dienst nicht, gilt der zuletzt bekannte Stand (im Browser gemerkt), sonst: keine Pause, nichts ausgeblendet.
   Andere Skripte warten auf window.BONIBLATT_LAGE (ein Versprechen, das nach spätestens 1,2 Sekunden einen Stand liefert). */
(() => {
  const ZIEL = "https://boniblatt-bestenliste.ahmadmimam10.workers.dev/lage", MERK = "boniblatt-lage", WERBUNG = "Neue Podcast-Folge ist raus!";
  const LEER = { pause: false, text: "", versteckt: [], rueck: false };
  const sauber = l => l && typeof l === "object" ? { pause: l.pause === true, text: String(l.text || "").slice(0, 240), versteckt: Array.isArray(l.versteckt) ? l.versteckt.map(String) : [], rueck: l.rueck === true } : null;
  let stand = LEER; try { stand = sauber(JSON.parse(localStorage.getItem(MERK) || "null")) || LEER; } catch (e) { /* ohne Speicher: jedes Mal frisch */ }
  const q = new URLSearchParams(location.search);
  let durch = q.has("durch"); try { if (durch) sessionStorage.setItem("boniblatt-durch", "1"); durch = sessionStorage.getItem("boniblatt-durch") === "1"; } catch (e) { /* bleibt bei der Adresse */ }

  function pause(an, text) {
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
#bb-pause a:hover,#bb-pause a:focus-visible{color:#141414;text-decoration:underline}</style>
<img src="bilder/zeichen.svg" alt=""><h1>Kurze Pause<b>.</b></h1><p></p><a href="verwaltung.html">Verwaltung</a>`;
      (document.body || document.documentElement).appendChild(p);
    }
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
  const anwenden = l => { pause(l.pause && !durch, l.text); werbung(l); };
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
