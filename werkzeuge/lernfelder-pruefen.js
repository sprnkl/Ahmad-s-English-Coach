// Prüft lernfelder.js auf typische Fehler.
// Aufruf (im Hauptordner der App):  node werkzeuge/lernfelder-pruefen.js
// Optional: --saetze  zeigt alle Sätze, die der Satzbaukasten bilden kann.

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const code = fs.readFileSync(path.join(root, 'lernfelder.js'), 'utf8');
let COURSE_DATA;
try {
    COURSE_DATA = new Function(code + '\nreturn COURSE_DATA;')();
} catch (e) {
    console.error('❌ lernfelder.js hat einen Syntaxfehler (Komma/Klammer vergessen?):\n   ' + e.message);
    process.exit(1);
}

const errors = [];
const warnings = [];
const ids = new Set();
const mp3 = new Set(fs.readdirSync(root).filter(f => f.endsWith('.mp3')));
const key = (en) => en.toLowerCase().replace(/[^a-z0-9]/g, '_');
let words = 0, withAudio = 0;
const meaningByKey = {};

COURSE_DATA.forEach((u, i) => {
    const where = u.id || `Lernfeld Nr. ${i + 1}`;
    if (!u.id) errors.push(`${where}: "id" fehlt`);
    if (ids.has(u.id)) errors.push(`${where}: id doppelt`);
    ids.add(u.id);
    ['en', 'de', 'ar'].forEach(l => { if (!u.title || !u.title[l]) errors.push(`${where}: title.${l} fehlt`); });
    if (!u.icon) errors.push(`${where}: icon fehlt`);
    if (!Array.isArray(u.vocab) || u.vocab.length === 0) errors.push(`${where}: keine Wörter (vocab)`);
    (u.vocab || []).forEach((v, j) => {
        words++;
        ['en', 'de', 'ar', 'icon'].forEach(f => { if (!v[f]) errors.push(`${where}, Wort ${j + 1}: "${f}" fehlt`); });
        if (!v.en) return;
        const k = key(v.en);
        if (mp3.has(`${k}_en.mp3`) && mp3.has(`${k}_ar.mp3`)) withAudio++;
        if (meaningByKey[k] && meaningByKey[k].ar !== v.ar)
            warnings.push(`"${v.en}" gibt es schon in ${meaningByKey[k].unit} mit anderer arabischer Übersetzung (gleiche Audiodatei!)`);
        else meaningByKey[k] = { ar: v.ar, unit: where };
    });
    if (u.vocab && u.vocab.length < 6) warnings.push(`${where}: nur ${u.vocab.length} Wörter (Memory braucht 6, wiederholt dann Wörter)`);
    const sp = u.sentenceParts;
    if (!sp || !sp.col1 || !sp.col2 || !sp.col3) { errors.push(`${where}: sentenceParts braucht col1, col2 und col3`); return; }
    ['col1', 'col2', 'col3'].forEach(c => {
        if (!sp[c].title) errors.push(`${where}: ${c}.title fehlt`);
        if (!Array.isArray(sp[c].items) || !sp[c].items.length) errors.push(`${where}: ${c}.items ist leer`);
    });
    if (process.argv.includes('--saetze')) {
        console.log(`\n${u.title.en}`);
        sp.col1.items.forEach(a => sp.col2.items.forEach(b => sp.col3.items.forEach(c =>
            console.log(`   ${a} ${b} ${c}${u.sentenceEnd || '.'}`))));
    }
});

console.log(`\n${COURSE_DATA.length} Lernfelder, ${words} Wörter (${withAudio} mit eigener MP3, Rest per Browser-Stimme)`);
warnings.forEach(w => console.log('⚠️  ' + w));
errors.forEach(e => console.log('❌ ' + e));
if (errors.length) process.exit(1);
console.log('✅ Keine Fehler gefunden.');
