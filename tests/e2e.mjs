// Uji browser (headless Chrome): node tests/e2e.mjs
// Tanpa dependensi; butuh Node 22+ dan Chrome. Lokasi Chrome lain: set CHROME_PATH.
// Memakai profil Chrome sementara dan suara TTS palsu, jadi progres di browser asli tidak tersentuh.
// Yang TIDAK diuji: suara TTS asli dan browser selain Chrome.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ── Server statis lokal ── */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = normalize(join(ROOT, p.endsWith('/') ? p + 'index.html' : p));
  if (!file.startsWith(normalize(ROOT)) || file.includes(sep + '.git') || !existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/`;

/* ── Chrome lewat DevTools Protocol ── */
const chromePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && existsSync(p));
if (!chromePath) { console.error('Chrome tidak ditemukan. Set CHROME_PATH.'); process.exit(2); }
const profile = mkdtempSync(join(tmpdir(), 'toefl-e2e-'));
// Tanpa flag --disable-*, headless Chrome memuat ulang halaman sendiri ±5,6 detik setelah start dan uji gagal acak
const chrome = spawn(chromePath, ['--headless=new', '--remote-debugging-port=0', '--no-first-run', '--disable-background-networking', '--disable-component-update',
  '--disable-sync', '--disable-default-apps', `--user-data-dir=${profile}`, 'about:blank']);
const browserWs = await new Promise((resolve, reject) => {
  let buf = '';
  chrome.stderr.on('data', (d) => { buf += d; const m = buf.match(/DevTools listening on (ws:\S+)/); if (m) resolve(m[1]); });
  setTimeout(() => reject(new Error('Chrome tidak merespons')), 20000).unref();
});
const ws = new WebSocket(browserWs);
await new Promise((r) => ws.addEventListener('open', r));
let seq = 0, session; const pending = {}; const pageErrors = [];
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending[m.id]) { pending[m.id](m); delete pending[m.id]; }
  if (m.method === 'Runtime.exceptionThrown') pageErrors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++seq;
  pending[id] = (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result));
  ws.send(JSON.stringify({ id, method, params, ...(session ? { sessionId: session } : {}) }));
});
const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
session = (await send('Target.attachToTarget', { targetId, flatten: true })).sessionId;

const ev = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};
const until = async (expr, what = expr, ms = 8000) => {
  const end = Date.now() + ms;
  while (Date.now() < end) { if (await ev(`!!(${expr})`)) return; await sleep(25); }
  throw new Error(`tidak tercapai: ${what}`);
};
const go = async (hash) => { await ev(`location.hash = ${JSON.stringify(hash)}`); await until(`location.hash === ${JSON.stringify(hash)}`); await sleep(60); };
const click = (sel) => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) throw new Error('elemen tidak ada: ' + ${JSON.stringify(sel)}); e.click(); })()`);
const text = (sel) => ev(`document.querySelector(${JSON.stringify(sel)})?.innerText || ''`);
const stored = (k) => ev(`JSON.parse(localStorage.getItem('toefl:${k}'))`);
const reload = async () => { const n = ++seq; await send('Page.navigate', { url: BASE + '?r=' + n + '#/' }); await until(`location.search === '?r=${n}' && document.querySelector('.hero')`); };
const reset = async () => { await ev('localStorage.clear(); sessionStorage.clear()'); await reload(); };

