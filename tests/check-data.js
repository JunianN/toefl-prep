// Pengecekan bank soal: node tests/check-data.js
// Gagal (exit 1) kalau ada soal yang rusak. Jalankan setiap kali menambah atau mengubah js/data.js.
const fs = require('fs');
const path = require('path');

global.window = {};
require('../js/data.js');
const D = window.TOEFL_DATA;

// Pakai daftar tipe dan aturan pelabelan yang sama persis dengan aplikasi
const app = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
const from = app.indexOf('const SKILLS = {');
const to = app.indexOf('Object.values(POOL).forEach((q) => { q.skill');
if (from < 0 || to < 0) { console.error('SKILLS / skillOf tidak ditemukan di js/app.js'); process.exit(1); }
const { SKILLS, skillOf } = new Function(`${app.slice(from, to)}; return { SKILLS, skillOf };`)();

const errors = [];
const err = (id, msg) => errors.push(`${id}: ${msg}`);
const ids = new Set();
const useId = (id) => { if (!id) err('?', 'id kosong'); else if (ids.has(id)) err(id, 'id dipakai dua kali'); ids.add(id); };
const perSkill = Object.fromEntries(Object.keys(SKILLS).map((k) => [k, 0]));
let longest = 0, shuffled = 0;

function checkQuestion(q, section, part) {
  useId(q.id);
  if (!q.q || !q.q.trim()) err(q.id, 'pertanyaan kosong');
  if (!Array.isArray(q.options) || q.options.length !== 4) return err(q.id, 'harus punya 4 opsi');
  if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) err(q.id, 'ada opsi kembar');
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) return err(q.id, 'answer harus 0–3');
  checkExplain(q);
  if (/\b(opsi|pilihan|jawaban) [A-D]\b/.test(q.explain || '')) err(q.id, 'explain menyebut huruf opsi, padahal opsi diacak');
  checkSkill(q, section, part);
  shuffled++;
  if (q.options.every((o, i) => i === q.answer || o.length < q.options[q.answer].length)) longest++;
}
function checkExplain(q) { if (!q.explain || q.explain.length < 15) err(q.id, 'explain kosong atau terlalu pendek'); }
function checkSkill(q, section, part) {
  const k = skillOf({ ...q, section, part });
  if (!SKILLS[k]) return err(q.id, `tipe soal tidak dikenal: ${k}`);
  if (SKILLS[k].sec !== section) err(q.id, `tipe ${k} bukan untuk bagian ${section}`);
  perSkill[k]++;
}

D.structure.forEach((q) => {
  checkQuestion(q, 'structure');
  if ((q.q.match(/_____/g) || []).length !== 1) err(q.id, 'harus punya tepat satu _____');
});

D.written.forEach((q) => {
  useId(q.id);
  const letters = q.parts.filter(Array.isArray).map((p) => p[0]).join('');
  if (letters !== 'ABCD') err(q.id, `bagian bergaris bawah harus A, B, C, D berurutan (sekarang: ${letters})`);
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) err(q.id, 'answer harus 0–3');
  const text = q.parts.map((p) => (Array.isArray(p) ? p[1] : p)).join('');
  if (/ {2}| [.,]/.test(text)) err(q.id, `spasi janggal: "${text}"`);
  if (!/^[A-Z].*[.?]$/.test(text)) err(q.id, `kalimat harus diawali huruf besar dan diakhiri tanda baca: "${text}"`);
  checkExplain(q);
  checkSkill(q, 'structure');
});

const norm = (s) => ` ${s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
D.reading.forEach((p) => {
  useId(p.id);
  if (!p.title || !p.topic || !p.paras.length) err(p.id, 'title, topic, atau paras kosong');
  p.questions.forEach((q) => {
    checkQuestion(q, 'reading');
    if (!q.id.startsWith(p.id + 'q')) err(q.id, `id harus diawali ${p.id}q`);
    if (q.para !== undefined && !p.paras[q.para - 1]) err(q.id, `paragraf ${q.para} tidak ada`);
    const said = q.q.match(/paragraph (\d+)/);
    if (said && +said[1] !== q.para) err(q.id, `soal menyebut paragraf ${said[1]}, tapi para = ${q.para}`);
    if (q.word && !norm(p.paras[q.para - 1] || '').includes(norm(q.word))) err(q.id, `kata "${q.word}" tidak ada di paragraf ${q.para}`);
  });
});

const checkScript = (a) => {
  if (!Array.isArray(a.script) || !a.script.length) return err(a.id, 'script kosong');
  a.script.forEach((l, i) => { if (!['M', 'W'].includes(l.s) || !l.t) err(a.id, `baris script ${i + 1} tidak valid`); });
};
D.listeningA.forEach((a) => { checkQuestion(a, 'listening', 'A'); checkScript(a); });
D.listening.forEach((a) => {
  useId(a.id); checkScript(a);
  if (!/^(Conversation|Lecture)/.test(a.type)) err(a.id, 'type harus diawali Conversation atau Lecture');
  a.questions.forEach((q) => {
    checkQuestion(q, 'listening', a.type.startsWith('Conversation') ? 'B' : 'C');
    if (!q.id.startsWith(a.id + 'q')) err(q.id, `id harus diawali ${a.id}q`);
  });
});

const words = D.vocab.map((v) => v.w);
words.forEach((w, i) => { if (words.indexOf(w) !== i) err(w, 'kosakata kembar'); });
D.vocab.forEach((v) => ['w', 'pos', 'id', 'syn', 'ex'].forEach((k) => { if (!v[k]) err(v.w, `field ${k} kosong`); }));

const n = (arr) => arr.reduce((t, x) => t + x.questions.length, 0);
console.log(`Structure ${D.structure.length} + Written ${D.written.length} | Reading ${D.reading.length} passage, ${n(D.reading)} soal | Listening A ${D.listeningA.length}, B/C ${D.listening.length} audio, ${n(D.listening)} soal | Kosakata ${D.vocab.length}`);
console.log('Soal per tipe:', Object.entries(perSkill).map(([k, v]) => `${k} ${v}`).join(', '));
const at = [0, 0, 0, 0]; D.written.forEach((q) => at[q.answer]++);
console.log(`Sebaran kunci Written A–D: ${at.join('/')} | Kunci = opsi terpanjang: ${Math.round((longest / shuffled) * 100)}% (idealnya sekitar 25%)`);
if (errors.length) { console.error(`\n${errors.length} masalah:\n- ${errors.join('\n- ')}`); process.exit(1); }
console.log('Semua soal valid.');
