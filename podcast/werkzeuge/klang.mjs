// Feste Klangfarbe einer Stimme (besetzung.json → figuren → "klang": { "kurve": { Hz: dB } }) – genutzt von gespraech.mjs und abmischen.mjs.
// Bewusst nur ein fester Filter: Was sich im Verlauf bewegt (Gate, Kompressor, Nachhall-Abzug), klang abgehackt oder wie unter Wasser (Rückmeldung vom 29.12.2026).
// firequalizer verschiebt den Ton um KLANG_VERZUG Sekunden, das wird beim Schneiden wieder abgezogen.
export const KLANG_VERZUG = 0.03;
export const klangKette = (kurve) => `highpass=f=60,firequalizer=gain_entry='${Object.entries(kurve).map(([f, g]) => `entry(${f},${g})`).join(';')}':delay=${KLANG_VERZUG}:accuracy=5`;