/* ── Uji kecil ── */
let failed = 0, passed = 0;
const eq = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${what}: dapat ${JSON.stringify(a)}, harusnya ${JSON.stringify(b)}`); };
const ok = (v, what) => { if (!v) throw new Error(what); };
async function test(name, fn) {
  pageErrors.length = 0;
  try {
    await reset(); await fn();
    if (pageErrors.length) throw new Error('error di halaman: ' + pageErrors.join(' | '));
    passed++; console.log('  ok    ' + name);
  } catch (e) { failed++; console.log('  GAGAL ' + name + '\n        ' + e.message); }
}

// Di dalam halaman: __key() = indeks opsi yang benar untuk soal di layar, dicari dari bank soal
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Page.addScriptToEvaluateOnNewDocument', { source: `
  // Geser "hari ini" sebanyak sessionStorage.shift hari
  const RealDate = Date, shift = (+sessionStorage.getItem('shift') || 0) * 864e5;
  if (shift) window.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(RealDate.now() + shift); } static now() { return RealDate.now() + shift; } };
  window.__said = [];
  window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
  window.__voices = ['David', 'Mark', 'Zira'].map((n) => ({ name: 'Microsoft ' + n, lang: 'en-US' }));
  window.__tts = 'ok'; // 'ok', 'error' (ditolak perangkat), atau 'silent' (tidak ada kabar sama sekali)
  speechSynthesis.getVoices = () => [...window.__voices];
  speechSynthesis.speak = (u) => {
    window.__said.push({ text: u.text, voice: u.voice?.name, pitch: u.pitch });
    if (window.__tts === 'ok') setTimeout(() => { u.onstart?.(); u.onend?.(); }, 5);
    if (window.__tts === 'error') setTimeout(() => u.onerror?.({ error: 'not-allowed' }), 5);
  };
  speechSynthesis.cancel = () => {};
  window.__key = () => {
    const D = window.TOEFL_DATA;
    const opts = [...document.querySelectorAll('.opt')].map((o) => o.lastElementChild.textContent);
    const all = [...D.structure, ...D.listeningA, ...D.reading.flatMap((p) => p.questions), ...D.listening.flatMap((a) => a.questions),
      ...D.written.map((w) => ({ ...w, options: w.parts.filter(Array.isArray).map((p) => p[1]) }))];
    const same = all.filter((q) => [...q.options].sort().join('|') === [...opts].sort().join('|'));
    const shown = document.querySelector('.qprompt')?.textContent || '';
    const q = same.length > 1 ? same.find((x) => x.q && shown.includes(x.q.split('_____')[0])) : same[0];
    if (!q) throw new Error('soal di layar tidak ada di bank: ' + opts.join(' / '));
    return opts.indexOf(q.options[q.answer]);
  };
` });
await send('Page.navigate', { url: BASE }); await until(`document.querySelector('.hero')`);

const total = () => ev(`+document.querySelector('.quiz-meta .pill').innerText.split('/')[1]`);
const answer = (right = true) => ev(`document.querySelectorAll('.opt')[${right ? '__key()' : '(__key() + 1) % 4'}].click()`);
const advance = () => ev(`(document.querySelector('.qcard [data-act="next"]') || document.querySelector('.qcard [data-act="submit"]')).click()`);

console.log('Uji browser (headless Chrome)');

await test('semua halaman terbuka', async () => {
  for (const r of ['structure', 'reading', 'listening', 'vocab', 'writing', 'fulltest', 'progress', 'goal', '']) {
    await go('#/' + r); ok((await text('h1')).length > 3, `halaman #/${r} kosong`);
  }
});

await test('latihan Structure: semua benar = 100%', async () => {
  await go('#/structure'); await click('[data-act="start-structure:mixed"]'); await until(`document.querySelector('.opt')`);
  const n = await total();
  eq(n, await ev('TOEFL_DATA.structure.length + TOEFL_DATA.written.length'), 'jumlah soal');
  for (let i = 0; i < n; i++) { await answer(); ok(await ev(`!!document.querySelector('.feedback.ok')`), `soal ${i + 1} dinilai salah`); await advance(); }
  await until(`location.hash === '#/result'`);
  ok((await text('.score-ring')).includes('100%'), 'skor bukan 100%');
  eq(await stored('mistakes'), [], 'bank kesalahan');
});

await test('setiap passage Reading dan audio Listening bisa dikerjakan', async () => {
  for (const [route, act, list] of [['#/reading', 'start-reading', 'reading'], ['#/listening', 'start-listening', 'listening']]) {
    for (const id of await ev(`TOEFL_DATA.${list}.map((x) => x.id)`)) {
      await go(route); await click(`[data-act="${act}:${id}"]`); await until(`document.querySelector('.opt')`, id);
      for (let i = await total(); i > 0; i--) { await answer(); ok(await ev(`!!document.querySelector('.feedback.ok')`), `${id}: kunci dinilai salah`); await advance(); }
      await until(`location.hash === '#/result'`, `${id} selesai`);
    }
  }
});

await test('soal yang dilewati tidak dihitung salah', async () => {
  await go('#/structure'); await click('[data-act="start-structure:completion"]'); await until(`document.querySelector('.opt')`);
  const n = await total();
  for (let i = 0; i < n; i++) { if (i < 3) await click('[data-act="skip"]'); else await answer(i !== 3); await advance(); }
  await until(`location.hash === '#/result'`);
  const h = (await stored('history')).at(-1);
  eq([h.correct, h.total], [n - 4, n - 3], 'skor');
  eq((await stored('mistakes')).length, 1, 'bank kesalahan');
  eq((await stored('alog')).length, n - 3, 'jawaban tercatat');
});

await test('simulasi Reading: 5 passage, soal kosong dihitung salah', async () => {
  await go('#/reading'); await click('[data-act="sim-reading"]'); await until(`document.querySelector('.palette')`);
  const n = await total();
  ok(await ev(`!!document.querySelector('#timer')`), 'timer tidak ada');
  const seen = new Set();
  for (let i = 0; i < n - 2; i++) { seen.add(await ev(`document.querySelector('.ctx').dataset.key`)); await answer(); await advance(); }
  eq(seen.size, 5, 'jumlah passage');
  await click('.palette [data-act="submit"]'); ok((await text('.warn-text')).includes('2 soal'), 'peringatan soal kosong');
  await click('.palette [data-act="submit"]'); await until(`location.hash === '#/result'`);
  const h = (await stored('history')).at(-1);
  eq([h.correct, h.total], [n - 2, n], 'skor');
});

await test('analisis kelemahan dan latihan untuk semua tipe', async () => {
  await go('#/structure'); await click('[data-act="start-structure:mixed"]'); await until(`document.querySelector('.opt')`);
  for (let i = await total(); i > 0; i--) { await answer(false); await advance(); }
  await until(`location.hash === '#/result'`);
  await go('#/progress');
  eq(await ev(`document.querySelectorAll('.focus-item').length`), 3, 'fokus berikutnya');
  await go('#/'); ok(await ev(`!!document.querySelector('.focus-home')`), 'kotak titik terlemah di Beranda');
  const src = readFileSync(join(ROOT, 'js/app.js'), 'utf8');
  const skills = [...src.slice(src.indexOf('const SKILLS = {'), src.indexOf('function skillOf')).matchAll(/^ {4}'?([\w-]+)'?: \{ sec:/gm)].map((m) => m[1]);
  ok(skills.length > 15, 'daftar tipe tidak terbaca');
  for (const k of skills) {
    await go('#/progress');
    await ev(`(() => { const b = document.createElement('button'); b.dataset.act = 'skill-practice:${k}'; document.getElementById('app').append(b); b.click(); })()`);
    await until(`location.hash === '#/quiz' && document.querySelector('.opt')`, `latihan tipe ${k}`);
  }
});

await test('tes lengkap: semua benar = skor maksimum', async () => {
  await go('#/fulltest'); await click('[data-act="start-full"]'); await until(`document.querySelector('[data-act="ft-next"]')`);
  await click('[data-act="ft-next"]'); await until(`document.querySelector('.exam-msg')`);
  ok(await ev(`!document.querySelector('.palette') && !document.querySelector('[data-act="prev"]')`), 'Listening ujian tidak boleh bisa kembali');
  for (let i = 1, n = await total(); i <= n; i++) {
    await until(`document.querySelector('.quiz-meta .pill')?.innerText.startsWith('Soal ${i}/') && document.querySelector('.opt:not([disabled])')`, `Listening soal ${i} bisa dijawab`);
    ok(await ev(`!document.querySelector('.qcard .qprompt')`), 'teks pertanyaan tidak boleh tampil di ujian Listening');
    await answer(); await click('[data-act="next"]');
  }
  for (const s of ['structure', 'reading']) {
    await until(`document.querySelector('[data-act="ft-next"]')`, `sebelum ${s}`); await click('[data-act="ft-next"]');
    await until(`document.querySelector('.palette')`);
    for (let i = await total(); i > 0; i--) { await answer(); if (i > 1) await advance(); }
    await click('.palette [data-act="submit"]');
  }
  await until(`document.querySelector('.result-head h2')`);
  const h = (await stored('history')).find((e) => e.section === 'full');
  eq(h.correct, h.total, 'jumlah benar'); eq(h.score, 677, 'skor total');
});

/* ── Target & rencana harian ── */
// Tanggal 'YYYY-MM-DD' sekian hari dari "hari ini" di halaman
const day = (n) => ev(`(() => { const d = new Date(); d.setDate(d.getDate() + ${n}); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, '0')).join('-'); })()`);
const put = (k, v) => ev(`localStorage.setItem('toefl:${k}', ${JSON.stringify(JSON.stringify(v))})`);
const setGoal = async (target, date, mins) => {
  await go('#/goal');
  await ev(`document.getElementById('gTarget').value = '${target}'; document.getElementById('gDate').value = '${date}'; document.querySelector('[name=gMins][value="${mins}"]').checked = true; 0`);
  await click('.goal-form [type=submit]');
};
const measured = async (ago = 0) => { const now = await ev('Date.now()'); return ['listening', 'structure', 'reading'].map((section) => ({ section, mode: 'sim', title: 'x', correct: 15, total: 30, secs: 1, date: now - ago * 864e5 })); };
const tasks = async () => (await stored('plan')).tasks;

await test('target: form menolak isian salah, lalu rencana bisa diselesaikan', async () => {
  await click('.hero a[href="#/goal"]'); await until(`document.querySelector('.goal-form')`);
  await setGoal(200, '', 30); ok((await text('#gErr')).includes('310'), 'target 200 harus ditolak');
  await setGoal(500, await day(-1), 30); ok((await text('#gErr')).includes('lewat'), 'tanggal lewat harus ditolak');
  eq(await stored('goal'), null, 'isian salah tidak boleh tersimpan');
  await put('history', await measured());
  await setGoal(500, await day(40), 30); await until(`document.querySelector('.plan')`);
  ok((await text('.plan .eyebrow')).toLowerCase().includes('40 hari lagi'), 'sisa hari');
  const first = await tasks();
  ok(first.length >= 3 && !first.some((t) => t.k === 'sim' || t.k === 'full'), 'baru diukur, jadi tidak ada simulasi');
  // Ditinggal di tengah: kemajuan tersimpan dan sisanya saja yang dikerjakan
  const i = first.findIndex((t) => t.k !== 'vocab');
  await click(`[data-act="task:${i}"]`); await until(`document.querySelector('.opt')`);
  await answer(); await advance(); await click('[data-act="skip"]'); await click('[data-act="exit"]'); if (await ev(`location.hash === '#/quiz'`)) await click('[data-act="exit"]');
  await until(`document.querySelector('.plan')`); await reload();
  eq((await tasks()).map((t) => t.done), first.map((_, k) => (k === i ? 2 : 0)), 'kemajuan setelah keluar');
  await click(`[data-act="task:${i}"]`); await until(`document.querySelector('.opt')`); eq(await total(), first[i].n - 2, 'soal sisa'); await go('#/');
  for (let k = 0; k < first.length; k++) {
    await go('#/'); await click('.tasks li:not(.done) button'); await until(`location.hash !== '#/'`); await sleep(60);
    if (await ev(`location.hash === '#/vocab'`)) { for (let c = first[0].n; c > 0; c--) await click('[data-act="vknown"]'); ok(await ev(`!!document.querySelector('.plan-bar .btn')`), 'ajakan lanjut di Kosakata'); continue; }
    for (let q = await total(); q > 0; q--) { await answer(); await advance(); }
    await until(`location.hash === '#/result'`); ok(/Lanjut:|selesai/.test(await text('.card .btn')), 'ajakan lanjut di halaman hasil');
  }
  await go('#/'); ok((await text('.plan h1')).includes('selesai'), 'rencana harus selesai');
  eq((await tasks()).map((t) => t.k + t.arg), first.map((t) => t.k + t.arg), 'daftar tugas tidak boleh berubah di tengah hari');
  await go('#/goal'); await click('[data-act="goal-remove"]'); await until(`document.querySelector('.hero a[href="#/goal"]')`); ok(await ev(`!document.querySelector('.plan')`), 'target terhapus');
});

await test('rencana 3 minggu: sesuai jatah waktu, semua bagian kebagian, ringan sebelum tes', async () => {
  for (const mins of [15, 30, 60]) {
    await reset(); await setGoal(550, await day(21), mins); await until(`document.querySelector('.plan')`);
    const seen = new Set(); let sims = 0;
    for (let d = 0; d <= 21; d++) {
      await ev(`sessionStorage.setItem('shift', ${d})`); await reload();
      const list = await tasks(); eq((await stored('plan')).day, await day(0), 'tanggal rencana');
      const t = await ev(`[...document.querySelectorAll('.task-text')].reduce((n, e) => n + +e.innerText.match(/±(\\d+) menit/)[1], 0)`);
      const sim = list.some((x) => x.k === 'sim' || x.k === 'full'); sims += sim;
      eq(new Set(list.map((x) => x.k + x.arg)).size, list.length, 'tugas kembar');
      if (d >= 20) { ok(!sim && t <= 20, `H-${21 - d} harus ringan`); continue; }
      ok(list.some((x) => x.k !== 'vocab'), `hari ${d} tanpa soal`);
      if (!sim) ok(t <= mins + 3 && t >= mins * 0.5, `jatah ${mins} menit, hari ${d} berisi ${t} menit`);
      // Kerjakan semuanya: separuh benar, langsung ditulis ke penyimpanan
      await ev(`(() => {
        const D = TOEFL_DATA, get = (k, v) => JSON.parse(localStorage.getItem('toefl:' + k)) || v, put = (k, v) => localStorage.setItem('toefl:' + k, JSON.stringify(v));
        const h = get('history', []), log = get('alog', []);
        const did = (section, qs, mode = 'practice') => { qs.forEach((q, i) => log.push([q.id, i % 2, 'x'])); h.push({ section, mode, title: 'x', correct: qs.length >> 1, total: qs.length, secs: 1, date: Date.now() }); };
        for (const t of get('plan').tasks) {
          if (t.k === 'passage') did('reading', D.reading.find((p) => p.id === t.arg).questions);
          if (t.k === 'audio') did('listening', t.arg === 'A' ? D.listeningA.slice(0, 10) : D.listening.find((a) => a.id === t.arg).questions);
          if (t.k === 'structure') did('structure', D.structure.slice(${d} % 40, ${d} % 40 + 10));
          if (t.k === 'sim' || t.k === 'full') for (const s of t.arg ? [t.arg] : ['listening', 'structure', 'reading']) did(s, s === 'structure' ? D.written : s === 'reading' ? D.reading.slice(0, 5).flatMap((p) => p.questions) : D.listening.flatMap((a) => a.questions), 'sim');
        }
        put('history', h); put('alog', log);
      })()`);
      list.forEach((x) => seen.add(x.k));
      if (process.env.SHOW_PLAN) console.log(mins, d, t, list.map((x) => `${x.k}:${x.arg || ''}×${x.n}`).join('  '));
    }
    for (const k of ['passage', 'audio', 'structure', 'skill']) ok(seen.has(k), `${mins} menit: tidak pernah ada tugas ${k}`);
    ok(sims >= 3 && sims <= 10, `${mins} menit: ${sims} hari simulasi`);
  }
});

await test('simulasi di rencana tercentang dan mengisi estimasi terhadap target', async () => {
  await put('history', (await measured()).filter((e) => e.section !== 'structure')); await setGoal(600, '', 30); await until(`document.querySelector('.plan')`);
  const i = (await tasks()).findIndex((t) => t.k === 'sim' && t.arg === 'structure'); ok(i >= 0, 'Structure belum diukur, harus ada simulasinya');
  ok((await text('.gap')).includes('belum ada'), 'estimasi belum boleh ada');
  await click(`[data-act="task:${i}"]`); await until(`document.querySelector('.palette')`);
  for (let q = await total(); q > 0; q--) { await answer(); if (q > 1) await advance(); }
  await click('.palette [data-act="submit"]'); await until(`location.hash === '#/result'`); await go('#/');
  ok(await ev(`document.querySelectorAll('.tasks li')[${i}].classList.contains('done')`), 'simulasi tercentang');
  const now = +(await text('.gap .num')).match(/\d+/)[0]; ok((await text('.gap')).includes(`Kurang ${600 - now} poin`), 'selisih ke target');
  await go('#/progress'); ok((await text('#app')).includes(`Kurang ${600 - now} poin`), 'angka di Progres harus sama');
});

/* ── HP ── */
const phone = (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
const desktop = () => send('Emulation.clearDeviceMetricsOverride');

await test('HP: tidak ada halaman yang melebar, menu aktif selalu terlihat', async () => {
  for (const w of [320, 360, 412]) {
    await phone(w, 640);
    for (const r of ['goal', '']) { await go('#/' + r); if (r) await setGoal(500, '', 60); await sleep(80); await go('#/' + r); ok(await ev(`document.documentElement.scrollWidth <= ${w}`), `target/rencana #/${r} melebar di layar ${w}px`); }
    for (const r of ['', 'structure', 'reading', 'listening', 'vocab', 'writing', 'fulltest', 'progress']) {
      await go('#/' + r);
      ok(await ev(`document.documentElement.scrollWidth <= ${w}`), `#/${r} melebar di layar ${w}px`);
      ok(await ev(`(() => { const a = document.querySelector('.nav .active').getBoundingClientRect(), n = document.querySelector('.nav').getBoundingClientRect(); return a.left >= n.left - 1 && a.right <= n.right + 1; })()`), `menu #/${r} tidak terlihat di layar ${w}px`);
    }
  }
});

await test('HP: semua pilihan terlihat selama hitungan mundur Listening', async () => {
  await phone(360, 640);
  await go('#/listening'); await click('[data-act="sim-listening"]'); await until(`document.querySelector('.exam-msg')`);
  for (let i = 1, n = await total(); i <= n; i++) {
    await until(`document.querySelector('.quiz-meta .pill')?.innerText.startsWith('Soal ${i}/') && document.querySelector('#cd')`, `soal ${i}`);
    const bottom = await ev(`Math.round([...document.querySelectorAll('.opt')].at(-1).getBoundingClientRect().bottom)`);
    ok(bottom <= 640, `soal ${i}: pilihan terakhir di ${bottom}px, layar hanya 640px`);
    await click('[data-act="next"]');
  }
});

await test('suara dipilih dengan benar di Windows, iPhone, dan Android', async () => {
  const v = (lang, ...names) => names.map((name) => ({ name, lang }));
  const cases = {
    Windows: [v('en-US', 'Microsoft David', 'Microsoft Mark', 'Microsoft Zira'), ['Microsoft Zira', 'Microsoft David', 'Microsoft Mark'], [1, 1, 1]],
    iPhone: [[...v('en-US', 'Albert', 'Bad News', 'Fred', 'Samantha', 'Zarvox'), ...v('en-AU', 'Karen'), ...v('en-GB', 'Daniel'), ...v('id-ID', 'Damayanti')], ['Samantha', 'Daniel', 'Daniel'], [1, 1, 1]],
    'Android satu suara': [[...v('en_US', 'English United States'), ...v('id_ID', 'Indonesian Indonesia')], Array(3).fill('English United States'), [1.25, 0.75, 1]],
    'Android beberapa aksen': [[...v('en_AU', 'English Australia'), ...v('en_US', 'English United States'), ...v('en_GB', 'English United Kingdom')], ['English United States', 'English Australia', 'English United Kingdom'], [1.25, 0.75, 1]]
  };
  await go('#/listening');
  for (const [name, [voices, want, pitch]] of Object.entries(cases)) {
    await ev(`window.__voices = ${JSON.stringify(voices)}; speechSynthesis.onvoiceschanged(); window.__said = []; 0`);
    await click('[data-act="voice-test"]'); await until(`document.getElementById('voiceBtn').innerText.includes('Tes suara')`);
    const first = await ev(`["I'm the woman", "I'm the man", 'I am the narrator'].map((t) => __said.find((s) => s.text.includes(t)))`);
    eq(first.map((s) => s.voice), want, name); eq(first.map((s) => s.pitch), pitch, name + ' (pitch)');
  }
  await ev(`window.__voices = [{ name: 'Indonesian Indonesia', lang: 'id_ID' }]; speechSynthesis.onvoiceschanged(); 0`);
  ok((await text('#voiceMsg')).includes('belum punya suara bahasa Inggris'), 'peringatan tanpa suara Inggris');
});

await test('suara gagal: ujian berhenti menunggu, lalu bisa dilanjutkan', async () => {
  for (const mode of ['error', 'silent']) {
    await go('#/listening'); await ev(`window.__tts = '${mode}'; 0`);
    await click('[data-act="sim-listening"]');
    await until(`document.querySelector('[data-act="exam-resume"]')`, `ujian berhenti (${mode})`, 9000);
    await sleep(300); ok((await text('.quiz-meta .pill')).startsWith('Soal 1/'), 'soal tidak boleh lewat');
    await ev(`window.__tts = 'ok'; 0`); await click('[data-act="exam-resume"]');
    await until(`document.querySelector('#cd')`, 'ujian lanjut');
  }
});

await desktop();
await test('kosakata: ulasan harian dan jadwal kotak', async () => {
  await go('#/vocab');
  for (let i = 0; i < 10; i++) await click(i ? '[data-act="vknown"]' : '[data-act="vunknown"]');
  ok((await text('.card.empty h3')).includes('selesai'), 'dek harian harus habis setelah 10 kata baru');
  const boxes = Object.values(await stored('srs')).map((c) => c.box);
  eq([boxes.length, boxes.filter((b) => b === 1).length, boxes.filter((b) => b === 0).length], [10, 9, 1], 'isi kotak');
});

await test('unduh lalu impor mengembalikan data yang sama', async () => {
  await setGoal(500, '', 30);
  await go('#/vocab'); await click('[data-act="vknown"]');
  await go('#/structure'); await click('[data-act="start-structure:error"]'); await until(`document.querySelector('.opt')`);
  for (let i = await total(); i > 0; i--) { await answer(i % 2 === 0); await advance(); }
  await until(`location.hash === '#/result'`); await go('#/progress');
  await ev(`URL.createObjectURL = (b) => { window.__blob = b; return 'blob:x'; }; HTMLAnchorElement.prototype.click = () => {}; 0`);
  await click('[data-act="export"]');
  const file = await ev('__blob.text()');
  const dump = () => ev(`Object.keys(localStorage).filter((k) => k !== 'toefl:theme').sort().map((k) => [k, localStorage.getItem(k)])`);
  const before = await dump();
  const pick = async (body) => { await ev(`(() => { const i = document.querySelector('[data-change="import"]'); const d = new DataTransfer(); d.items.add(new File([${JSON.stringify(body)}], 'x.json')); i.files = d.files; i.dispatchEvent(new Event('change', { bubbles: true })); })()`); await until(`document.getElementById('importBox')`); };
  await ev('localStorage.clear()');
  await pick('{rusak'); ok((await text('#importBox')).includes('gagal'), 'file rusak harus ditolak');
  await pick(file); await until(`document.querySelector('[data-act="import-confirm"]')`); await click('[data-act="import-confirm"]');
  eq(await dump(), before, 'data setelah impor');
});

await test('bisa dipasang dan dibuka offline', async () => {
  await ev('navigator.serviceWorker.ready.then(() => 1)');
  await until('navigator.serviceWorker.controller', 'service worker aktif');
  eq((await send('Page.getAppManifest')).errors, [], 'error manifest');
  // Server benar-benar dimatikan, supaya service worker juga tidak bisa mengambil dari jaringan
  server.closeAllConnections(); await new Promise((r) => server.close(r));
  await send('Page.navigate', { url: BASE + '?offline#/reading' });
  await until(`document.querySelector('h1')?.innerText.includes('Reading')`, 'halaman Reading saat offline');
});

console.log(`\n${passed} lolos, ${failed} gagal`);
ws.close(); chrome.kill(); server.close();
await sleep(500);
try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* profil sementara, dibersihkan OS */ }
process.exit(failed ? 1 : 0);
