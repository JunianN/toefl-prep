(() => {
  'use strict';

  const D = window.TOEFL_DATA;
  const app = document.getElementById('app');
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const SECTION_LABEL = {
    structure: 'Structure', reading: 'Reading', listening: 'Listening',
    vocab: 'Kosakata', writing: 'Writing', review: 'Ulang Kesalahan', full: 'Tes Lengkap'
  };
  const FT_ORDER = ['listening', 'structure', 'reading']; // urutan section di TOEFL ITP
  const SIM_PASSAGES = 5; // jumlah passage per simulasi Reading (ITP asli: 5)

  /* ───────── Utilities ───────── */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('toefl:' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('toefl:' + k, JSON.stringify(v)); } catch { /* storage penuh/diblokir */ } }
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pad = (n) => String(n).padStart(2, '0');
  const fmtTime = (s) => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${pad(s % 60)}`; };
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fmtDate = (ts) => new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const pct = (c, t) => (t ? Math.round((c / t) * 100) : 0);
  const wordCount = (t) => (t.trim().match(/\S+/g) || []).length;

  /* ───────── Estimasi skor ITP ─────────
     Raw score dikonversi lewat tabel yang meniru pola tabel konversi latihan ITP yang umum dipakai
     (kurvanya tidak linear: naik cepat di tengah, melandai di ujung). BUKAN tabel resmi ETS.
     Indeks = jumlah benar pada skala ujian asli (Listening 0–50, Structure 0–40, Reading 0–50). */
  const CONV = {
    listening: { max: 50, table: [24, 25, 26, 27, 28, 29, 30, 31, 32, 32, 33, 35, 37, 38, 39, 41, 41, 42, 43, 44, 45, 45, 46, 47, 47, 48, 48, 49, 49, 50, 51, 51, 52, 52, 53, 54, 54, 55, 56, 57, 57, 58, 59, 60, 61, 62, 63, 65, 66, 67, 68] },
    structure: { max: 40, table: [20, 20, 21, 22, 23, 25, 26, 27, 29, 31, 33, 35, 36, 37, 38, 40, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 60, 61, 63, 65, 67, 68] },
    reading: { max: 50, table: [21, 22, 23, 23, 24, 25, 26, 27, 28, 28, 29, 30, 31, 32, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 43, 44, 45, 46, 46, 47, 48, 48, 49, 50, 51, 52, 52, 53, 54, 54, 55, 56, 57, 58, 59, 60, 61, 63, 65, 66, 67] }
  };
  // Skor bagian ITP Level 1 minimal 31 (total minimal 310)
  const scaledFromP = (section, p) => { const c = CONV[section]; return Math.max(31, c.table[Math.round(Math.min(1, Math.max(0, p)) * c.max)]); };
  // Hasil: { score, lo, hi }. Rentang = ±1 standard error dari proporsi benar; makin sedikit soal, makin lebar.
  function estimate(section, correct, total) {
    if (!CONV[section] || !total) return null;
    const p = correct / total;
    const se = Math.sqrt(Math.max(p * (1 - p), 0.04) / total);
    return { score: scaledFromP(section, p), lo: scaledFromP(section, p - se), hi: scaledFromP(section, p + se) };
  }
  const totalEstimate = (parts) => {
    const sum = (k) => Math.round(((parts.listening[k] + parts.structure[k] + parts.reading[k]) * 10) / 3);
    return { score: sum('score'), lo: sum('lo'), hi: sum('hi') };
  };
  // Batas skor total ITP Level 1 untuk level CEFR (ETS)
  const cefr = (t) => (t >= 627 ? 'C1' : t >= 543 ? 'B2' : t >= 460 ? 'B1' : t >= 337 ? 'A2' : 'di bawah A2');
  const fmtEst = (e) => (e.lo === e.hi ? `${e.score}` : `${e.score} <span class="muted small">(${e.lo}–${e.hi})</span>`);

  /* ───────── Question pool ───────── */
  const POOL = {};
  D.structure.forEach((q) => { POOL[q.id] = { ...q, section: 'structure', kind: 'completion' }; });
  D.written.forEach((q) => {
    POOL[q.id] = { ...q, section: 'structure', kind: 'error', noShuffle: true, options: q.parts.filter(Array.isArray).map((p) => p[1]) };
  });
  D.reading.forEach((p) => p.questions.forEach((q) => { POOL[q.id] = { ...q, section: 'reading', kind: 'reading', ctx: { type: 'passage', id: p.id } }; }));
  // Listening dibagi seperti ITP: Part A (dialog pendek), B (percakapan), C (kuliah)
  const PART_NAME = { A: 'Short Dialogues', B: 'Longer Conversations', C: 'Talks' };
  const AUDIO = {};
  D.listening.forEach((a) => { AUDIO[a.id] = { ...a, part: a.part || (/^Conversation/i.test(a.type) ? 'B' : 'C') }; });
  (D.listeningA || []).forEach((a, k) => {
    AUDIO[a.id] = { id: a.id, part: 'A', title: `Short Dialogue ${k + 1}`, type: 'Part A · Short Dialogue', intro: 'Dengarkan dialog pendek, lalu jawab pertanyaannya.', script: a.script };
    POOL[a.id] = { id: a.id, q: a.q, options: a.options, answer: a.answer, explain: a.explain, section: 'listening', kind: 'listening', part: 'A', ctx: { type: 'audio', id: a.id } };
  });
  D.listening.forEach((a) => a.questions.forEach((q) => { POOL[q.id] = { ...q, section: 'listening', kind: 'listening', part: AUDIO[a.id].part, ctx: { type: 'audio', id: a.id } }; }));
  const findPassage = (id) => D.reading.find((p) => p.id === id);
  const findAudio = (id) => AUDIO[id];
  const audiosOfPart = (p) => D.listening.filter((a) => AUDIO[a.id].part === p);
  const spkName = (s) => (s === 'W' ? 'Woman' : s === 'N' ? 'Narrator' : 'Man');

  /* ───────── Tipe soal (untuk analisis kelemahan) ─────────
     Structure: label manual di data.js (field `skill`).
     Reading & Listening: dideteksi otomatis dari pola pertanyaan (bisa ditimpa dengan field `skill`). */
  const SKILLS = {
    'conj-prep': { sec: 'structure', label: 'Konjungsi vs preposisi', tip: 'Cek yang mengikuti: klausa (subjek + verb) butuh konjungsi (because, although); frasa benda butuh preposisi (because of, despite). Ingat juga for (durasi) vs since (titik waktu).' },
    inversion: { sec: 'structure', label: 'Inversi', tip: 'Setelah Not until, Rarely, Seldom, Never, Only after, Not only di awal kalimat, auxiliary pindah ke depan subjek: "Rarely has there been…". Conditional tanpa if juga inversi: "Had the team started…".' },
    agreement: { sec: 'structure', label: 'Subject–verb agreement', tip: 'Coret frasa di antara subjek dan verb (of…, which…, appositive di antara koma). Each/every/neither of = tunggal. Pada neither…nor, verb ikut subjek terdekat.' },
    parallel: { sec: 'structure', label: 'Parallel structure', tip: 'Item dalam daftar (A, B, and C) dan setelah and/or harus berbentuk sama: semua noun, semua gerund, atau semua to + V.' },
    comparison: { sec: 'structure', label: 'Perbandingan', tip: 'Ada than → comparative; membandingkan dengan semua → the + superlative. Kata pendek pakai -er/-est, jangan "more/most" ganda. Pola: The more…, the better…' },
    clause: { sec: 'structure', label: 'Klausa relatif & reduced clause', tip: 'Satu kalimat hanya boleh punya satu verb utama. Keterangan tambahan memakai who/which/that, atau reduced clause (founded in…, carved into…).' },
    'verb-form': { sec: 'structure', label: 'Bentuk kata kerja & tenses', tip: 'Cek pasif (penerima aksi + be + V3), perfect (has + V3), subjunctive (suggest/essential that + V dasar), conditional tipe 3 (would have + V3), dan pola advise/ability + to V.' },
    'word-form': { sec: 'structure', label: 'Bentuk kata, artikel & pronoun', tip: 'Noun/adjective/adverb di posisi yang tepat (explained clearly), uncountable tanpa -s (information, furniture), a vs an menurut bunyi, dan subject vs object pronoun (He, bukan Him).' },
    'idiom-pair': { sec: 'structure', label: 'Pasangan kata tetap', tip: 'Hafalkan pasangan: neither…nor, either…or, not only…but also, so…that, scarcely/hardly…when, no sooner…than, by means of.' },
    sentence: { sec: 'structure', label: 'Struktur kalimat dasar', tip: 'Pastikan ada subjek dan verb. Pola It is…that / find it + adj + to V. Hindari double negative (hardly + not).' },

    'r-main': { sec: 'reading', label: 'Ide pokok', tip: 'Jawaban harus mencakup seluruh passage, bukan satu paragraf. Hindari opsi yang terlalu sempit (detail) atau terlalu luas.' },
    'r-detail': { sec: 'reading', label: 'Detail fakta', tip: 'Cari kata kunci soal di paragraf yang dirujuk, lalu cocokkan dengan parafrase di opsi. Jawaban benar jarang memakai kata yang persis sama dengan teks.' },
    'r-vocab': { sec: 'reading', label: 'Kosakata dalam konteks', tip: 'Ganti kata di kalimat dengan tiap opsi; pilih yang maknanya tetap masuk akal. Perhatikan kata kontras di sekitarnya (but, however, unlike).' },
    'r-negative': { sec: 'reading', label: 'Soal NOT / EXCEPT', tip: 'Cari tiga opsi yang memang disebut di teks dan coret. Sisanya jawabannya. Jangan pilih berdasarkan logika umum.' },
    'r-inference': { sec: 'reading', label: 'Inferensi', tip: 'Jawabannya tidak tertulis langsung tapi harus didukung teks. Hindari opsi ekstrem (always, never, all) dan opsi yang terlalu jauh dari teks.' },
    'r-purpose': { sec: 'reading', label: 'Tujuan penulis', tip: 'Tanyakan: contoh atau perbandingan ini dipakai untuk mendukung klaim apa? Baca kalimat sebelum dan sesudahnya.' },

    'l-implied': { sec: 'listening', label: 'Makna tersirat & idiom', tip: 'Fokus ke pembicara kedua. Jawaban benar adalah parafrase maknanya, bukan kata yang terdengar mirip. Hafalkan idiom umum (tell me about it, you can say that again, give me a hand).' },
    'l-predict': { sec: 'listening', label: 'Memprediksi tindakan', tip: 'Dengarkan rencana atau keputusan di akhir: "I\'ll…", "That works", "Let\'s…". Hindari opsi yang sudah ditolak di percakapan.' },
    'l-main': { sec: 'listening', label: 'Topik & tujuan', tip: 'Topik atau tujuan biasanya disebut di 1–2 kalimat pertama: "I wanted to talk about…", "Today we\'ll look at…".' },
    'l-detail': { sec: 'listening', label: 'Detail', tip: 'Catat angka, nama, dan alasan. Waspadai pengecoh: sering ada dua angka atau dua pilihan disebut, hanya satu yang ditanyakan.' },
    'l-purpose': { sec: 'listening', label: 'Maksud pembicara', tip: 'Untuk "Why does the professor mention…", contoh itu biasanya menjelaskan konsep yang baru saja disebut. Dengarkan kalimat sebelumnya.' }
  };
  function skillOf(q) {
    if (q.skill) return q.skill;
    const t = q.q || '';
    if (q.section === 'reading') {
      if (/EXCEPT|\bNOT\b/.test(t)) return 'r-negative';
      if (/closest in meaning/i.test(t)) return 'r-vocab';
      if (/mainly about|main idea|main purpose|main topic/i.test(t)) return 'r-main';
      if (/inferred|infer|most likely/i.test(t)) return 'r-inference';
      if (/^Why does the author/i.test(t)) return 'r-purpose';
      return 'r-detail';
    }
    if (q.section === 'listening') {
      if (/probably do|will the speakers/i.test(t)) return 'l-predict';
      if (q.part === 'A') return 'l-implied';
      if (/mainly about|main topic|Why does the (student|woman|man) go|problem\?$/i.test(t)) return 'l-main';
      if (/Why does the professor (mention|say|describe)|what point/i.test(t)) return 'l-purpose';
      return 'l-detail';
    }
    return null;
  }
  Object.values(POOL).forEach((q) => { q.skill = skillOf(q); });

  function prepare(q) {
    if (q.noShuffle) return { ...q };
    const order = shuffle(q.options.map((_, i) => i));
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  }

  /* ───────── Persistent progress ───────── */
  function addHistory(entry) {
    const h = store.get('history', []);
    h.push(entry);
    store.set('history', h.slice(-300));
    const days = new Set(store.get('days', []));
    days.add(dayKey());
    store.set('days', [...days].slice(-400));
  }
  function streak() {
    const days = new Set(store.get('days', []));
    let n = 0; const d = new Date();
    if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1); // streak tetap hidup sampai akhir hari ini
    while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function markMistake(id, ok) {
    if (!POOL[id]) return;
    const m = new Set(store.get('mistakes', []));
    ok ? m.delete(id) : m.add(id);
    store.set('mistakes', [...m]);
  }
  const mistakes = () => store.get('mistakes', []).filter((id) => POOL[id]);

  // Log jawaban per soal: [id, benar(1)/salah(0), tanggal]. Statistik per tipe dihitung dari sini,
  // jadi tetap akurat walau aturan pelabelan tipe diubah.
  function logAnswers(pairs) {
    const log = store.get('alog', []);
    const d = dayKey();
    pairs.forEach(([id, ok]) => { if (POOL[id]) log.push([id, ok ? 1 : 0, d]); });
    store.set('alog', log.slice(-3000));
  }
  const MIN_ATTEMPTS = 3; // tipe dengan jawaban lebih sedikit belum dinilai
  const RECENT = 10; // kelemahan dinilai dari 10 jawaban terakhir, supaya kemajuan terlihat
  function skillStats() {
    const st = {};
    store.get('alog', []).forEach(([id, ok]) => {
      const q = POOL[id]; if (!q || !q.skill) return;
      const s = st[q.skill] || (st[q.skill] = { c: 0, t: 0, recent: [] });
      s.c += ok; s.t++; s.recent.push(ok);
    });
    Object.values(st).forEach((s) => {
      s.recent = s.recent.slice(-RECENT);
      s.recentAcc = Math.round((s.recent.reduce((a, b) => a + b, 0) / s.recent.length) * 100);
      s.acc = Math.round((s.c / s.t) * 100);
    });
    return st;
  }
  // Tipe terlemah (akurasi terbaru < 80%) dengan data yang cukup
  const weakest = (n = 3, st = skillStats()) => Object.entries(st)
    .filter(([k, s]) => SKILLS[k] && s.t >= MIN_ATTEMPTS && s.recentAcc < 80)
    .sort((a, b) => a[1].recentAcc - b[1].recentAcc || b[1].t - a[1].t)
    .slice(0, n);
  const knownWords = () => new Set(store.get('known', []));

  // Pengulangan berjadwal (sistem kotak Leitner). Tiap kata: { box 0–5, due 'YYYY-MM-DD', first }.
  // "Sudah hafal" menaikkan kotak dan memperpanjang jeda; "Belum hafal" kembali ke kotak 0, muncul lagi besok.
  const SRS_DAYS = [1, 1, 3, 7, 14, 30]; // jeda (hari) setelah naik ke kotak ini
  const NEW_PER_DAY = 10;
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); };
  function srsAll() {
    const s = store.get('srs', null);
    if (s) return s;
    // Pertama kali: kata yang dulu ditandai hafal masuk kotak 2 dan diulas mulai hari ini
    const init = {};
    knownWords().forEach((w) => { init[w] = { box: 2, due: dayKey(), first: 'lama' }; });
    store.set('srs', init);
    return init;
  }
  function srsRate(w, ok) {
    const all = srsAll(); const t = dayKey();
    const c = all[w] || { box: 0, first: t };
    c.box = ok ? Math.min(c.box + 1, 5) : 0;
    c.due = addDays(SRS_DAYS[c.box]);
    all[w] = c; store.set('srs', all);
  }
  // Dek hari ini: kartu jatuh tempo (yang paling telat dulu), lalu maksimal 10 kata baru per hari
  function srsQueue() {
    const all = srsAll(); const t = dayKey();
    const due = D.vocab.filter((v) => all[v.w] && all[v.w].due <= t)
      .sort((a, b) => all[a.w].due.localeCompare(all[b.w].due) || all[a.w].box - all[b.w].box);
    const newToday = Object.values(all).filter((c) => c.first === t).length;
    const fresh = D.vocab.filter((v) => !all[v.w]).slice(0, Math.max(0, NEW_PER_DAY - newToday));
    return [...due, ...fresh];
  }

  /* ───────── Text-to-speech (Listening) ───────── */
  const NOVELTY = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|eddy|flo|fred|good news|grandma|grandpa|hysterical|jester|junior|kathy|organ|pipe organ|princess|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox)\b/i;
  const FEMALE = /female|\b(zira|aria|jenny|michelle|samantha|susan|karen|moira|tessa|victoria|fiona|serena|ava|allison|libby|sonia|hazel|emma|nicky|catherine|martha|google us english)\b/i;
  const MALE = /male|\b(david|mark|guy|ryan|christopher|eric|daniel|alex|james|tom|andrew|brian|george|aaron|arthur|gordon|rishi|oliver)\b/i;
  const genderOf = (v) => (FEMALE.test(v.name) ? 'W' : MALE.test(v.name) ? 'M' : '');
  const START_MS = 6000; // suara harus mulai terdengar dalam waktu ini
  const TTS = {
    supported: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
    voices: [], token: 0, playing: false, currentId: null, line: -1,
    failed: false, // pemutaran terakhir tidak mengeluarkan suara
    noEnglish: false, // perangkat punya suara, tapi tidak ada yang berbahasa Inggris
    load() {
      if (!this.supported) return;
      const all = speechSynthesis.getVoices();
      const en = all.filter((v) => /^en([-_]|$)/i.test(v.lang));
      this.noEnglish = all.length > 0 && !en.length;
      // iPhone/Mac punya banyak suara "lucu" berbahasa Inggris yang tidak layak untuk latihan
      const serious = en.filter((v) => !NOVELTY.test(v.name));
      const isUS = (v) => /en[-_]US/i.test(v.lang);
      this.voices = (serious.length ? serious : en).sort((a, b) => isUS(b) - isUS(a));
      const pick = (g, ...used) => this.voices.find((v) => !used.includes(v) && genderOf(v) === g);
      this.voiceW = pick('W') || pick('') || this.voices[0] || null;
      this.voiceM = pick('M', this.voiceW) || pick('', this.voiceW) || this.voiceW;
      // Narator (pembaca pertanyaan): suara ketiga bila ada, selain itu pakai suara pria
      this.voiceN = pick('M', this.voiceW, this.voiceM) || pick('', this.voiceW, this.voiceM) || this.voiceM;
    },
    // Banyak HP Android tidak menyebut pria/wanita di nama suaranya, atau hanya punya satu suara.
    // Kalau suaranya tidak pasti cocok dengan pembicaranya, bedakan lewat pitch.
    pitchFor(sp) {
      const v = sp === 'W' ? this.voiceW : sp === 'N' ? this.voiceN : this.voiceM;
      if (sp === 'N') return 1;
      return v && genderOf(v) === sp ? 1 : sp === 'W' ? 1.25 : 0.75;
    },
    split(text) { return text.match(/[^.!?]+[.!?]+["”']?|[^.!?]+$/g)?.map((s) => s.trim()).filter(Boolean) || [text]; },
    play(id, script, rate, onUpdate, onDone, onFail) {
      if (!this.supported) return;
      this.stop();
      if (!this.voices.length) this.load();
      const queue = [];
      script.forEach((line, li) => this.split(line.t).forEach((s) => queue.push({ s, sp: line.s, li })));
      const token = ++this.token;
      this.playing = true; this.currentId = id; this.failed = false;
      let i = 0, heard = false, misses = 0;
      const fail = () => { this.stop(); this.failed = true; onUpdate && onUpdate(); onFail && onFail(); };
      const next = () => {
        if (token !== this.token) return;
        if (i >= queue.length) { this.playing = false; this.line = -1; this.currentId = null; onUpdate && onUpdate(); onDone && onDone(); return; }
        const { s, sp, li } = queue[i++];
        const u = new SpeechSynthesisUtterance(s);
        this.current = u; // tanpa referensi ini, sebagian browser membuang objeknya dan onend tidak pernah datang
        const v = sp === 'W' ? this.voiceW : sp === 'N' ? this.voiceN : this.voiceM;
        if (v) { u.voice = v; u.lang = v.lang.replace('_', '-'); } else u.lang = 'en-US';
        u.rate = rate; u.pitch = this.pitchFor(sp);
        let over = false, started = false;
        const end = (ok) => {
          if (over) return;
          over = true; clearTimeout(this.watch);
          if (token !== this.token) return;
          if (ok) { heard = true; misses = 0; return next(); }
          // Belum ada suara sama sekali, atau dua kalimat berturut-turut gagal: berhenti, jangan lanjut dalam diam
          if (!heard || ++misses >= 2) return fail();
          next();
        };
        // Sebagian HP tidak mengirim onend/onerror. Batas waktunya longgar, dan tidak dihitung saat layar tertutup.
        const guard = (ms, check) => { clearTimeout(this.watch); this.watch = setTimeout(() => {
          if (over || token !== this.token) return;
          if (document.hidden) return guard(ms, check);
          check();
        }, ms); };
        const maxMs = 5000 + (s.split(' ').length * 900) / rate;
        u.onstart = () => { started = true; if (!over) guard(maxMs, () => { over = true; speechSynthesis.cancel(); heard = true; next(); }); };
        u.onend = () => end(true);
        u.onerror = () => end(started && !document.hidden);
        guard(START_MS, () => end(false));
        this.line = li; onUpdate && onUpdate();
        speechSynthesis.speak(u);
      };
      next();
    },
    stop() {
      this.token++; clearTimeout(this.watch);
      const wasPlaying = this.playing;
      this.playing = false; this.currentId = null; this.line = -1;
      if (this.supported && (wasPlaying || speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
    },
    say(text) {
      if (!this.supported) return;
      this.stop(); if (!this.voices.length) this.load();
      const u = new SpeechSynthesisUtterance(text);
      if (this.voiceW) { u.voice = this.voiceW; u.lang = this.voiceW.lang.replace('_', '-'); } else u.lang = 'en-US';
      this.current = u; u.rate = 0.9; speechSynthesis.speak(u);
    }
  };
  if (TTS.supported) {
    TTS.load(); speechSynthesis.onvoiceschanged = () => { TTS.load(); updateVoiceTest(); };
    // iPhone/iPad hanya mengizinkan suara yang dimulai langsung dari ketukan. Ketukan pertama membuka izinnya,
    // supaya audio otomatis di mode ujian ikut jalan.
    if (/iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1)) {
      document.addEventListener('click', () => { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); }, { once: true, capture: true });
    }
  }

  // Tes suara: satu kalimat per pembicara, supaya masalah ketahuan sebelum simulasi dimulai
  const VOICE_TEST = [{ s: 'W', t: "Hi, I'm the woman in the conversations." }, { s: 'M', t: "And I'm the man. Can you hear the difference?" }, { s: 'N', t: 'I am the narrator. I will read the questions.' }];
  const NO_SOUND = 'Suara tidak keluar. Cek volume media dan mode senyap, lalu coba lagi. Kalau tetap diam, buka situs ini langsung di Chrome (Android) atau Safari (iPhone), bukan dari dalam aplikasi lain.';
  const rateSelect = () => `<label class="small muted">Kecepatan
        <select id="rateSel" data-change="rate">
          ${[[0.8, 'Lambat'], [0.95, 'Normal'], [1.1, 'Cepat']].map(([v, l]) => `<option value="${v}" ${store.get('rate', 0.95) === v ? 'selected' : ''}>${l}</option>`).join('')}
        </select></label>`;
  function voiceTestHtml() {
    if (!TTS.supported) return '';
    return `<div class="card voice-test" style="margin-bottom:16px">
      <div class="row"><button class="btn soft" id="voiceBtn" data-act="voice-test">🔊 Tes suara</button>
        <span class="pill" data-sp="0">Wanita</span><span class="pill" data-sp="1">Pria</span><span class="pill" data-sp="2">Narator</span>
        <span class="spacer"></span>${rateSelect()}</div>
      <p class="small muted" id="voiceMsg" style="margin:10px 0 0" role="status"></p></div>`;
  }
  function updateVoiceTest() {
    const msg = document.getElementById('voiceMsg');
    if (!msg) return;
    const on = TTS.playing && TTS.currentId === 'voice-test';
    document.getElementById('voiceBtn').textContent = on ? '■ Hentikan' : '🔊 Tes suara';
    document.querySelectorAll('.voice-test [data-sp]').forEach((p) => p.classList.toggle('accent', on && +p.dataset.sp === TTS.line));
    msg.classList.toggle('warn-text', TTS.noEnglish || TTS.failed);
    const names = [...new Set([TTS.voiceW, TTS.voiceM, TTS.voiceN].filter(Boolean).map((v) => v.name))];
    msg.textContent = TTS.failed ? NO_SOUND
      : TTS.noEnglish ? 'Perangkat ini belum punya suara bahasa Inggris. Di Android: Setelan → cari "text-to-speech" → Google → pasang data suara English (US), lalu buka ulang situs ini.'
      : names.length === 1 ? `Hanya ada satu suara bahasa Inggris di perangkat ini (${names[0]}), jadi pembicara dibedakan lewat tinggi nada.`
      : names.length ? `Suara yang dipakai: ${names.join(', ')}.` : 'Tekan untuk memastikan suaranya terdengar sebelum mulai.';
  }

  // Layar jangan mati selama audio atau simulasi; di HP, layar mati berarti suara berhenti
  let wake = null, wantWake = false;
  async function keepAwake(on) {
    wantWake = on;
    if (!('wakeLock' in navigator)) return;
    if (!on) { const w = wake; wake = null; w?.release().catch(() => {}); return; }
    if ((wake && !wake.released) || document.hidden) return;
    try { const w = await navigator.wakeLock.request('screen'); if (!wantWake || (wake && !wake.released)) w.release().catch(() => {}); else wake = w; } catch { /* misalnya mode hemat baterai */ }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && wantWake) keepAwake(true); });

  /* ───────── Quiz session ───────── */
  let S = null;
  let timerId = null;

  function startSession(cfg) {
    stopTimers();
    const items = cfg.items.map(prepare);
    S = {
      ...cfg, items,
      answers: items.map(() => null), revealed: items.map(() => false),
      idx: 0, start: Date.now(), plays: {},
      limit: cfg.mode === 'sim' && cfg.secPerQ ? Math.round(cfg.secPerQ * items.length) : null,
      // Mode ujian Listening: audio otomatis 1×, pertanyaan dibacakan, jeda menjawab, tanpa kembali
      exam: cfg.section === 'listening' && cfg.mode === 'sim', phase: [], heard: {}, cdLeft: 0,
      back: cfg.back || '#/' + cfg.section, cfg
    };
    go('#/quiz');
  }
  function stopTimers() { if (timerId) { clearInterval(timerId); timerId = null; } stopCd(); TTS.stop(); }
  function timeLeft() { return S.limit - (Date.now() - S.start) / 1000; }
  function tickTimer() {
    if (!S || S.done || !S.limit) return;
    const left = timeLeft();
    const el = document.getElementById('timer');
    if (el) { el.textContent = '⏱ ' + fmtTime(left); el.classList.toggle('warn', left < 60); }
    if (left <= 0) finish(true);
  }

  function finish(timeUp = false) {
    if (!S || S.done) return;
    if (timerId) { clearInterval(timerId); timerId = null; }
    stopCd(); TTS.stop();
    S.done = true; S.timeUp = timeUp; S.end = Date.now();
    S.correct = S.items.reduce((n, q, i) => n + (S.answers[i] === q.answer ? 1 : 0), 0);
    // Latihan: soal yang dilewati tidak dihitung. Simulasi: soal kosong tetap salah, seperti ujian asli.
    S.skipped = S.mode === 'sim' ? 0 : S.answers.filter((a) => a === null).length;
    const scored = S.items.length - S.skipped;
    if (S.mode === 'sim') {
      S.items.forEach((q, i) => markMistake(q.id, S.answers[i] === q.answer));
      logAnswers(S.items.map((q, i) => [q.id, S.answers[i] === q.answer])); // latihan sudah dicatat per jawaban
      tickTask('sim:' + S.section);
    }
    if (scored) addHistory({ section: S.section, mode: S.mode, title: S.title, correct: S.correct, total: scored, secs: Math.round((S.end - S.start) / 1000), date: S.end });
    if (S.fullTest && FT) {
      FT.sessions[S.section] = S;
      FT.stage++;
      if (FT.stage >= FT_ORDER.length) saveFullTest();
      return go('#/fulltest');
    }
    go('#/result');
  }

  /* ───────── Tes simulasi lengkap: Listening → Structure → Reading ───────── */
  let FT = null; // { stage, sessions: {section: S}, start, result }
  function startFullTestSection() {
    const sec = FT_ORDER[FT.stage];
    const cfg = buildSim(sec);
    startSession({ ...cfg, fullTest: true, back: '#/fulltest', title: `Tes Lengkap · Section ${FT.stage + 1}: ${SECTION_LABEL[sec]}` });
  }
  function fullTestParts() {
    const parts = {};
    FT_ORDER.forEach((s) => { const x = FT.sessions[s]; parts[s] = { correct: x.correct, total: x.items.length, ...estimate(s, x.correct, x.items.length) }; });
    return parts;
  }
  function saveFullTest() {
    const parts = fullTestParts();
    const tot = totalEstimate(parts);
    const correct = FT_ORDER.reduce((n, s) => n + parts[s].correct, 0);
    const total = FT_ORDER.reduce((n, s) => n + parts[s].total, 0);
    tickTask('full:');
    FT.result = { parts, ...tot, correct, total, secs: Math.round((Date.now() - FT.start) / 1000) };
    addHistory({
      section: 'full', mode: 'sim', title: 'Tes simulasi lengkap', correct, total, date: Date.now(), secs: FT.result.secs,
      score: tot.score, lo: tot.lo, hi: tot.hi,
      parts: Object.fromEntries(FT_ORDER.map((s) => [s, { score: parts[s].score, lo: parts[s].lo, hi: parts[s].hi, correct: parts[s].correct, total: parts[s].total }]))
    });
  }

  /* ───────── Listening exam flow (gaya ITP) ─────────
     Per soal: [audio, sekali per dialog/percakapan] → narator membacakan pertanyaan → jeda menjawab → soal berikutnya. */
  const ANSWER_SECS = 12; // ITP memberi sekitar 12 detik per soal
  let cdTimer = null;
  function stopCd() { if (cdTimer) { clearInterval(cdTimer); cdTimer = null; } }
  // Kalau suara gagal, ujian berhenti dan menunggu ketukan; jangan biarkan soal lewat dalam diam
  const examPlay = (i, id, script, then, at) => TTS.play(id, script, store.get('rate', 0.95), updatePlayer, then, () => {
    if (!isCurrent(i)) return;
    S.phase[i] = 'blocked'; S.blockedAt = at; render(true);
  });
  const isCurrent = (i) => S && !S.done && S.idx === i;

  function examEnter(i) {
    if (!S || !S.exam || !isCurrent(i) || S.phase[i]) return;
    if (!TTS.supported) { S.phase[i] = 'answer'; return; } // tanpa TTS: tampilkan teks soal biasa
    const a = findAudio(S.items[i].ctx.id);
    if (a.part === 'A' || !S.heard[a.id]) examTalk(i); else examAsk(i);
  }
  function examTalk(i) {
    const a = findAudio(S.items[i].ctx.id);
    S.phase[i] = 'talk'; S.heard[a.id] = true; render(true);
    examPlay(i, a.id, a.script, () => examAsk(i), 'talk');
  }
  function examAsk(i) {
    if (!isCurrent(i)) return;
    const q = S.items[i];
    S.phase[i] = 'question'; render(true);
    examPlay(i, q.ctx.id, [{ s: 'N', t: q.q }], () => examAnswer(i), 'question');
  }
  function examAnswer(i) {
    if (!isCurrent(i)) return;
    S.phase[i] = 'answer'; S.cdLeft = ANSWER_SECS; render(true);
    stopCd();
    cdTimer = setInterval(() => {
      if (!isCurrent(i)) return stopCd();
      S.cdLeft--;
      const n = document.getElementById('cd'); if (n) n.textContent = S.cdLeft;
      const bar = document.getElementById('cdbar'); if (bar) bar.style.width = (S.cdLeft / ANSWER_SECS) * 100 + '%';
      if (S.cdLeft <= 0) examNext();
    }, 1000);
  }
  function examNext() {
    stopCd(); TTS.stop();
    if (!S || S.done) return;
    if (S.idx >= S.items.length - 1) return finish();
    S.idx++; render(true);
  }
  const examCanAnswer = () => !S.exam || !TTS.supported || ['question', 'answer'].includes(S.phase[S.idx]);

  /* ───────── Router ───────── */
  const routes = { '': viewHome, structure: viewStructure, reading: viewReading, listening: viewListening, vocab: viewVocab, writing: viewWriting, progress: viewProgress, quiz: viewQuiz, result: viewResult, fulltest: viewFullTest, goal: viewGoal };
  const currentRoute = () => (location.hash.replace(/^#\/?/, '').split('/')[0] || '');
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

  function render(keepScroll = false) {
    const r = currentRoute();
    const view = routes[r] || viewHome;
    // simpan posisi scroll panel passage saat re-render di dalam kuis
    const ctxEl = document.querySelector('.ctx');
    const ctxKey = ctxEl && ctxEl.dataset.key, ctxScroll = ctxEl && ctxEl.scrollTop;
    const out = view();
    if (out == null) return; // view melakukan redirect
    app.innerHTML = out.html;
    const inSession = r === 'quiz' || r === 'result';
    document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('active', a.dataset.route === r || (inSession && S ? a.dataset.route === (S.fullTest ? 'fulltest' : S.section) : false)));
    // Menu bisa digeser di HP: pastikan menu yang aktif terlihat
    const nav = document.querySelector('.nav'), act = nav.querySelector('.active');
    if (act) nav.scrollLeft = act.offsetLeft - nav.offsetLeft - (nav.clientWidth - act.offsetWidth) / 2;
    keepAwake(r === 'quiz' && !!S && (S.mode === 'sim' || S.section === 'listening'));
    updateVoiceTest();
    const newCtx = document.querySelector('.ctx');
    if (keepScroll && newCtx && newCtx.dataset.key === ctxKey) newCtx.scrollTop = ctxScroll;
    out.after && out.after();
  }

  window.addEventListener('hashchange', () => {
    const r = currentRoute();
    if (r !== 'quiz' && S && !S.done) { stopTimers(); S = null; }
    // Hasil tes lengkap yang sudah selesai dilepas saat pindah ke halaman lain (tersimpan di riwayat)
    if (FT && FT.result && !['fulltest', 'result'].includes(r)) FT = null;
    if (FT) FT.confirmQuit = false;
    if (r !== 'quiz') TTS.stop();
    if (r !== 'writing') pauseWriteTimer();
    if (r !== 'progress') { importPending = null; importMsg = null; resetConfirm = false; }
    render();
    window.scrollTo(0, 0);
  });

  /* ───────── Estimasi skor saat ini ─────────
     Per section dipakai simulasi terbaru (termasuk yang ada di dalam tes lengkap). Section yang belum pernah
     disimulasikan memakai latihan terakhir, yang jauh lebih kasar. */
  function currentEstimate() {
    const all = store.get('history', []);
    const parts = {}, picks = [];
    FT_ORDER.forEach((s) => {
      const e = all.filter((x) => x.section === s && x.total);
      const pick = [...e].reverse().find((x) => x.mode === 'sim') || e[e.length - 1];
      if (pick) { picks.push(pick); parts[s] = { ...estimate(s, pick.correct, pick.total), sim: pick.mode === 'sim' }; }
    });
    const full = all.filter((e) => e.section === 'full').pop();
    const sims = picks.every((p) => p.mode === 'sim');
    const from = full && sims && picks.every((p) => p.date <= full.date) ? `tes lengkap ${fmtDate(full.date)}` : sims ? 'simulasi terakhir tiap section' : 'sesi terakhir tiap section';
    return { from, parts, sims, total: picks.length === 3 ? totalEstimate(parts) : null };
  }

  /* ───────── Target skor & rencana harian ─────────
     goal = { target, date: 'YYYY-MM-DD' | '', mins }
     plan = { day, tasks: [{ k: jenis, arg, n: jumlah, done }] }. Disusun sekali per hari, jadi daftarnya tidak
     berubah di tengah jalan. Judul, alasan, dan menit dihitung saat ditampilkan. */
  const MINS = [15, 30, 60];
  const TARGET_MIN = 310, TARGET_MAX = 677;
  const SIM_MINS = { listening: 15, structure: 16, reading: 30 };
  const isDay = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s));
  const dayNo = (key) => Math.round(Date.parse(key) / 864e5); // 'YYYY-MM-DD' dibaca sebagai UTC, jadi selisihnya selalu bulat
  const targetOk = (t) => Number.isInteger(t) && t >= TARGET_MIN && t <= TARGET_MAX;
  function getGoal() {
    const g = store.get('goal', null);
    return g && targetOk(g.target) && MINS.includes(g.mins) ? { target: g.target, mins: g.mins, date: isDay(g.date) ? g.date : '' } : null;
  }
  const daysLeft = (g) => (g.date ? dayNo(g.date) - dayNo(dayKey()) : null);
  // Jumlah benar minimal (skala ujian asli) supaya satu section mencapai skor rata-rata yang dibutuhkan
  const needRaw = (section, target) => CONV[section].table.findIndex((v) => v >= Math.min(target / 10, Math.max(...CONV[section].table)));
  const needHtml = (target) => `Untuk total <b>${target}</b>, rata-rata skor tiap bagian harus sekitar <b>${Math.round(target / 10)}</b>. Di ujian asli itu kira-kira
    ${FT_ORDER.map((s) => `${needRaw(s, target)} dari ${CONV[s].max} benar di ${SECTION_LABEL[s]}`).join(', ')}.`;

  const taskKey = (t) => t.k + ':' + (t.arg || '');
  const taskDone = (t) => t.done >= t.n || (t.k === 'mistakes' && !mistakes().length);
  function taskInfo(t) {
    const acc = t.k === 'skill' && skillStats()[t.arg];
    switch (t.k) {
      case 'vocab': return { title: `${t.n} kartu kosakata`, why: 'Ulasan terjadwal dan kata baru', mins: Math.ceil(t.n * 0.35) };
      case 'mistakes': return { title: `Ulang ${t.n} soal yang pernah salah`, why: 'Dari bank kesalahan, yang paling lama dulu', mins: Math.ceil(t.n * 1.2) };
      case 'structure': return { title: `${t.n} soal Structure campuran`, why: 'Yang belum pernah dikerjakan dulu', mins: Math.ceil(t.n * 0.75) };
      case 'skill': return SKILLS[t.arg] && { title: `${t.n} soal ${SKILLS[t.arg].label}`, why: `Titik lemah di ${SECTION_LABEL[SKILLS[t.arg].sec]}${acc ? `, ${acc.recentAcc}% benar` : ''}`,
        // Soal Reading dan Listening B/C biasanya datang dari teks atau audio yang berbeda-beda
        mins: Math.ceil(t.n * (SKILLS[t.arg].sec === 'structure' || t.arg === 'l-implied' ? 0.75 : 2)) };
      case 'passage': { const p = findPassage(t.arg); return p && { title: `Reading: ${p.title}`, why: `1 passage, ${t.n} soal`, mins: 2 + t.n }; }
      case 'audio': { const a = findAudio(t.arg); return t.arg === 'A' ? { title: 'Listening Part A', why: `${t.n} dialog pendek`, mins: Math.ceil(t.n * 0.6) }
        : a && { title: `Listening: ${a.title}`, why: `1 audio, ${t.n} soal`, mins: 2 + Math.ceil(t.n * 0.75) }; }
      case 'sim': return SIM_MINS[t.arg] && { title: `Simulasi ${SECTION_LABEL[t.arg]}`, why: 'Mengukur skormu, berwaktu seperti ujian', mins: SIM_MINS[t.arg] };
      case 'full': return { title: 'Tes simulasi lengkap', why: 'Mengukur skor totalmu, kerjakan tanpa gangguan', mins: 60 };
    }
    return null;
  }

  function buildPlan(g, kept = []) {
    const tasks = [...kept];
    const has = (t) => tasks.some((x) => taskKey(x) === taskKey(t));
    const used = () => tasks.reduce((n, t) => n + taskInfo(t).mins, 0);
    const push = (t) => { if (t && t.n > 0 && !has(t)) tasks.push({ done: 0, ...t }); };
    const fit = (t) => { if (t && used() < g.mins - 3 && used() + taskInfo(t).mins <= g.mins + 3) push(t); };
    const left = daysLeft(g), today = dayNo(dayKey());
    const hist = store.get('history', []);
    const secs = FT_ORDER.filter((s) => s !== 'listening' || TTS.supported);

    push({ k: 'vocab', n: Math.min(srsQueue().length, g.mins >= 60 ? 20 : 10) });
    const review = { k: 'mistakes', n: Math.min(mistakes().length, g.mins >= 60 ? 10 : 5) };
    if (left === 0) return tasks; // hari tes: cukup pemanasan
    if (left === 1) { push(review); return tasks; } // sehari sebelum tes: ringan saja

    // Ukur ulang berkala, yang paling lama tidak diukur dulu. Jatah 60 menit cukup untuk tes lengkap.
    const age = (s, sim) => { const e = [...hist].reverse().find((x) => x.section === s && (!sim || x.mode === 'sim')); return e ? today - dayNo(dayKey(new Date(e.date))) : Infinity; };
    const simAge = Object.fromEntries(secs.map((s) => [s, age(s, true)]));
    const stale = secs.filter((s) => simAge[s] >= (g.mins === 15 ? 14 : 7)).sort((a, b) => (simAge[a] === simAge[b] ? 0 : simAge[b] - simAge[a]));
    if (!tasks.some((t) => t.k === 'sim' || t.k === 'full')) {
      if (g.mins >= 60 && stale.length >= 2 && TTS.supported) push({ k: 'full', n: 1 });
      else if (stale.length) push({ k: 'sim', arg: stale[0], n: 1 });
    }

    // Latihan per section: bahan yang paling jarang dikerjakan; section yang paling lama ditinggalkan dulu
    const count = {};
    store.get('alog', []).forEach(([id]) => { count[id] = (count[id] || 0) + 1; });
    const avg = (ids) => ids.reduce((n, id) => n + (count[id] || 0), 0) / ids.length;
    const least = (list) => list.filter((c) => !has(c.t)).sort((a, b) => avg(a.ids) - avg(b.ids))[0]?.t;
    const material = {
      structure: () => ({ k: 'structure', n: g.mins >= 60 ? 20 : 10 }),
      reading: () => least(D.reading.map((p) => ({ t: { k: 'passage', arg: p.id, n: p.questions.length }, ids: p.questions.map((q) => q.id) }))),
      listening: () => least([{ t: { k: 'audio', arg: 'A', n: 10 }, ids: D.listeningA.map((a) => a.id) },
        ...D.listening.map((a) => ({ t: { k: 'audio', arg: a.id, n: a.questions.length }, ids: a.questions.map((q) => q.id) }))])
    };
    const score = currentEstimate().parts;
    const bySec = [...secs].sort((a, b) => { const x = age(a), y = age(b); return x === y ? (score[a]?.score || 0) - (score[b]?.score || 0) : y - x; });

    // Tiga tipe terlemah digilir per hari, supaya soalnya tidak itu-itu saja
    const weak = weakest(3).map(([k]) => k).filter((k) => secs.includes(SKILLS[k].sec));
    const skillTask = (i) => { const k = weak.length > i && weak[(today + i) % weak.length]; if (!k) return null;
      const pool = Object.values(POOL).filter((q) => q.skill === k).length;
      return { k: 'skill', arg: k, n: Math.min(pool, SKILLS[k].sec === 'structure' || k === 'l-implied' ? 10 : 5) }; };
    // Selang-seling: hari ini titik lemah dulu, besok bahan baru dulu. Penting untuk jatah 15 menit yang hanya muat satu.
    const steps = [() => fit(skillTask(0)), () => fit(material[bySec[0]]())];
    if (today % 2) steps.reverse();
    steps.push(() => review.n >= 3 && fit(review), () => fit(skillTask(1)));
    for (let i = 1; i < 9; i++) steps.push(() => fit(material[bySec[i % bySec.length]]()));
    steps.forEach((f) => f());
    return tasks;
  }
  function planToday(g = getGoal()) {
    if (!g) return null;
    const p = store.get('plan', null), day = dayKey();
    if (p && p.day === day && Array.isArray(p.tasks) && p.tasks.every((t) => t && t.n > 0 && t.done >= 0 && taskInfo(t))) return p;
    const np = { day, tasks: buildPlan(g) };
    store.set('plan', np);
    return np;
  }
  function tickTask(key, day = dayKey()) {
    const p = store.get('plan', null);
    if (!p || p.day !== day || !Array.isArray(p.tasks)) return;
    const t = p.tasks.find((x) => taskKey(x) === key);
    if (t && t.done < t.n) { t.done++; store.set('plan', p); }
  }
  const tickSession = () => { if (S.task) tickTask(S.task.key, S.task.day); };

  function startTask(i) {
    const p = planToday(); const t = p && p.tasks[i];
    if (!t) return render();
    const task = { key: taskKey(t), day: p.day };
    const from = taskDone(t) ? 0 : t.done; // tugas yang ditinggal di tengah dilanjutkan, bukan diulang
    const n = t.n - from;
    const run = (section, title, items) => startSession({ section, mode: 'practice', title, items, back: '#/', task });
    switch (t.k) {
      case 'vocab': V.tab = 'cards'; V.deck = 'due'; V.i = 0; V.flipped = false; return go('#/vocab');
      case 'full': return go('#/fulltest');
      case 'sim': return startSession({ ...buildSim(t.arg), back: '#/' });
      case 'mistakes': return startReview(n, task);
      case 'skill': return startSkill(t.arg, '#/', n, task);
      case 'structure': return run('structure', 'Latihan campuran', freshFirst(Object.values(POOL).filter((q) => q.section === 'structure')).slice(0, n));
      case 'passage': return run('reading', findPassage(t.arg).title, qsOf([findPassage(t.arg)]).slice(from));
      case 'audio': return t.arg === 'A' ? run('listening', 'Part A: Short Dialogues', freshFirst(D.listeningA.map((a) => POOL[a.id])).slice(0, n))
        : run('listening', findAudio(t.arg).title, qsOf([findAudio(t.arg)]).slice(from));
    }
  }
  // Ajakan ke tugas berikutnya (halaman hasil dan kosakata)
  function nextTaskHtml() {
    const p = planToday(); if (!p) return '';
    const i = p.tasks.findIndex((t) => !taskDone(t));
    return i < 0 ? '<a class="btn" href="#/">Rencana hari ini selesai 🎉</a>' : `<button class="btn" data-act="task:${i}" data-day="${p.day}">Lanjut: ${esc(taskInfo(p.tasks[i]).title)}</button>`;
  }

  const leftText = (g) => { const d = daysLeft(g); return d === null ? '' : d > 1 ? `tes ${d} hari lagi` : d === 1 ? 'tes besok' : d === 0 ? 'tes hari ini' : 'tanggal tes sudah lewat'; };
  function planHtml(g) {
    const p = planToday(g), d = daysLeft(g);
    const todo = p.tasks.filter((t) => !taskDone(t));
    const mins = todo.reduce((n, t) => n + Math.ceil(taskInfo(t).mins * (1 - t.done / t.n)), 0);
    const firstTodo = p.tasks.indexOf(todo[0]);
    const note = d === 0 ? 'Semoga lancar! Hari ini cukup pemanasan ringan.' : d === 1 ? 'Besok tesnya. Latihan ringan saja, lalu istirahat yang cukup.'
      : d !== null && d < 0 ? 'Tanggal tesmu sudah lewat. <a href="#/goal">Perbarui targetmu</a> kalau mau tes lagi.'
      : todo.length && mins > g.mins + 10 ? 'Hari ini lebih lama dari biasanya karena ada simulasi untuk mengukur skormu.' : '';
    return `<div class="card plan">
      <div class="eyebrow">Target ${g.target}${leftText(g) ? ' · ' + leftText(g) : ''}</div>
      <h1>${todo.length ? 'Rencana hari ini' : 'Rencana hari ini selesai 🎉'}</h1>
      <p class="muted">${todo.length ? `${p.tasks.length - todo.length} dari ${p.tasks.length} selesai · sisa ±${mins} menit` : 'Besok ada rencana baru. Kalau masih semangat, pilih bagian mana saja di bawah.'}</p>
      ${note ? `<p class="callout small">${note}</p>` : ''}
      <ol class="tasks">${p.tasks.map((t, i) => { const x = taskInfo(t), ok = taskDone(t); return `<li class="${ok ? 'done' : ''}">
        <span class="tick" aria-hidden="true">${ok ? '✓' : ''}</span>
        <div class="task-text"><b>${esc(x.title)}</b><span class="muted small">${esc(x.why)} · ±${x.mins} menit${!ok && t.done ? ` · ${t.done}/${t.n} dikerjakan` : ''}</span></div>
        ${ok ? '<span class="pill ok">Selesai</span>' : `<button class="btn sm ${i === firstTodo ? '' : 'ghost'}" data-act="task:${i}" data-day="${p.day}" aria-label="${t.done ? 'Lanjut' : 'Mulai'}: ${esc(x.title)}">${t.done ? 'Lanjut' : 'Mulai'}</button>`}</li>`; }).join('')}</ol>
      <div class="row"><a class="btn ghost sm" href="#/goal">Ubah target</a></div>
    </div>`;
  }
  // Posisi sekarang terhadap target, total dan per section
  function gapHtml(g) {
    const est = currentEstimate(), T = est.total, need = Math.round(g.target / 10);
    const missing = FT_ORDER.filter((s) => !est.parts[s]?.sim);
    const verdict = !T ? '' : T.score >= g.target ? 'Estimasimu sudah mencapai target. Jaga ritmenya, dan ukur ulang secara berkala.'
      : T.hi >= g.target ? `Kurang ${g.target - T.score} poin, tapi target sudah masuk rentang perkiraanmu.` : `Kurang ${g.target - T.score} poin dari target.`;
    return `<div class="gap">
      ${T ? `<div class="stat"><span class="num">${T.score} <span class="muted">→ ${g.target}</span></span><span class="lbl">estimasi sekarang (${T.lo}–${T.hi}) dan targetmu</span></div><p class="small" style="margin:8px 0">${verdict}</p>`
        : `<div class="stat"><span class="num">– <span class="muted">→ ${g.target}</span></span><span class="lbl">estimasi belum ada</span></div>`}
      ${FT_ORDER.map((s) => { const e = est.parts[s]; return `<div class="gap-row"><span>${SECTION_LABEL[s]}</span>
        <div class="gap-bar" title="Garis = skor yang dibutuhkan (${need})"><span class="${e && e.score >= need ? 'ok' : ''}" style="width:${e ? ((e.score - 31) / 37) * 100 : 0}%"></span><i style="left:${Math.min(100, ((need - 31) / 37) * 100)}%"></i></div>
        <span class="gap-num"><b>${e ? e.score : '–'}</b> / ${need}</span></div>`; }).join('')}
      ${missing.length ? `<p class="muted small" style="margin:8px 0 0">${T ? 'Masih kasar. ' : ''}Belum diukur dengan simulasi: ${missing.map((s) => SECTION_LABEL[s]).join(', ')}. Simulasinya dijadwalkan di rencana harianmu.</p>` : ''}
    </div>`;
  }

  function viewGoal() {
    const g = getGoal();
    const v = g || { target: 500, date: '', mins: 30 };
    return { html: `
      <div class="page-head"><div class="eyebrow">Target</div><h1>${g ? 'Ubah target' : 'Pasang target skor'}</h1>
        <p>Dari target ini disusun rencana latihan setiap hari, berdasarkan tipe soal terlemahmu dan bagian yang lama tidak kamu kerjakan.</p></div>
      <form class="card goal-form" data-form="goal" novalidate>
        <label for="gTarget"><b>Skor TOEFL ITP yang dituju</b></label>
        <div class="row"><input id="gTarget" data-input="target" type="number" inputmode="numeric" min="${TARGET_MIN}" max="${TARGET_MAX}" value="${v.target}">
          ${[450, 500, 550].map((n) => `<button type="button" class="btn ghost sm" data-act="goal-preset:${n}">${n}</button>`).join('')}</div>
        <p class="muted small" id="gNeed">${needHtml(v.target)}</p>
        <label for="gDate"><b>Tanggal tes</b> <span class="muted small">(kosongkan kalau belum tahu)</span></label>
        <div><input id="gDate" type="date" min="${dayKey()}" value="${v.date}"></div>
        <fieldset><legend><b>Waktu belajar per hari</b></legend>
          <div class="row">${MINS.map((m) => `<label class="choice"><input type="radio" name="gMins" value="${m}" ${m === v.mins ? 'checked' : ''}> ${m} menit</label>`).join('')}</div></fieldset>
        <p class="warn-text" id="gErr" role="alert" hidden></p>
        <div class="row"><button class="btn" type="submit">${g ? 'Simpan' : 'Buat rencana'}</button><a class="btn ghost" href="#/">Batal</a>
          ${g ? '<span class="spacer"></span><button type="button" class="btn ghost" data-act="goal-remove">Hapus target</button>' : ''}</div>
        <p class="muted small" style="margin:0">Angka kebutuhan soal memakai tabel konversi bergaya ITP, bukan tabel resmi ETS. Cek syarat skor resmi di kampus atau beasiswa tujuanmu.</p>
      </form>` };
  }
  function updateNeed() {
    const t = Number(document.getElementById('gTarget').value);
    document.getElementById('gNeed').innerHTML = targetOk(t) ? needHtml(t) : `Isi angka antara ${TARGET_MIN} dan ${TARGET_MAX}.`;
  }
  function saveGoal(form) {
    const dateEl = form.querySelector('#gDate');
    const g = { target: Number(form.querySelector('#gTarget').value), date: dateEl.value, mins: Number(form.querySelector('[name=gMins]:checked').value) };
    const old = getGoal();
    const err = !targetOk(g.target) ? `Target harus angka bulat antara ${TARGET_MIN} dan ${TARGET_MAX}.`
      : dateEl.validity.badInput ? 'Tanggal tes belum lengkap.' : g.date && g.date < dayKey() ? 'Tanggal tes sudah lewat. Pilih hari ini atau sesudahnya, atau kosongkan.' : '';
    const box = form.querySelector('#gErr');
    box.hidden = !err; box.textContent = err;
    if (err) return;
    store.set('goal', g);
    // Susun ulang hari ini kalau jadwalnya berubah; tugas yang sudah dikerjakan tetap ada
    const p = store.get('plan', null);
    if (!old || old.mins !== g.mins || old.date !== g.date) {
      const kept = p && p.day === dayKey() && Array.isArray(p.tasks) ? p.tasks.filter((t) => t && t.done > 0 && taskInfo(t)) : [];
      store.set('plan', { day: dayKey(), tasks: buildPlan(g, kept) });
    }
    go('#/');
  }

  /* ───────── Views: Home ───────── */
  function viewHome() {
    const h = store.get('history', []).filter((e) => e.section !== 'writing' && e.section !== 'full');
    const recent = h.slice(-10);
    const avg = recent.length ? Math.round(recent.reduce((s, e) => s + pct(e.correct, e.total), 0) / recent.length) : null;
    const known = knownWords().size;
    const m = mistakes().length;
    const sectionStat = (sec) => { const e = h.filter((x) => x.section === sec); return e.length ? Math.max(...e.map((x) => pct(x.correct, x.total))) : 0; };
    const counts = {
      structure: D.structure.length + D.written.length,
      reading: D.reading.reduce((n, p) => n + p.questions.length, 0),
      listening: D.listening.reduce((n, a) => n + a.questions.length, 0) + (D.listeningA || []).length
    };
    const card = (route, icon, title, desc, meterVal, meterLbl) => `
      <a class="card section-card" href="#/${route}">
        <div class="row"><div class="icon">${icon}</div><span class="spacer"></span><span class="pill">${meterLbl}</span></div>
        <h3>${title}</h3><p>${desc}</p>
        <div class="meter" title="Skor terbaik"><span style="width:${meterVal}%"></span></div>
      </a>`;
    const g = getGoal();
    return { html: `
      <section class="hero">
        ${g ? planHtml(g) : `<div>
          <div class="eyebrow">Latihan TOEFL interaktif</div>
          <h1>Belajar TOEFL sedikit-sedikit, tapi rutin.</h1>
          <p class="lead">Kerjakan soal Structure, Reading, dan Listening dengan pembahasan berbahasa Indonesia, hafalkan kosakata akademik, dan latih Writing dengan timer. Semua progres tersimpan di browser kamu.</p>
          <div class="row">
            <a class="btn" href="#/goal">Pasang target skor</a>
            <a class="btn ghost" href="#/structure">Mulai latihan</a>
            <a class="btn ghost" href="#/fulltest">Tes simulasi lengkap</a>
            ${m ? `<button class="btn soft" data-act="review-mistakes">Ulang ${m} soal yang salah</button>` : ''}
          </div>
        </div>`}
        <div class="card stats-card">
          ${g ? gapHtml(g) : ''}
          <div class="stat"><span class="num">${streak()}🔥</span><span class="lbl">hari berturut-turut</span></div>
          <div class="stat"><span class="num">${h.length}</span><span class="lbl">sesi diselesaikan</span></div>
          <div class="stat"><span class="num">${avg === null ? '–' : avg + '%'}</span><span class="lbl">rata-rata 10 sesi terakhir</span></div>
          <div class="stat"><span class="num">${known}/${D.vocab.length}</span><span class="lbl">kosakata dihafal</span></div>
        </div>
      </section>
      ${(() => { const w = weakest(1)[0]; if (!w || g) return ''; /* dengan target, titik lemah sudah masuk rencana */ const [k, s] = w; return `<div class="card focus-home">
        <div class="row"><div><div class="eyebrow">Titik terlemahmu saat ini</div>
          <b>${esc(SKILLS[k].label)}</b> <span class="muted small">(${SECTION_LABEL[SKILLS[k].sec]}, ${s.recentAcc}% benar)</span></div>
          <span class="spacer"></span>
          <button class="btn sm" data-act="skill-practice:${k}">Latihan tipe ini</button>
          <a class="btn ghost sm" href="#/progress">Lihat analisis</a></div>
        <p class="small" style="margin:8px 0 0">${esc(SKILLS[k].tip)}</p></div>`; })()}

      <h2>Pilih bagian</h2>
      <div class="grid cols-3" style="margin-bottom:28px">
        ${card('structure', '✍️', 'Structure & Written Expression', 'Melengkapi kalimat dan menemukan kesalahan grammar, gaya TOEFL ITP.', sectionStat('structure'), counts.structure + ' soal')}
        ${card('reading', '📖', 'Reading Comprehension', 'Passage akademik dengan soal main idea, detail, kosakata, dan inferensi.', sectionStat('reading'), counts.reading + ' soal')}
        ${card('listening', '🎧', 'Listening Comprehension', 'Dialog pendek, percakapan kampus, dan kuliah singkat dengan format Part A/B/C seperti ITP.', sectionStat('listening'), counts.listening + ' soal')}
        ${card('vocab', '🗂️', 'Kosakata Akademik', 'Flashcard dan kuis sinonim untuk kata-kata yang sering muncul di TOEFL.', pct(known, D.vocab.length), srsQueue().length ? srsQueue().length + ' kartu hari ini' : D.vocab.length + ' kata')}
        ${card('writing', '📝', 'Writing', 'Academic Discussion dan esai dengan timer, penghitung kata, dan checklist.', 0, D.writing.length + ' prompt')}
        ${card('progress', '📈', 'Progres & Estimasi Skor', 'Riwayat latihan, skor terbaik per bagian, dan estimasi skor ITP.', 0, 'statistik')}
      </div>

      <div class="grid cols-2">
        <div class="card">
          <h3>Format TOEFL ITP (Paper-based)</h3>
          <div class="table-wrap"><table class="table">
            <tr><th>Bagian</th><th>Soal</th><th>Waktu</th></tr>
            <tr><td>Listening Comprehension</td><td>50</td><td>±35 menit</td></tr>
            <tr><td>Structure & Written Expression</td><td>40</td><td>25 menit</td></tr>
            <tr><td>Reading Comprehension</td><td>50</td><td>55 menit</td></tr>
          </table></div>
          <p class="muted small" style="margin:10px 0 0">Rentang skor total 310–677. Banyak kampus dan beasiswa di Indonesia meminta 450–550.</p>
        </div>
        <div class="card">
          <h3>Cara memakai web ini</h3>
          <ul class="tips">
            <li><b>Mode Latihan</b>: jawaban dan pembahasan langsung muncul setelah memilih. Cocok untuk belajar.</li>
            <li><b>Mode Simulasi</b>: pakai timer, nilai muncul di akhir. Cocok untuk mengukur kemampuan.</li>
            <li>Soal yang salah otomatis masuk <b>bank kesalahan</b> untuk diulang.</li>
            <li>Pintasan keyboard: <kbd>A</kbd>–<kbd>D</kbd> atau <kbd>1</kbd>–<kbd>4</kbd> untuk memilih, <kbd>Enter</kbd> untuk lanjut.</li>
          </ul>
        </div>
      </div>` };
  }

  /* ───────── Views: Section pages ───────── */
  const modeCard = (title, desc, meta, act, label, cls = '') => `
    <div class="card option-card">
      <div class="row"><h3 style="margin:0">${title}</h3><span class="spacer"></span>${meta}</div>
      <p>${desc}</p>
      <div><button class="btn ${cls}" data-act="${act}">${label}</button></div>
    </div>`;

  function viewStructure() {
    const nC = D.structure.length, nW = D.written.length;
    return { html: `
      <div class="page-head">
        <div class="eyebrow">Section 2</div>
        <h1>Structure & Written Expression</h1>
        <p>Bagian ini menguji grammar formal. Di <b>Structure</b> kamu memilih kata yang melengkapi kalimat; di <b>Written Expression</b> kamu memilih bagian bergaris bawah yang salah.</p>
      </div>
      <div class="grid cols-2" style="margin-bottom:24px">
        ${modeCard('Sentence Completion', 'Lengkapi kalimat dengan pilihan yang tepat. Pembahasan muncul setelah menjawab.', `<span class="pill">${nC} soal</span>`, 'start-structure:completion', 'Mulai latihan')}
        ${modeCard('Error Identification', 'Temukan satu bagian bergaris bawah yang salah secara grammar.', `<span class="pill">${nW} soal</span>`, 'start-structure:error', 'Mulai latihan')}
        ${modeCard('Latihan Campuran', 'Semua soal Structure dan Written Expression diacak.', `<span class="pill">${nC + nW} soal</span>`, 'start-structure:mixed', 'Mulai latihan', 'soft')}
        ${modeCard('Simulasi', `25 soal acak dengan timer ±${Math.round(25 * 37.5 / 60)} menit, seperti tempo ujian asli (40 soal / 25 menit). Nilai muncul di akhir.`, '<span class="pill accent">⏱ berwaktu</span>', 'sim-structure', 'Mulai simulasi')}
      </div>
      <div class="card">
        <h3>Pola yang paling sering diuji</h3>
        <ul class="tips">
          <li><b>Subjek dan verb</b>: setiap klausa butuh tepat satu subjek dan satu verb utama. Cek dulu apakah kalimatnya sudah punya verb.</li>
          <li><b>Subject-verb agreement</b>: abaikan frasa di antara subjek dan verb ("The list <i>of items</i> <b>is</b>...").</li>
          <li><b>Inversi</b>: setelah <i>Not until, Rarely, Seldom, Only after, Never</i> di awal kalimat.</li>
          <li><b>Parallel structure</b>: item dalam daftar harus berbentuk sama (noun-noun-noun, to V-to V-to V).</li>
          <li><b>Subjunctive</b>: <i>suggest/insist/It is essential that</i> + verb dasar.</li>
          <li><b>Kata yang tertukar</b>: for/since, than/as, despite/although, a/an.</li>
        </ul>
      </div>` };
  }

  function viewReading() {
    const nSim = Math.min(SIM_PASSAGES, D.reading.length);
    const total = Math.round(D.reading.reduce((n, p) => n + p.questions.length, 0) * nSim / D.reading.length);
    return { html: `
      <div class="page-head">
        <div class="eyebrow">Section 3</div>
        <h1>Reading Comprehension</h1>
        <p>Baca passage akademik lalu jawab soal tentang ide pokok, detail, kosakata dalam konteks, tujuan penulis, dan inferensi. Paragraf yang dirujuk soal akan disorot otomatis.</p>
      </div>
      <div class="grid cols-3" style="margin-bottom:16px">
        ${D.reading.map((p) => `
          <div class="card option-card">
            <div class="row"><span class="pill">${esc(p.topic)}</span><span class="spacer"></span><span class="muted small">${wordCount(p.paras.join(' '))} kata · ${p.questions.length} soal</span></div>
            <h3 style="margin:4px 0 0">${esc(p.title)}</h3>
            <p>${esc(p.paras[0].slice(0, 110))}…</p>
            <div><button class="btn" data-act="start-reading:${p.id}">Latihan</button></div>
          </div>`).join('')}
      </div>
      ${modeCard('Simulasi Reading', `${nSim} passage acak (±${total} soal) dengan timer ±${Math.round(total * 66 / 60)} menit, setara tempo ujian asli (50 soal / 55 menit).`, '<span class="pill accent">⏱ berwaktu</span>', 'sim-reading', 'Mulai simulasi')}
      <div class="card" style="margin-top:16px">
        <h3>Strategi Reading</h3>
        <ul class="tips">
          <li>Baca kalimat pertama tiap paragraf dulu untuk menangkap alur, baru kerjakan soal.</li>
          <li>Soal <b>vocabulary</b>: ganti kata dengan pilihan jawaban, lalu cek apakah maknanya tetap masuk akal di kalimat itu.</li>
          <li>Soal <b>NOT/EXCEPT</b>: cari tiga opsi yang ADA di teks; sisanya adalah jawaban.</li>
          <li>Soal <b>inference</b>: jawaban tidak tertulis langsung, tapi harus didukung teks. Hindari opsi yang terlalu ekstrem.</li>
        </ul>
      </div>` };
  }

  function viewListening() {
    const nA = (D.listeningA || []).length;
    const sim = simListeningPlan();
    const audioCards = (list) => list.map((a) => `
          <div class="card option-card">
            <div class="row"><span class="pill">${esc(a.type)}</span><span class="spacer"></span><span class="muted small">${a.questions.length} soal</span></div>
            <h3 style="margin:4px 0 0">${esc(a.title)}</h3>
            <p>${esc(a.intro)}</p>
            <div><button class="btn" data-act="start-listening:${a.id}">Latihan</button></div>
          </div>`).join('');
    const partHead = (p, desc, itp) => `<div class="row" style="margin:26px 0 10px"><h2 style="margin:0">Part ${p}: ${PART_NAME[p]}</h2><span class="pill">${itp}</span></div><p class="muted" style="margin-top:0">${desc}</p>`;
    return { html: `
      <div class="page-head">
        <div class="eyebrow">Section 1</div>
        <h1>Listening Comprehension</h1>
        <p>Formatnya mengikuti TOEFL ITP: <b>Part A</b> dialog pendek, <b>Part B</b> percakapan panjang, <b>Part C</b> kuliah/talk. Audio dibacakan oleh text-to-speech browser; gunakan headphone. Di mode latihan kamu boleh memutar ulang dan melihat transkrip setelah menjawab.</p>
      </div>
      ${TTS.supported ? '' : `<div class="callout" style="margin-bottom:16px"><b>Browser ini tidak mendukung text-to-speech.</b> Coba Chrome, Edge, atau Safari versi terbaru. Kamu tetap bisa berlatih dengan membaca transkrip.</div>`}

      ${voiceTestHtml()}
      <div class="card option-card" style="border-color:var(--accent)">
        <div class="row"><h3 style="margin:0">Simulasi gaya ITP</h3><span class="spacer"></span><span class="pill accent">mode ujian</span></div>
        <p>${sim.a} dialog Part A + ${sim.b} percakapan Part B + ${sim.c} talk Part C (±${sim.total} soal). Seperti di ruang ujian: audio berjalan otomatis <b>sekali</b>, <b>teks pertanyaan tidak ditampilkan</b> melainkan dibacakan narator, ada jeda ${ANSWER_SECS} detik untuk menjawab, lalu otomatis lanjut. Tidak bisa kembali ke soal sebelumnya.</p>
        <div><button class="btn" data-act="sim-listening" ${TTS.supported ? '' : 'disabled'}>Mulai simulasi</button></div>
      </div>

      ${partHead('A', 'Dua orang berbicara singkat, lalu narator bertanya. Banyak menguji idiom dan makna tersirat.', 'ITP: 30 soal')}
      ${modeCard('Latihan dialog pendek', `10 dialog acak dari ${nA} dialog. Pembahasan menjelaskan arti idiomnya.`, `<span class="pill">${nA} dialog</span>`, 'start-listening-a', 'Mulai latihan')}

      ${partHead('B', 'Percakapan lebih panjang tentang kehidupan kampus, masing-masing diikuti beberapa soal.', 'ITP: 8 soal')}
      <div class="grid cols-2">${audioCards(audiosOfPart('B'))}</div>

      ${partHead('C', 'Kuliah atau talk akademik singkat, masing-masing diikuti beberapa soal.', 'ITP: 12 soal')}
      <div class="grid cols-2">${audioCards(audiosOfPart('C'))}</div>

      <div class="card" style="margin-top:24px">
        <h3>Strategi Listening</h3>
        <ul class="tips">
          <li><b>Part A</b>: fokus pada kalimat <b>pembicara kedua</b>; jawabannya hampir selalu ada di sana.</li>
          <li><b>Part A</b>: jawaban benar biasanya <b>parafrase</b>. Hati-hati dengan opsi yang memakai kata yang terdengar sama (misalnya <i>piece of cake</i> → "something to eat").</li>
          <li>Hafalkan idiom umum: <i>tell me about it, you can say that again, give me a hand, went over my head, I can hardly wait</i>.</li>
          <li>Di ujian asli pilihan jawaban tercetak di buku soal: lirik pilihannya sebelum audio dimulai untuk menebak topiknya.</li>
          <li><b>Part B/C</b>: topik dan tujuan biasanya disebut di <b>awal</b>; waspadai angka pengecoh.</li>
        </ul>
      </div>` };
  }
  // Komposisi simulasi Listening (ITP asli: 30 + 8 + 12 soal)
  function simListeningPlan() {
    const a = Math.min(15, (D.listeningA || []).length), b = Math.min(2, audiosOfPart('B').length), c = Math.min(3, audiosOfPart('C').length);
    const avg = (list) => (list.length ? list.reduce((n, x) => n + x.questions.length, 0) / list.length : 0);
    return { a, b, c, total: Math.round(a + b * avg(audiosOfPart('B')) + c * avg(audiosOfPart('C'))) };
  }

  /* ───────── View: Quiz ───────── */
  function promptHtml(q) {
    if (q.kind === 'completion') return esc(q.q).replace(/_{3,}/, '<span class="blank"></span>');
    if (q.kind === 'error') return q.parts.map((p) => (Array.isArray(p) ? `<u class="seg">${esc(p[1])}<sup>${p[0]}</sup></u>` : esc(p))).join('');
    if (q.kind === 'vocab') return q.q;
    return esc(q.q);
  }
  const typeLabel = (q) => (q.kind === 'listening' && q.part ? `Listening · Part ${q.part}: ${PART_NAME[q.part]}`
    : { completion: 'Structure: lengkapi kalimat', error: 'Written Expression: pilih bagian yang SALAH', reading: 'Reading', listening: 'Listening', vocab: 'Kosakata: pilih sinonim terdekat' }[q.kind] || '');

  function passageHtml(q) {
    const p = findPassage(q.ctx.id);
    const paras = p.paras.map((t, k) => {
      let html = esc(t);
      if (q.word && q.para === k + 1) {
        const w = esc(q.word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        html = html.replace(new RegExp(`\\b(${w})\\b`, 'i'), '<mark>$1</mark>');
      }
      return `<p data-para="${k + 1}" class="${q.para === k + 1 ? 'hl' : ''}"><span class="pnum">${k + 1}</span>${html}</p>`;
    }).join('');
    return `<div class="card ctx passage" data-key="${p.id}"><div class="eyebrow">Reading passage</div><h3>${esc(p.title)}</h3>${paras}</div>`;
  }

  function transcriptHtml(a, open = false) {
    const playingThis = TTS.currentId === a.id;
    return `<details class="transcript" ${open ? 'open' : ''}><summary>Transkrip</summary>
      ${a.script.map((l, i) => `<p data-line="${i}" class="${playingThis && TTS.line === i ? 'speaking' : ''}"><span class="spk">${spkName(l.s)}</span>${esc(l.t)}</p>`).join('')}
    </details>`;
  }

  function audioHtml(q, i) {
    const a = findAudio(q.ctx.id);
    const sim = S.mode === 'sim';
    const plays = S.plays[a.id] || 0;
    const exhausted = sim && plays >= 1 && TTS.currentId !== a.id;
    const showT = !TTS.supported || (!sim && S.revealed[i]);
    const rateSel = rateSelect();
    if (S.exam && TTS.supported) {
      // Mode ujian: tanpa tombol play; audio berjalan otomatis
      return `<div class="card ctx" data-key="${a.id}">
        <div class="eyebrow">Part ${a.part} · ${PART_NAME[a.part]}</div><h3>${a.part === 'A' ? 'Short Dialogue' : esc(a.type.split('·')[0].trim())}</h3>
        <p class="muted" style="margin:0">${esc(a.intro)}</p>
        <div class="player"><div class="play-btn" id="examIcon" aria-hidden="true">🎧</div>
          <div><div id="ttsStatus"><b>Menunggu…</b></div><div class="muted small">Diputar otomatis, hanya sekali, seperti ujian asli.</div></div></div>
        ${rateSel}
        <p class="muted small" style="margin:12px 0 0">Transkrip tersedia di halaman hasil.</p>
      </div>`;
    }
    return `<div class="card ctx" data-key="${a.id}">
      <div class="eyebrow">${esc(a.type)}</div><h3>${esc(a.title)}</h3>
      <p class="muted" style="margin:0">${esc(a.intro)}</p>
      ${TTS.supported ? `
      <div class="player">
        <button class="play-btn" id="playBtn" data-act="play:${a.id}" ${exhausted ? 'disabled' : ''} aria-label="Putar audio">▶</button>
        <div><div id="ttsStatus"><b>Tekan ▶ untuk mendengarkan</b></div>
          <div class="muted small">${sim ? (plays ? 'Audio sudah diputar (maks. 1×).' : 'Simulasi: audio hanya bisa diputar 1×.') : 'Boleh diputar ulang.'}</div></div>
      </div>
      ${rateSel}` : `<div class="callout" style="margin-top:14px">Text-to-speech tidak tersedia; baca transkrip di bawah.</div>`}
      ${showT ? transcriptHtml(a) : `<p class="muted small" style="margin:12px 0 0">${sim ? 'Transkrip tersedia di halaman hasil.' : 'Transkrip muncul setelah kamu menjawab.'}</p>`}
    </div>`;
  }

  function updatePlayer() {
    const btn = document.getElementById('playBtn');
    const st = document.getElementById('ttsStatus');
    if (!S) return;
    if (S.exam) {
      const ph = S.phase[S.idx];
      document.getElementById('examIcon')?.classList.toggle('playing', TTS.playing);
      if (st) st.innerHTML = TTS.playing ? (ph === 'question' ? '<b>Narator membacakan pertanyaan…</b>' : '<b>Sedang diputar…</b>') : (ph === 'answer' ? '<b>Waktunya menjawab</b>' : ph === 'blocked' ? '<b>Audio terhenti</b>' : '<b>Menunggu…</b>');
      return;
    }
    if (!btn) return;
    const id = (btn.dataset.act || '').split(':')[1];
    const on = TTS.playing && TTS.currentId === id;
    btn.textContent = on ? '■' : '▶';
    btn.classList.toggle('playing', on);
    btn.setAttribute('aria-label', on ? 'Hentikan audio' : 'Putar audio');
    if (st) st.innerHTML = on ? '<b>Sedang diputar…</b>' : TTS.failed ? `<span class="warn-text">${NO_SOUND}</span>` : (S.plays[id] ? '<b>Selesai diputar</b>' : '<b>Tekan ▶ untuk mendengarkan</b>');
    if (S.mode === 'sim' && !on && S.plays[id] >= 1) btn.disabled = true;
    document.querySelectorAll('.transcript p').forEach((p) => p.classList.toggle('speaking', on && +p.dataset.line === TTS.line));
  }

  function viewQuiz() {
    if (!S) { go('#/'); return null; }
    if (S.done) { go('#/result'); return null; }
    const i = S.idx, n = S.items.length, q = S.items[i];
    const sim = S.mode === 'sim';
    const revealed = !sim && S.revealed[i];
    const chosen = S.answers[i];
    const answeredCount = S.answers.filter((a) => a !== null).length;

    const exam = S.exam && TTS.supported;
    const phase = S.phase[i];
    const locked = exam && !examCanAnswer();
    const ctx = q.ctx ? (q.ctx.type === 'passage' ? passageHtml(q) : audioHtml(q, i)) : '';
    const opts = q.options.map((o, k) => {
      let cls = '';
      if (revealed) { if (k === q.answer) cls = 'correct'; else if (k === chosen) cls = 'wrong'; }
      else if (k === chosen) cls = 'selected';
      return `<button class="opt ${cls}" data-act="choose:${k}" role="radio" aria-checked="${k === chosen}" ${revealed || locked ? 'disabled' : ''}><span class="letter">${LETTERS[k]}</span><span>${esc(o)}</span></button>`;
    }).join('');
    // Mode ujian: teks pertanyaan TIDAK ditampilkan, hanya dibacakan narator
    const examPrompt = !exam ? '' : `<div class="exam-msg">${
      phase === 'talk' ? (q.part === 'A' ? '🎧 Dengarkan dialognya…' : '🎧 Dengarkan baik-baik. Pertanyaan dibacakan setelah audio selesai.')
      : phase === 'question' ? '🔊 Narator membacakan pertanyaan…'
      : phase === 'blocked' ? `🔇 Audio terhenti. <span style="font-weight:400">${NO_SOUND} Waktu tidak berjalan.</span><div style="margin-top:10px"><button class="btn" data-act="exam-resume">▶ Putar lagi</button></div>`
      : phase === 'answer' ? `✍️ Pilih jawaban. Soal berikutnya dalam <b id="cd">${S.cdLeft}</b> detik`
      : 'Bersiap…'}</div>
      ${phase === 'answer' ? `<div class="cdbar"><span id="cdbar" style="width:${(S.cdLeft / ANSWER_SECS) * 100}%"></span></div>` : ''}`;

    let feedback = '';
    if (revealed) {
      const ok = chosen === q.answer;
      feedback = `<div class="feedback ${ok ? 'ok' : chosen === null ? 'skip' : 'bad'}" role="status"><strong>${ok ? 'Benar!' : chosen === null ? 'Dilewati (tidak dihitung salah).' : 'Kurang tepat.'}</strong>
        ${ok ? '' : `<div>Jawaban yang benar: <b>${LETTERS[q.answer]}. ${esc(q.options[q.answer])}</b></div>`}
        <p>${esc(q.explain)}</p></div>`;
    }

    const isLast = i === n - 1;
    let nav;
    if (exam) {
      nav = `<span class="kbd-hint">Tidak bisa kembali ke soal sebelumnya, seperti ujian asli.</span>
        <button class="btn ${phase === 'answer' ? '' : 'ghost'}" data-act="next">${isLast ? 'Selesai' : 'Berikutnya →'}</button>`;
    } else if (sim) {
      nav = `<button class="btn ghost" data-act="prev" ${i === 0 ? 'disabled' : ''}>← Sebelumnya</button>
        ${isLast ? '<button class="btn" data-act="submit">Kumpulkan</button>' : '<button class="btn" data-act="next">Berikutnya →</button>'}`;
    } else {
      nav = `<span class="kbd-hint for-keys"><kbd>A</kbd>–<kbd>D</kbd> pilih · <kbd>Enter</kbd> lanjut</span>
        ${revealed ? (isLast ? '<button class="btn" data-act="submit">Lihat hasil</button>' : '<button class="btn" data-act="next">Berikutnya →</button>')
          : '<button class="btn ghost" data-act="skip">Lewati</button>'}`;
    }

    const unanswered = n - answeredCount;
    const palette = sim && !exam ? `<div class="card palette">
        <div class="row"><b>Navigasi soal</b><span class="spacer"></span><span class="muted small">${answeredCount}/${n} dijawab</span></div>
        <div class="palette-grid">${S.items.map((_, k) => `<button class="${S.answers[k] !== null ? 'done' : ''} ${k === i ? 'current' : ''}" data-act="goto:${k}" aria-label="Soal ${k + 1}">${k + 1}</button>`).join('')}</div>
        ${S.confirmSubmit && unanswered ? `<p class="warn-text">Masih ada ${unanswered} soal yang belum dijawab. Klik "Kumpulkan" sekali lagi untuk mengumpulkan.</p>` : ''}
        <button class="btn ${isLast ? '' : 'ghost'}" data-act="submit">Kumpulkan & lihat nilai</button>
      </div>` : '';

    const html = `<section class="quiz ${exam ? `exam ph-${phase}` : ''}">
      <div class="quiz-bar">
        <div><div class="eyebrow">${sim ? 'Simulasi' : 'Latihan'} · ${SECTION_LABEL[S.section]}</div><h2>${esc(S.title)}</h2></div>
        <div class="quiz-meta">
          ${S.limit ? `<span class="timer" id="timer">⏱ ${fmtTime(timeLeft())}</span>` : ''}
          <span class="pill">Soal ${i + 1}/${n}</span>
          <button class="btn ghost sm" data-act="exit">${S.confirmExit ? (S.fullTest ? 'Batalkan tes lengkap? Klik lagi' : 'Yakin keluar? Klik lagi') : 'Keluar'}</button>
        </div>
      </div>
      <div class="progress"><span style="width:${((exam ? i : sim ? answeredCount : i + (revealed ? 1 : 0)) / n) * 100}%"></span></div>
      <div class="quiz-grid ${ctx ? 'has-ctx' : ''}">
        ${ctx}
        <div class="card qcard">
          <div class="qtype">${typeLabel(q)}</div>
          ${exam ? examPrompt : `<div class="qprompt">${promptHtml(q)}</div>`}
          <div class="options" role="radiogroup">${opts}</div>
          ${feedback}
          <div class="qnav">${nav}</div>
        </div>
      </div>
      ${palette}
    </section>`;

    return {
      html,
      after() {
        if (S.limit && !timerId) timerId = setInterval(tickTimer, 1000);
        updatePlayer();
        const hl = document.querySelector('.passage p.hl');
        const ctxEl = document.querySelector('.ctx');
        if (hl && ctxEl && S._lastPara !== `${q.ctx.id}:${q.para}`) {
          ctxEl.scrollTop = Math.max(0, hl.offsetTop - ctxEl.offsetTop - 16);
        }
        S._lastPara = q.ctx ? `${q.ctx.id}:${q.para}` : null;
        if (S.exam) examEnter(i);
      }
    };
  }

  function choose(k) {
    const i = S.idx;
    if (!examCanAnswer()) return;
    if (S.mode === 'sim') { S.answers[i] = k; S.confirmSubmit = false; return render(true); }
    if (S.revealed[i]) return;
    S.answers[i] = k; S.revealed[i] = true;
    markMistake(S.items[i].id, k === S.items[i].answer);
    logAnswers([[S.items[i].id, k === S.items[i].answer]]);
    tickSession();
    render(true);
  }
  function move(delta) {
    if (S.exam) { if (delta > 0) examNext(); return; } // ujian: maju saja
    const n = S.items.length;
    const j = S.idx + delta;
    if (j < 0) return;
    if (j >= n) return S.mode === 'sim' ? null : finish();
    S.idx = j; S.confirmExit = false;
    render(true);
    // Di HP, soal berikutnya mulai dari atas; kalau tidak, layar tertinggal di posisi pembahasan sebelumnya
    if (matchMedia('(max-width: 860px)').matches) return window.scrollTo(0, 0);
    document.querySelector('.qcard')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  /* ───────── View: Result ───────── */
  function viewResult() {
    if (!S || !S.done) { go('#/'); return null; }
    const n = S.items.length - (S.skipped || 0), c = S.correct, p = pct(c, n);
    const secs = Math.round((S.end - S.start) / 1000);
    const est = estimate(S.section, c, n);
    const msg = !n ? 'Semua soal dilewati, jadi belum ada skor. Kunci dan pembahasannya tetap bisa dibaca di bawah.' : p >= 85 ? 'Luar biasa! Pertahankan.' : p >= 70 ? 'Bagus! Sedikit lagi menuju mahir.' : p >= 50 ? 'Lumayan. Pelajari pembahasan soal yang salah.' : 'Jangan menyerah. Ulangi dengan mode latihan dan baca pembahasannya.';
    const onlyWrong = !!S.onlyWrong;
    const nextTask = S.task || (S.mode === 'sim' && S.back === '#/') ? nextTaskHtml() : ''; // sesi dari rencana harian
    // Transkrip Part B/C ditampilkan di atas; Part A langsung di tiap soal
    const audios = [...new Set(S.items.filter((q) => q.ctx && q.ctx.type === 'audio' && q.part !== 'A').map((q) => q.ctx.id))].map(findAudio);
    const miniT = (q) => (q.part === 'A' ? `<div class="mini-transcript">${findAudio(q.ctx.id).script.map((l) => `<div><span class="spk">${spkName(l.s)}</span>${esc(l.t)}</div>`).join('')}</div>` : '');

    const review = S.items.map((q, i) => {
      const ok = S.answers[i] === q.answer;
      const skipped = S.mode !== 'sim' && S.answers[i] === null;
      if (onlyWrong && ok) return '';
      const ctxTag = q.ctx ? `<span class="pill">${esc(q.ctx.type === 'passage' ? findPassage(q.ctx.id).title : findAudio(q.ctx.id).title)}</span> ` : '';
      return `<div class="review-item">
        <div class="row" style="margin-bottom:6px"><span class="pill ${ok ? 'ok' : skipped ? '' : 'bad'}">${ok ? '✓ Benar' : skipped ? '↷ Dilewati' : '✗ Salah'}</span>${ctxTag}<span class="muted small">Soal ${i + 1}</span></div>
        ${miniT(q)}
        <div class="qprompt">${promptHtml(q)}</div>
        ${ok || skipped ? '' : `<div class="ans-line bad">Jawabanmu: ${S.answers[i] === null ? '<i>tidak dijawab</i>' : `${LETTERS[S.answers[i]]}. ${esc(q.options[S.answers[i]])}`}</div>`}
        <div class="ans-line ok">Kunci: <b>${LETTERS[q.answer]}. ${esc(q.options[q.answer])}</b></div>
        <div class="explain">${esc(q.explain)}</div>
      </div>`;
    }).join('') || '<p class="empty">Semua jawaban benar 🎉</p>';

    return { html: `
      <div class="card" style="margin-bottom:18px">
        <div class="result-head">
          <div class="score-ring" style="--p:${p}"><div><div><b>${p}%</b><span class="muted small">${c}/${n} benar</span></div></div></div>
          <div style="flex:1;min-width:240px">
            <div class="eyebrow">${S.mode === 'sim' ? 'Hasil simulasi' : 'Hasil latihan'} · ${SECTION_LABEL[S.section]}</div>
            <h2>${esc(S.title)}</h2>
            <p>${msg}${S.timeUp ? ' <b>(Waktu habis)</b>' : ''}</p>
            <div class="row">
              <span class="pill">⏱ ${fmtTime(secs)}</span>
              ${S.skipped ? `<span class="pill" title="Soal yang dilewati tidak dihitung di skor">${S.skipped} dilewati</span>` : ''}
              ${est ? `<span class="pill accent" title="Tabel konversi gaya ITP (bukan tabel resmi ETS). Rentang melebar bila soalnya sedikit.">Estimasi skor bagian ITP: ${est.score} (${est.lo}–${est.hi})</span>` : ''}
            </div>
          </div>
        </div>
        <div class="row" style="margin-top:18px">
          ${nextTask}
          <button class="btn ${nextTask ? 'ghost' : ''}" data-act="retry">Ulangi</button>
          <a class="btn ghost" href="${S.back}">Kembali</a>
          ${mistakes().length ? `<button class="btn soft" data-act="review-mistakes">Bank kesalahan (${mistakes().length})</button>` : ''}
        </div>
      </div>
      ${sessionSkillHtml()}
      ${audios.length ? `<div class="card" style="margin-bottom:18px"><h3>Transkrip audio</h3>${audios.map((a) => `<div><b>${esc(a.title)}</b>${transcriptHtml(a)}</div>`).join('')}</div>` : ''}
      <div class="card">
        <div class="row" style="margin-bottom:6px"><h3 style="margin:0">Pembahasan</h3><span class="spacer"></span>
          <label class="small"><input type="checkbox" data-change="only-wrong" ${onlyWrong ? 'checked' : ''}> Hanya yang salah</label></div>
        ${review}
      </div>` };
  }

  /* ───────── View: Vocab ───────── */
  const V = { tab: 'cards', i: 0, flipped: false, deck: 'due' };
  function vocabDeck() {
    const known = knownWords();
    return V.deck === 'due' ? srsQueue() : D.vocab;
  }
  function viewVocab() {
    const known = knownWords();
    const tabs = `<div class="tabs" role="tablist">
      ${[['cards', 'Flashcard'], ['quiz', 'Kuis sinonim'], ['list', 'Daftar kata']].map(([k, l]) => `<button role="tab" class="${V.tab === k ? 'active' : ''}" data-act="vtab:${k}">${l}</button>`).join('')}
    </div>`;
    let body = '';
    if (V.tab === 'cards') {
      const deck = vocabDeck();
      const nDue = V.deck === 'due' ? deck.length : srsQueue().length;
      const deckSwitch = `<div class="row" style="margin-bottom:12px;justify-content:center">
        <div class="deck-switch"><button class="${V.deck === 'due' ? 'active' : ''}" data-act="vdeck:due">Ulasan hari ini (${nDue})</button><button class="${V.deck === 'all' ? 'active' : ''}" data-act="vdeck:all">Semua kartu (${D.vocab.length})</button></div></div>`;
      if (!deck.length) {
        const all = srsAll(); const tmr = addDays(1);
        const nextDue = Object.values(all).map((c) => c.due).sort()[0];
        const dueTmr = Object.values(all).filter((c) => c.due <= tmr).length;
        body = `${deckSwitch}<div class="card empty"><h3>Ulasan hari ini selesai 🎉</h3>
          <p>${dueTmr ? `Besok ada <b>${dueTmr} kartu</b> yang perlu diulas.` : nextDue ? `Ulasan berikutnya: ${nextDue}.` : ''} Jatah kata baru hari ini (${NEW_PER_DAY}) juga sudah habis. Kartu muncul tepat saat hampir lupa, jadi lebih awet di ingatan.</p>
          <div class="row" style="justify-content:center"><button class="btn" data-act="vdeck:all">Lihat semua kartu</button><button class="btn ghost" data-act="vtab:quiz">Kuis sinonim</button></div></div>`;
      } else {
        if (V.i >= deck.length) V.i = 0;
        const v = deck[V.i];
        const c = srsAll()[v.w];
        body = `<div class="flash-wrap">${deckSwitch}
          <div class="row" style="margin-bottom:12px">
            <span class="pill">${V.deck === 'due' ? `sisa ${deck.length}` : `${V.i + 1} / ${deck.length}`}</span>
            ${c ? `<span class="pill" title="Kotak naik setiap kali kamu ingat; makin tinggi, makin jarang diulas">Kotak ${c.box}/5</span>` : '<span class="pill accent">Kata baru</span>'}
            <span class="spacer"></span><span class="pill ok">${known.size} dihafal</span>
          </div>
          <div class="flashcard ${V.flipped ? 'flipped' : ''}" data-act="flip" role="button" tabindex="0" aria-label="Balik kartu">
            <div class="flash-inner">
              <div class="flash-face"><div class="muted small">${esc(v.pos)}</div><div class="flash-word">${esc(v.w)}</div>
                ${known.has(v.w) ? '<span class="pill ok" style="margin-top:8px">✓ hafal</span>' : ''}
                <div class="muted small" style="margin-top:18px"><span class="for-keys">Klik atau tekan <kbd>Spasi</kbd> untuk membalik</span><span class="for-touch">Ketuk untuk membalik</span></div></div>
              <div class="flash-face flash-back"><div class="flash-word" style="font-size:1.6rem">${esc(v.id)}</div>
                <div style="margin-top:6px">sinonim: <b>${esc(v.syn)}</b></div>
                <div class="ex">“${esc(v.ex)}”</div></div>
            </div>
          </div>
          <div class="row flash-actions" style="justify-content:center">
            <button class="btn ghost" data-act="vprev" aria-label="Kartu sebelumnya">←</button>
            <button class="btn ghost" data-act="vsay">🔊 Dengar</button>
            <button class="btn ghost" data-act="vunknown">Belum hafal</button>
            <button class="btn" data-act="vknown">Sudah hafal ✓</button>
            <button class="btn ghost" data-act="vnext" aria-label="Kartu berikutnya">→</button>
          </div>
          <p class="muted small" style="text-align:center;margin-top:12px"><span class="for-keys"><kbd>←</kbd> <kbd>→</kbd> pindah kartu · <kbd>K</kbd> sudah hafal · <kbd>U</kbd> belum hafal<br></span>
            Sudah hafal: kartu muncul lagi setelah 1, 3, 7, 14, lalu 30 hari. Belum hafal: muncul lagi besok.</p>
        </div>`;
      }
    } else if (V.tab === 'quiz') {
      body = `<div class="grid cols-2">
        ${modeCard('Kuis Sinonim (10 soal)', 'Pilih sinonim yang paling dekat maknanya. Kata diambil acak dari seluruh daftar.', `<span class="pill">${D.vocab.length} kata</span>`, 'vquiz:all', 'Mulai kuis')}
        ${modeCard('Kuis Kata yang Belum Hafal', 'Fokus pada kata-kata yang belum kamu tandai "sudah hafal".', `<span class="pill">${D.vocab.length - known.size} kata</span>`, 'vquiz:unknown', 'Mulai kuis', 'soft')}
      </div>`;
    } else {
      body = `<div class="vocab-list">${D.vocab.map((v) => `<div class="vocab-item ${known.has(v.w) ? 'known' : ''}">
        <div class="row"><b>${esc(v.w)}</b><span class="muted small">${esc(v.pos)}</span><span class="spacer"></span>${known.has(v.w) ? '<span class="pill ok">✓</span>' : ''}</div>
        <div>${esc(v.id)}</div><div class="muted small">≈ ${esc(v.syn)}</div></div>`).join('')}</div>`;
    }
    const vt = getGoal() && planToday().tasks.find((t) => t.k === 'vocab');
    const planBar = !vt || V.tab !== 'cards' ? '' : `<div class="row plan-bar">${taskDone(vt) ? `<span class="pill ok">✓ Kosakata hari ini selesai</span>${nextTaskHtml()}` : `<span class="pill accent">Rencana hari ini: ${vt.done}/${vt.n} kartu</span>`}</div>`;
    return { html: `
      <div class="page-head"><div class="eyebrow">Kosakata</div><h1>Kosakata Akademik</h1>
        <p>Kata-kata ini sering muncul di soal vocabulary Reading dan Listening. Hafalkan dengan flashcard, lalu uji dengan kuis sinonim.</p></div>
      ${tabs}${planBar}${body}` };
  }
  function vocabQuiz(onlyUnknown) {
    const known = knownWords();
    let base = onlyUnknown ? D.vocab.filter((v) => !known.has(v.w)) : D.vocab;
    if (base.length < 4) base = D.vocab;
    const picks = shuffle(base).slice(0, Math.min(10, base.length));
    const items = picks.map((v) => {
      const distract = shuffle(D.vocab.filter((x) => x.syn !== v.syn)).slice(0, 3).map((x) => x.syn);
      return {
        id: 'v:' + v.w, kind: 'vocab', section: 'vocab',
        q: `Which word is closest in meaning to <b>“${esc(v.w)}”</b>?<div class="muted small" style="font-weight:400;margin-top:6px">“${esc(v.ex)}”</div>`,
        options: [v.syn, ...distract], answer: 0,
        explain: `${v.w} (${v.pos}) = ${v.syn}. Artinya: ${v.id}.`
      };
    });
    startSession({ section: 'vocab', mode: 'practice', title: onlyUnknown ? 'Kuis kata yang belum hafal' : 'Kuis sinonim', items, back: '#/vocab' });
  }

  /* ───────── View: Writing ───────── */
  const W = { id: null, left: 0, running: false, timer: null, checks: {} };
  function pauseWriteTimer() { if (W.timer) { clearInterval(W.timer); W.timer = null; } W.running = false; }
  function updateWriteTimer() {
    const el = document.getElementById('wtimer');
    if (el) { el.textContent = '⏱ ' + fmtTime(W.left); el.classList.toggle('warn', W.left < 60); }
    const b = document.getElementById('wtoggle');
    if (b) b.textContent = W.running ? 'Jeda' : (W.left <= 0 ? 'Waktu habis' : 'Mulai timer');
  }
  function viewWriting() {
    if (!W.id) {
      return { html: `
        <div class="page-head"><div class="eyebrow">Writing</div><h1>Latihan Writing</h1>
          <p>Pilih prompt, nyalakan timer, lalu tulis. Draf tersimpan otomatis. Setelah selesai, nilai tulisanmu sendiri dengan checklist dan bandingkan dengan kerangka jawaban.</p></div>
        <div class="grid cols-2">
          ${D.writing.map((w) => {
            const draft = store.get('draft:' + w.id, '');
            return `<div class="card option-card">
              <div class="row"><span class="pill accent">${esc(w.kind)}</span><span class="spacer"></span><span class="muted small">${w.minutes} menit · ≥${w.target} kata</span></div>
              <h3 style="margin:4px 0 0">${esc(w.title)}</h3>
              <p>${esc(w.professor.slice(0, 120))}…</p>
              <div class="row"><button class="btn" data-act="wopen:${w.id}">${draft ? 'Lanjutkan draf' : 'Mulai menulis'}</button>
                ${draft ? `<span class="muted small">${wordCount(draft)} kata tersimpan</span>` : ''}</div>
            </div>`;
          }).join('')}
        </div>` };
    }
    const w = D.writing.find((x) => x.id === W.id);
    const draft = store.get('draft:' + w.id, '');
    const checks = ['Pendapat/posisi dinyatakan dengan jelas di awal', 'Setiap alasan didukung contoh atau penjelasan spesifik', 'Memakai kata transisi (However, For instance, Moreover…)', 'Kalimat bervariasi (tidak semuanya kalimat pendek)', 'Sudah cek grammar: subject-verb agreement, tenses, artikel', `Mencapai minimal ${w.target} kata`];
    return { html: `
      <div class="row" style="margin-bottom:14px"><button class="btn ghost sm" data-act="wback">← Semua prompt</button></div>
      <div class="write-grid">
        <div class="card">
          <div class="eyebrow">${esc(w.kind)}</div><h2>${esc(w.title)}</h2>
          <div class="prof-post">${w.students.length ? '<div class="small muted" style="font-weight:700">Professor</div>' : ''}${esc(w.professor)}</div>
          ${w.students.map((s) => `<div class="student-post"><b>${esc(s.name)}</b><br>${esc(s.text)}</div>`).join('')}
          <details style="margin-top:14px"><summary style="cursor:pointer;font-weight:600;color:var(--accent)">Kerangka jawaban</summary><ol class="tips" style="margin-top:8px">${w.outline.map((o) => `<li>${esc(o)}</li>`).join('')}</ol></details>
          <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:600;color:var(--accent)">Frasa yang berguna</summary><ul class="tips" style="margin-top:8px">${D.phrases.map((p) => `<li><i>${esc(p)}</i></li>`).join('')}</ul></details>
        </div>
        <div>
          <div class="row" style="margin-bottom:10px">
            <span class="timer" id="wtimer">⏱ ${fmtTime(W.left)}</span>
            <button class="btn sm" id="wtoggle" data-act="wtoggle">${W.running ? 'Jeda' : 'Mulai timer'}</button>
            <button class="btn ghost sm" data-act="wreset">Reset timer</button>
            <span class="spacer"></span>
            <span class="pill" id="wcount">${wordCount(draft)} / ${w.target} kata</span>
          </div>
          <textarea class="editor" id="editor" data-input="draft" placeholder="Mulai menulis di sini…" spellcheck="false">${esc(draft)}</textarea>
          <p class="muted small" style="margin:6px 0 14px">Spell-check dimatikan, seperti saat ujian. Draf tersimpan otomatis di browser ini.</p>
          <div class="card flat">
            <h3>Checklist penilaian mandiri</h3>
            <div class="checklist">${checks.map((c, k) => `<label><input type="checkbox" data-change="wcheck:${k}" ${W.checks[k] ? 'checked' : ''}> ${esc(c)}</label>`).join('')}</div>
            <div class="row" style="margin-top:12px"><button class="btn" data-act="wfinish">Selesai & simpan ke riwayat</button>
              <button class="btn ghost" data-act="wclear">${W.confirmClear ? 'Yakin hapus? Klik lagi' : 'Hapus draf'}</button></div>
            <p id="wmsg" class="small" style="margin:10px 0 0"></p>
          </div>
        </div>
      </div>` };
  }

  /* ───────── View: Progress ───────── */
  function viewProgress() {
    const all = store.get('history', []);
    const h = all.filter((e) => e.section !== 'writing' && e.section !== 'full'); // tes lengkap sudah tercatat per section
    const fulls = all.filter((e) => e.section === 'full');
    const secs = ['listening', 'structure', 'reading', 'vocab'];
    const rows = secs.map((s) => {
      const e = h.filter((x) => x.section === s);
      if (!e.length) return `<tr><td>${SECTION_LABEL[s]}</td><td>0</td><td>–</td><td>–</td><td>–</td></tr>`;
      const ps = e.map((x) => pct(x.correct, x.total));
      const last = ps[ps.length - 1];
      return `<tr><td>${SECTION_LABEL[s]}</td><td>${e.length}</td><td>${Math.round(ps.reduce((a, b) => a + b, 0) / ps.length)}%</td><td>${Math.max(...ps)}%</td><td>${last}%</td></tr>`;
    }).join('');
    const est = currentEstimate(), goal = getGoal();
    const last12 = h.slice(-12);
    const writings = all.filter((e) => e.section === 'writing');

    return { html: `
      <div class="page-head"><div class="eyebrow">Progres</div><h1>Progres belajar</h1>
        <p>Semua data disimpan di browser ini (localStorage). Tidak ada yang dikirim ke server.</p></div>
      <div class="grid cols-4" style="margin-bottom:16px">
        <div class="card stat"><span class="num">${streak()}🔥</span><span class="lbl">hari berturut-turut</span></div>
        <div class="card stat"><span class="num">${h.length}</span><span class="lbl">sesi kuis</span></div>
        <div class="card stat"><span class="num">${writings.length}</span><span class="lbl">tulisan selesai</span></div>
        <div class="card stat"><span class="num">${mistakes().length}</span><span class="lbl">soal di bank kesalahan</span></div>
      </div>
      <div class="grid cols-2" style="margin-bottom:16px">
        <div class="card">
          <h3>Estimasi skor TOEFL ITP</h3>
          ${est.total ? `<div class="stat"><span class="num">${est.total.score}</span><span class="lbl">rentang ${est.total.lo}–${est.total.hi} · CEFR ±${cefr(est.total.score)} · dari ${est.from}</span></div>`
            : `<p class="muted">Kerjakan <a href="#/fulltest">tes simulasi lengkap</a>, atau minimal satu sesi Listening, Structure, dan Reading, untuk melihat estimasi total.</p>`}
          <p class="small" style="margin:8px 0 0">${goal ? `Target <b>${goal.target}</b>${leftText(goal) ? ', ' + leftText(goal) : ''}.${est.total && est.total.score < goal.target ? ` Kurang ${goal.target - est.total.score} poin.` : ''} <a href="#/goal">Ubah</a>` : '<a href="#/goal">Pasang target skor</a> untuk mendapat rencana latihan harian.'}</p>
          <div class="row" style="margin-top:10px">${FT_ORDER.filter((s) => est.parts[s]).map((s) => `<span class="pill accent">${SECTION_LABEL[s]}: ${est.parts[s].score} (${est.parts[s].lo}–${est.parts[s].hi})</span>`).join('')}</div>
          <p class="muted small" style="margin:12px 0 0">Persentase benar diubah ke skala ujian asli lalu dikonversi dengan tabel bergaya ITP (bukan tabel resmi ETS). Rentang menunjukkan ketidakpastian karena soal di sini lebih sedikit dari ujian asli.</p>
          ${fulls.length > 1 ? `<p class="small" style="margin:8px 0 0">Tren tes lengkap: ${fulls.slice(-5).map((e) => `<b>${e.score}</b>`).join(' → ')}</p>` : ''}
        </div>
        <div class="card">
          <h3>12 sesi terakhir</h3>
          ${last12.length ? `<div class="bars">${last12.map((e) => { const p = pct(e.correct, e.total); return `<div class="bar" style="height:${Math.max(p, 2)}%" title="${esc(e.title)}: ${p}%"><span>${p}</span></div>`; }).join('')}</div>
            <div class="bar-labels">${last12.map((e) => `<span>${SECTION_LABEL[e.section].slice(0, 3)}</span>`).join('')}</div>` : '<p class="empty">Belum ada sesi.</p>'}
        </div>
      </div>
      ${skillAnalysisHtml()}
      <div class="card" style="margin-bottom:16px">
        <h3>Per bagian</h3>
        <div class="table-wrap"><table class="table"><tr><th>Bagian</th><th>Sesi</th><th>Rata-rata</th><th>Terbaik</th><th>Terakhir</th></tr>${rows}</table></div>
      </div>
      <div class="card" style="margin-bottom:16px">
        <h3>Riwayat</h3>
        ${all.length ? `<div class="table-wrap"><table class="table"><tr><th>Waktu</th><th>Bagian</th><th>Sesi</th><th>Mode</th><th>Hasil</th></tr>
          ${all.slice(-25).reverse().map((e) => `<tr><td>${fmtDate(e.date)}</td><td>${SECTION_LABEL[e.section] || e.section}</td><td>${esc(e.title)}</td>
            <td>${e.section === 'writing' ? '–' : e.mode === 'sim' ? 'Simulasi' : 'Latihan'}</td>
            <td>${e.section === 'writing' ? `${e.words} kata` : e.section === 'full' ? `<b>${e.score}</b> (${e.correct}/${e.total})` : `${e.correct}/${e.total} (${pct(e.correct, e.total)}%)`}</td></tr>`).join('')}
        </table></div>` : '<p class="empty">Belum ada riwayat. Yuk mulai latihan pertama!</p>'}
      </div>
      <div class="row">
        ${mistakes().length ? `<button class="btn" data-act="review-mistakes">Ulang soal yang salah (${mistakes().length})</button>` : ''}
        <button class="btn ghost" data-act="export">Unduh data (JSON)</button>
        <label class="btn ghost">Impor data<input type="file" accept=".json,application/json" data-change="import" hidden></label>
        <button class="btn ghost" data-act="reset">${resetConfirm ? 'Yakin? Semua progres akan dihapus. Klik lagi' : 'Reset progres'}</button>
      </div>
      ${importMsg ? `<p id="importBox" class="${importMsg.ok ? 'callout' : 'warn-text'}" style="margin-top:12px">${importMsg.text}</p>` : ''}
      ${importPending ? `<div class="card" id="importBox" style="margin-top:12px;border-left:4px solid var(--warn)">
        <h3>Impor ${esc(importPending.name)}?</h3>
        <p>Isi file: ${importPending.summary}.</p>
        <p class="warn-text">Progres yang sekarang ada di browser ini akan diganti dengan isi file. Unduh datamu dulu kalau masih ingin menyimpannya.</p>
        <div class="row"><button class="btn" data-act="import-confirm">Ganti progres dengan file ini</button><button class="btn ghost" data-act="import-cancel">Batal</button></div>
      </div>` : ''}` };
  }
  let resetConfirm = false;
  let importPending = null; // { name, data, summary }
  let importMsg = null; // { ok, text }
  const showImportBox = () => document.getElementById('importBox')?.scrollIntoView({ block: 'center', behavior: 'smooth' });

  /* ───────── Ekspor / impor progres ───────── */
  const DATA_KEYS = { history: 'array', days: 'array', mistakes: 'array', known: 'array', alog: 'array', srs: 'object', rate: 'number', goal: 'object', plan: 'object' };
  const keyOk = (k, v) => (k.startsWith('draft:') ? typeof v === 'string'
    : DATA_KEYS[k] === 'array' ? Array.isArray(v)
    : DATA_KEYS[k] === 'object' ? !!v && typeof v === 'object' && !Array.isArray(v)
    : DATA_KEYS[k] ? typeof v === DATA_KEYS[k] : false);
  function exportData() {
    const data = {};
    Object.keys(localStorage).filter((k) => k.startsWith('toefl:') && k !== 'toefl:theme').forEach((k) => {
      try { data[k.slice(6)] = JSON.parse(localStorage.getItem(k)); } catch { /* lewati nilai rusak */ }
    });
    return { app: 'toefl-prep', version: 2, exported: new Date().toISOString(), data };
  }
  // Menerima format baru ({app, data}) dan format ekspor lama (kunci langsung di akar)
  function parseImport(text) {
    let j;
    try { j = JSON.parse(text); } catch { throw new Error('File ini bukan JSON yang valid.'); }
    if (!j || typeof j !== 'object' || Array.isArray(j)) throw new Error('Isi file tidak dikenali.');
    const src = j.app === 'toefl-prep' && j.data && typeof j.data === 'object' ? j.data : j;
    const data = {};
    Object.entries(src).forEach(([k, v]) => { if (keyOk(k, v)) data[k] = v; });
    if (!Object.keys(data).length || !(data.history || data.alog || data.known || data.srs)) throw new Error('File ini bukan file ekspor TOEFL Prep.');
    const parts = [];
    parts.push(`${(data.history || []).length} sesi`);
    if (data.alog) parts.push(`${data.alog.length} jawaban tercatat`);
    parts.push(`${(data.known || []).length} kosakata dihafal`);
    if (data.mistakes) parts.push(`${data.mistakes.length} soal di bank kesalahan`);
    const drafts = Object.keys(data).filter((k) => k.startsWith('draft:')).length;
    if (drafts) parts.push(`${drafts} draf Writing`);
    const last = (data.history || []).reduce((m, e) => Math.max(m, e.date || 0), 0);
    if (last) parts.push(`sesi terakhir ${fmtDate(last)}`);
    return { data, summary: parts.join(', ') };
  }
  function applyImport(data) {
    Object.keys(localStorage).filter((k) => k.startsWith('toefl:') && k !== 'toefl:theme').forEach((k) => localStorage.removeItem(k));
    Object.entries(data).forEach(([k, v]) => store.set(k, v));
  }

  /* ───────── Analisis kelemahan per tipe soal ───────── */
  const accClass = (p) => (p >= 80 ? 'ok' : p >= 60 ? 'mid' : 'bad');
  function skillAnalysisHtml() {
    const st = skillStats();
    const weak = weakest(3, st);
    const totalLogged = Object.values(st).reduce((n, s) => n + s.t, 0);
    if (!totalLogged) {
      return `<div class="card" style="margin-bottom:16px"><h3>Analisis kelemahan per tipe soal</h3>
        <p class="muted" style="margin:0">Belum ada data. Kerjakan latihan atau simulasi Structure, Reading, atau Listening; setiap jawaban akan dikelompokkan per tipe soal di sini.</p></div>`;
    }
    const sectionBlock = (sec) => {
      const keys = Object.keys(SKILLS).filter((k) => SKILLS[k].sec === sec);
      const tried = keys.filter((k) => st[k]).sort((a, b) => st[a].recentAcc - st[b].recentAcc);
      const untried = keys.filter((k) => !st[k]);
      return `<div class="card flat">
        <h4 style="margin-bottom:10px">${SECTION_LABEL[sec]}</h4>
        ${tried.map((k) => { const s = st[k]; const enough = s.t >= MIN_ATTEMPTS; return `<div class="skill-row">
          <div class="skill-name">${esc(SKILLS[k].label)}</div>
          <div class="skill-bar ${enough ? accClass(s.recentAcc) : 'few'}"><span style="width:${Math.max(s.recentAcc, 3)}%"></span></div>
          <div class="skill-num" title="Akurasi ${Math.min(s.t, RECENT)} jawaban terakhir · total ${s.c}/${s.t}">${enough ? `${s.recentAcc}%` : '<span class="muted">sedikit</span>'} <span class="muted small">${s.c}/${s.t}</span></div>
          <button class="btn ghost sm" data-act="skill-practice:${k}">Latih</button></div>`; }).join('')}
        ${untried.length ? `<p class="muted small" style="margin:8px 0 0">Belum dicoba: ${untried.map((k) => esc(SKILLS[k].label)).join(', ')}</p>` : ''}
      </div>`;
    };
    return `<div class="card" style="margin-bottom:16px">
      <div class="row" style="margin-bottom:6px"><h3 style="margin:0">Analisis kelemahan per tipe soal</h3><span class="spacer"></span><span class="muted small">dari ${totalLogged} jawaban</span></div>
      ${weak.length ? `<div class="focus-list">
        <div class="eyebrow" style="margin-bottom:8px">Fokus berikutnya</div>
        ${weak.map(([k, s], idx) => `<div class="focus-item">
          <div class="row"><b>${idx + 1}. ${esc(SKILLS[k].label)}</b><span class="pill">${SECTION_LABEL[SKILLS[k].sec]}</span><span class="pill bad">${s.recentAcc}% benar</span><span class="spacer"></span>
            <button class="btn sm" data-act="skill-practice:${k}">Latihan tipe ini</button></div>
          <p class="small" style="margin:6px 0 0">${esc(SKILLS[k].tip)}</p></div>`).join('')}
      </div>` : `<p class="callout" style="margin:10px 0">${Object.values(st).some((s) => s.t >= MIN_ATTEMPTS) ? 'Tidak ada tipe soal dengan akurasi di bawah 80%. Pertahankan, dan coba tipe yang belum dikerjakan.' : `Kerjakan lebih banyak soal: tiap tipe dinilai setelah minimal ${MIN_ATTEMPTS} jawaban.`}</p>`}
      <div class="grid cols-3" style="margin-top:14px">${FT_ORDER.map(sectionBlock).join('')}</div>
      <p class="muted small" style="margin:12px 0 0">Persentase dihitung dari ${RECENT} jawaban terakhir per tipe, supaya kemajuanmu langsung terlihat. Angka kecil di sebelahnya adalah total benar/dijawab sepanjang waktu.</p>
    </div>`;
  }
  // Rincian per tipe untuk satu sesi (halaman hasil)
  function sessionSkillHtml() {
    const g = {};
    S.items.forEach((q, i) => {
      if (!q.skill || !SKILLS[q.skill] || (S.mode !== 'sim' && S.answers[i] === null)) return;
      const s = g[q.skill] || (g[q.skill] = { c: 0, t: 0 });
      s.t++; if (S.answers[i] === q.answer) s.c++;
    });
    const keys = Object.keys(g).sort((a, b) => g[a].c / g[a].t - g[b].c / g[b].t);
    if (keys.length < 2) return '';
    return `<div class="card" style="margin-bottom:18px"><h3>Per tipe soal</h3>
      ${keys.map((k) => { const s = g[k]; const p = pct(s.c, s.t); return `<div class="skill-row">
        <div class="skill-name">${esc(SKILLS[k].label)}</div>
        <div class="skill-bar ${accClass(p)}"><span style="width:${Math.max(p, 3)}%"></span></div>
        <div class="skill-num">${s.c}/${s.t}</div>
        ${s.c < s.t ? `<button class="btn ghost sm" data-act="skill-practice:${k}">Latih</button>` : '<span></span>'}</div>`; }).join('')}
      <p class="muted small" style="margin:10px 0 0">Analisis lengkap dari semua latihanmu ada di halaman <a href="#/progress">Progres</a>.</p></div>`;
  }

  /* ───────── View: Tes simulasi lengkap ───────── */
  function viewFullTest() {
    const plan = simListeningPlan();
    const nRead = Math.round(D.reading.reduce((n, p) => n + p.questions.length, 0) * Math.min(SIM_PASSAGES, D.reading.length) / D.reading.length);
    const info = {
      listening: { n: `±${plan.total} soal`, t: '±15 menit (mengikuti audio)', d: 'Part A, B, C. Audio otomatis sekali, pertanyaan dibacakan narator.' },
      structure: { n: '25 soal', t: `±${Math.round((25 * 37.5) / 60)} menit`, d: 'Sentence completion + error identification, berwaktu.' },
      reading: { n: `±${nRead} soal`, t: `±${Math.round(nRead * 66 / 60)} menit`, d: `${SIM_PASSAGES} passage acak, berwaktu.` }
    };
    const pastFull = store.get('history', []).filter((e) => e.section === 'full');

    // 1) Belum mulai: halaman pembuka
    if (!FT) {
      return { html: `
        <div class="page-head"><div class="eyebrow">Simulasi</div><h1>Tes Simulasi Lengkap</h1>
          <p>Tiga section berurutan seperti TOEFL ITP, lalu satu skor total dengan rentang perkiraan dan level CEFR. Siapkan headphone dan waktu sekitar <b>1 jam</b> tanpa gangguan.</p></div>
        <div class="grid cols-3" style="margin-bottom:18px">
          ${FT_ORDER.map((s, k) => `<div class="card option-card"><div class="eyebrow">Section ${k + 1}</div><h3 style="margin:0">${SECTION_LABEL[s]}</h3>
            <p>${info[s].d}</p><div class="row"><span class="pill">${info[s].n}</span><span class="pill">⏱ ${info[s].t}</span></div></div>`).join('')}
        </div>
        ${voiceTestHtml()}
        <div class="row" style="margin-bottom:24px">
          <button class="btn" data-act="start-full" ${TTS.supported ? '' : 'disabled'}>Mulai tes lengkap</button>
          ${TTS.supported ? '' : '<span class="warn-text">Browser ini tidak mendukung text-to-speech, jadi Section Listening tidak bisa dijalankan.</span>'}
        </div>
        ${pastFull.length ? `<div class="card"><h3>Riwayat tes lengkap</h3><div class="table-wrap"><table class="table">
          <tr><th>Waktu</th><th>Total</th><th>Listening</th><th>Structure</th><th>Reading</th><th>CEFR</th></tr>
          ${pastFull.slice(-10).reverse().map((e) => `<tr><td>${fmtDate(e.date)}</td><td><b>${e.score}</b> <span class="muted small">(${e.lo}–${e.hi})</span></td>
            ${FT_ORDER.map((s) => `<td>${e.parts[s].score}</td>`).join('')}<td>${cefr(e.score)}</td></tr>`).join('')}
        </table></div></div>` : ''}` };
    }

    // 2) Di antara section
    if (FT.stage < FT_ORDER.length) {
      const next = FT_ORDER[FT.stage];
      return { html: `
        <div class="page-head"><div class="eyebrow">Tes Simulasi Lengkap</div><h1>${FT.stage === 0 ? 'Siap?' : `Section ${FT.stage} selesai`}</h1></div>
        <div class="grid cols-3" style="margin-bottom:18px">
          ${FT_ORDER.map((s, k) => {
            const done = FT.sessions[s];
            return `<div class="card option-card" style="${k === FT.stage ? 'border-color:var(--accent)' : ''}">
              <div class="row"><div class="eyebrow">Section ${k + 1}</div><span class="spacer"></span>${done ? '<span class="pill ok">✓ selesai</span>' : k === FT.stage ? '<span class="pill accent">berikutnya</span>' : ''}</div>
              <h3 style="margin:0">${SECTION_LABEL[s]}</h3>
              <p>${done ? `${done.correct}/${done.items.length} benar` : info[s].d}</p>
              <div class="row"><span class="pill">${info[s].n}</span><span class="pill">⏱ ${info[s].t}</span></div></div>`;
          }).join('')}
        </div>
        <div class="callout" style="margin-bottom:18px">${next === 'listening'
          ? 'Section Listening berjalan otomatis: audio diputar sekali, pertanyaan dibacakan narator, dan ada jeda 12 detik untuk menjawab. Pakai headphone dan cek volume.'
          : `Section ${SECTION_LABEL[next]} memakai timer; jawaban otomatis dikumpulkan saat waktu habis. Kamu bisa berpindah-pindah soal di dalam section ini.`}
          Skor baru dihitung setelah ketiga section selesai.</div>
        <div class="row"><button class="btn" data-act="ft-next">Mulai Section ${FT.stage + 1}: ${SECTION_LABEL[next]}</button>
          <button class="btn ghost" data-act="ft-quit">${FT.confirmQuit ? 'Yakin berhenti? Klik lagi' : 'Berhenti'}</button></div>` };
    }

    // 3) Selesai: hasil akhir
    const R = FT.result;
    const ringP = Math.round(((R.score - 310) / (677 - 310)) * 100);
    return { html: `
      <div class="card" style="margin-bottom:18px">
        <div class="result-head">
          <div class="score-ring" style="--p:${ringP}"><div><div><b>${R.score}</b><span class="muted small">dari 677</span></div></div></div>
          <div style="flex:1;min-width:260px">
            <div class="eyebrow">Hasil tes simulasi lengkap</div>
            <h2>Perkiraan skor TOEFL ITP: ${R.score}</h2>
            <p>Rentang perkiraan <b>${R.lo}–${R.hi}</b> · level CEFR sekitar <b>${cefr(R.score)}</b></p>
            <div class="row"><span class="pill">${R.correct}/${R.total} benar (${pct(R.correct, R.total)}%)</span><span class="pill">⏱ ${fmtTime(R.secs)}</span></div>
          </div>
        </div>
      </div>
      <div class="grid cols-3" style="margin-bottom:18px">
        ${FT_ORDER.map((s, k) => { const p = R.parts[s]; return `<div class="card option-card">
          <div class="eyebrow">Section ${k + 1}</div><h3 style="margin:0">${SECTION_LABEL[s]}</h3>
          <div class="stat"><span class="num">${p.score}</span><span class="lbl">rentang ${p.lo}–${p.hi} · ${p.correct}/${p.total} benar</span></div>
          <div><button class="btn ghost sm" data-act="ft-review:${s}">Lihat pembahasan</button></div></div>`; }).join('')}
      </div>
      <div class="card" style="margin-bottom:18px">
        <h3>Cara membaca skor ini</h3>
        <ul class="tips">
          <li>Skor dihitung dengan mengubah persentase benar ke skala ujian asli, lalu memakai tabel konversi yang kurvanya meniru tabel latihan ITP. Ini <b>bukan</b> tabel resmi ETS.</li>
          <li><b>Rentang</b> muncul karena tes ini lebih pendek dari ujian asli (${R.total} vs 140 soal). Makin banyak tes yang kamu kerjakan, makin bisa dipercaya trennya.</li>
          <li>Batas CEFR untuk ITP: A2 ≥ 337, B1 ≥ 460, B2 ≥ 543, C1 ≥ 627.</li>
        </ul>
      </div>
      <div class="row"><button class="btn" data-act="start-full">Tes lagi</button><a class="btn ghost" href="#/progress">Lihat progres</a><a class="btn ghost" href="#/">Beranda</a></div>` };
  }

  /* ───────── Session starters ───────── */
  const qsOf = (list) => list.flatMap((a) => a.questions.map((q) => POOL[q.id]));
  // Susunan soal simulasi per section (dipakai simulasi tunggal dan tes lengkap)
  function buildSim(section) {
    if (section === 'structure') {
      // ITP: 40 soal / 25 menit → 37,5 detik per soal
      const items = shuffle([...D.structure, ...D.written].map((q) => POOL[q.id])).slice(0, 25);
      return { section, mode: 'sim', title: 'Simulasi Structure', items, secPerQ: 37.5 };
    }
    if (section === 'reading') {
      // ITP: 5 passage, 50 soal / 55 menit → 66 detik per soal. Urutan passage mengikuti bank soal.
      const ps = shuffle(D.reading).slice(0, SIM_PASSAGES).sort((a, b) => D.reading.indexOf(a) - D.reading.indexOf(b));
      return { section, mode: 'sim', title: 'Simulasi Reading', items: qsOf(ps), secPerQ: 66 };
    }
    // Listening: Part A → Part B → Part C, masing-masing dipilih acak
    const plan = simListeningPlan();
    const items = [
      ...shuffle(D.listeningA || []).slice(0, plan.a).map((a) => POOL[a.id]),
      ...qsOf(shuffle(audiosOfPart('B')).slice(0, plan.b)),
      ...qsOf(shuffle(audiosOfPart('C')).slice(0, plan.c))
    ];
    return { section: 'listening', mode: 'sim', title: 'Simulasi Listening (gaya ITP)', items };
  }

  function startStructure(type, mode) {
    if (mode === 'sim') return startSession(buildSim('structure'));
    const pool = type === 'completion' ? D.structure : type === 'error' ? D.written : [...D.structure, ...D.written];
    const title = { completion: 'Sentence Completion', error: 'Error Identification', mixed: 'Latihan campuran' }[type];
    startSession({ section: 'structure', mode, title, items: shuffle(pool.map((q) => POOL[q.id])) });
  }
  function startReading(pid, mode) {
    if (mode === 'sim') return startSession(buildSim('reading'));
    const p = findPassage(pid);
    startSession({ section: 'reading', mode, title: p.title, items: qsOf([p]) });
  }
  function startListening(aid, mode) {
    if (mode === 'sim') return startSession(buildSim('listening'));
    if (aid === 'A') {
      const items = shuffle(D.listeningA || []).slice(0, 10).map((a) => POOL[a.id]);
      return startSession({ section: 'listening', mode, title: 'Part A: Short Dialogues', items });
    }
    const a = findAudio(aid);
    startSession({ section: 'listening', mode, title: a.title, items: qsOf([a]) });
  }
  // Yang terakhir salah dulu, lalu yang belum pernah dicoba, lalu yang sudah benar
  function freshFirst(list) {
    const last = {};
    store.get('alog', []).forEach(([id, ok]) => { last[id] = ok; });
    const rank = (q) => (last[q.id] === 0 ? 0 : last[q.id] === undefined ? 1 : 2);
    return shuffle(list).sort((a, b) => rank(a) - rank(b));
  }
  function startReview(n = Infinity, task) {
    const order = { structure: 0, listening: 1, reading: 2 };
    const ids = mistakes().slice(0, n);
    if (!ids.length) return;
    const items = ids.map((id) => POOL[id]).sort((a, b) => order[a.section] - order[b.section] || (a.ctx?.id || '').localeCompare(b.ctx?.id || ''));
    startSession({ section: 'review', mode: 'practice', title: `Bank kesalahan (${items.length} soal)`, items, back: '#/', task });
  }
  function startSkill(skill, back, n = 10, task) {
    const sk = SKILLS[skill];
    if (!sk) return;
    const pool = freshFirst(Object.values(POOL).filter((q) => q.skill === skill));
    if (!pool.length) return;
    const order = { structure: 0, listening: 1, reading: 2 };
    const items = pool.slice(0, n).sort((a, b) => (order[a.section] - order[b.section]) || (a.ctx?.id || '').localeCompare(b.ctx?.id || ''));
    startSession({ section: sk.sec, mode: 'practice', title: `Latihan tipe: ${sk.label}`, items, back: back || '#/progress', task });
  }

  /* ───────── Events ───────── */
  app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const [act, arg] = el.dataset.act.split(':');
    switch (act) {
      case 'start-structure': return startStructure(arg, 'practice');
      case 'sim-structure': return startStructure('mixed', 'sim');
      case 'start-reading': return startReading(arg, 'practice');
      case 'sim-reading': return startReading(null, 'sim');
      case 'start-listening': return startListening(arg, 'practice');
      case 'start-listening-a': return startListening('A', 'practice');
      case 'sim-listening': return startListening(null, 'sim');
      case 'review-mistakes': return startReview();
      case 'task': return el.dataset.day === dayKey() ? startTask(+arg) : go('#/'); // halaman terbuka sejak kemarin: tampilkan rencana baru
      case 'goal-preset': document.getElementById('gTarget').value = arg; return updateNeed();
      case 'goal-remove': localStorage.removeItem('toefl:goal'); localStorage.removeItem('toefl:plan'); return go('#/');
      case 'skill-practice': return startSkill(arg, location.hash === '#/result' ? (S?.back || '#/progress') : location.hash || '#/');

      case 'start-full': FT = { stage: 0, sessions: {}, start: Date.now() }; return go('#/fulltest');
      case 'ft-next': if (FT && FT.stage < FT_ORDER.length) startFullTestSection(); return;
      case 'ft-quit': {
        if (!FT) return;
        if (!FT.confirmQuit) { FT.confirmQuit = true; return render(); }
        FT = null; return render();
      }
      case 'ft-review': if (FT && FT.sessions[arg]) { S = FT.sessions[arg]; S.onlyWrong = false; go('#/result'); } return;

      case 'choose': return S && choose(+arg);
      case 'next': return S && move(1);
      case 'prev': return S && move(-1);
      case 'skip': if (!S || S.mode === 'sim' || S.revealed[S.idx]) return; S.revealed[S.idx] = true; tickSession(); return render(true); // dilewati: tidak dihitung salah
      case 'goto': if (!S) return; S.idx = +arg; return render(true);
      case 'submit': {
        if (!S) return;
        const un = S.answers.filter((a) => a === null).length;
        if (S.mode === 'sim' && un && !S.confirmSubmit) { S.confirmSubmit = true; render(true); document.querySelector('.palette')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
        return finish();
      }
      case 'exit': {
        if (!S) return;
        // Di tes lengkap selalu minta konfirmasi, karena keluar membatalkan seluruh tes
        if (!S.confirmExit && (S.fullTest || S.answers.some((a) => a !== null))) { S.confirmExit = true; return render(true); }
        const back = S.back; const wasFull = S.fullTest; stopTimers(); S = null;
        if (wasFull) FT = null;
        return go(back);
      }
      case 'voice-test':
        if (TTS.playing && TTS.currentId === 'voice-test') TTS.stop(); else TTS.play('voice-test', VOICE_TEST, store.get('rate', 0.95), updateVoiceTest);
        return updateVoiceTest();
      case 'exam-resume': if (S && S.exam && S.phase[S.idx] === 'blocked') (S.blockedAt === 'talk' ? examTalk : examAsk)(S.idx); return;
      case 'play': {
        if (!S) return;
        if (TTS.playing && TTS.currentId === arg) { TTS.stop(); return updatePlayer(); }
        if (S.mode === 'sim' && (S.plays[arg] || 0) >= 1) return;
        S.plays[arg] = (S.plays[arg] || 0) + 1;
        TTS.play(arg, findAudio(arg).script, store.get('rate', 0.95), updatePlayer);
        return;
      }
      case 'retry': {
        const cfg = { ...S.cfg };
        if (cfg.section === 'vocab') return vocabQuiz(/belum/.test(cfg.title));
        if (cfg.fullTest) return startSession(buildSim(cfg.section)); // dari tes lengkap: ulangi section itu saja, soal baru
        return startSession(cfg);
      }

      case 'vtab': V.tab = arg; return render();
      case 'flip': V.flipped = !V.flipped; return render();
      case 'vnext': V.i = (V.i + 1) % vocabDeck().length; V.flipped = false; return render();
      case 'vprev': { const n = vocabDeck().length; V.i = (V.i - 1 + n) % n; V.flipped = false; return render(); }
      case 'vknown': case 'vunknown': {
        const deck = vocabDeck(); const v = deck[V.i]; if (!v) return;
        const k = knownWords(); act === 'vknown' ? k.add(v.w) : k.delete(v.w); store.set('known', [...k]);
        srsRate(v.w, act === 'vknown'); tickTask('vocab:');
        V.flipped = false;
        if (V.deck !== 'due') V.i = (V.i + 1) % deck.length; // di dek ulasan, kartu yang dinilai keluar dari dek
        addDay();
        return render();
      }
      case 'vsay': { const v = vocabDeck()[V.i]; if (v) TTS.say(v.w + '. ' + v.ex); return; }
      case 'vdeck': V.deck = arg; V.i = 0; V.flipped = false; return render();
      case 'vquiz': return vocabQuiz(arg === 'unknown');

      case 'wopen': {
        W.id = arg; W.checks = {}; W.confirmClear = false;
        pauseWriteTimer(); W.left = D.writing.find((x) => x.id === arg).minutes * 60;
        render(); return window.scrollTo(0, 0);
      }
      case 'wback': pauseWriteTimer(); W.id = null; return render();
      case 'wtoggle': {
        if (W.running) { pauseWriteTimer(); return updateWriteTimer(); }
        if (W.left <= 0) return;
        W.running = true;
        W.timer = setInterval(() => {
          W.left--; updateWriteTimer();
          if (W.left <= 0) { pauseWriteTimer(); updateWriteTimer(); const m = document.getElementById('wmsg'); if (m) m.innerHTML = '<b>Waktu habis!</b> Selesaikan kalimat terakhirmu, lalu cek checklist.'; }
        }, 1000);
        document.getElementById('editor')?.focus();
        return updateWriteTimer();
      }
      case 'wreset': pauseWriteTimer(); W.left = D.writing.find((x) => x.id === W.id).minutes * 60; return updateWriteTimer();
      case 'wclear': {
        if (!W.confirmClear) { W.confirmClear = true; return render(); }
        store.set('draft:' + W.id, ''); W.confirmClear = false; return render();
      }
      case 'wfinish': {
        const w = D.writing.find((x) => x.id === W.id);
        const text = document.getElementById('editor').value;
        const words = wordCount(text);
        const msg = document.getElementById('wmsg');
        if (words < 20) { msg.innerHTML = '<span class="warn-text">Tulis minimal 20 kata dulu sebelum menyimpan.</span>'; return; }
        pauseWriteTimer(); updateWriteTimer();
        const checked = Object.values(W.checks).filter(Boolean).length;
        addHistory({ section: 'writing', title: w.title, words, checks: checked, date: Date.now() });
        msg.innerHTML = `✓ Tersimpan: <b>${words} kata</b>, ${checked}/6 poin checklist terpenuhi. ${words < w.target ? `Coba capai ${w.target} kata di latihan berikutnya.` : 'Target kata tercapai!'}`;
        return;
      }

      case 'export': {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(exportData(), null, 2)], { type: 'application/json' }));
        a.download = `toefl-progress-${dayKey()}.json`; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        return;
      }
      case 'import-confirm': {
        if (!importPending) return;
        applyImport(importPending.data);
        importMsg = { ok: true, text: `✓ Progres dari ${esc(importPending.name)} berhasil diimpor.` };
        importPending = null; render(true); return showImportBox();
      }
      case 'import-cancel': importPending = null; importMsg = null; return render();
      case 'reset': {
        if (!resetConfirm) { resetConfirm = true; return render(); }
        Object.keys(localStorage).filter((k) => k.startsWith('toefl:') && k !== 'toefl:theme').forEach((k) => localStorage.removeItem(k));
        resetConfirm = false; return render();
      }
    }
  });
  function addDay() { const d = new Set(store.get('days', [])); d.add(dayKey()); store.set('days', [...d]); }

  app.addEventListener('change', (e) => {
    const el = e.target.closest('[data-change]');
    if (!el) return;
    const [act, arg] = el.dataset.change.split(':');
    if (act === 'rate') store.set('rate', parseFloat(el.value));
    if (act === 'only-wrong' && S) { S.onlyWrong = el.checked; render(); }
    if (act === 'wcheck') W.checks[arg] = el.checked;
    if (act === 'import') {
      const file = el.files && el.files[0];
      el.value = ''; // file yang sama bisa dipilih lagi
      if (!file) return;
      file.text().then((text) => {
        try { importPending = { name: file.name, ...parseImport(text) }; importMsg = null; }
        catch (err) { importPending = null; importMsg = { ok: false, text: `Impor gagal: ${esc(err.message)}` }; }
        render(true); showImportBox();
      });
    }
  });

  app.addEventListener('submit', (e) => { e.preventDefault(); if (e.target.dataset.form === 'goal') saveGoal(e.target); });
  app.addEventListener('input', (e) => {
    if (e.target.dataset.input === 'target') return updateNeed();
    if (e.target.dataset.input !== 'draft' || !W.id) return;
    const text = e.target.value;
    store.set('draft:' + W.id, text);
    const w = D.writing.find((x) => x.id === W.id);
    const c = document.getElementById('wcount');
    if (c) { c.textContent = `${wordCount(text)} / ${w.target} kata`; c.className = 'pill ' + (wordCount(text) >= w.target ? 'ok' : ''); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'textarea' || tag === 'input' || tag === 'select') return;
    const r = currentRoute();
    if (r === 'quiz' && S && !S.done) {
      const k = e.key.toLowerCase();
      const map = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
      if (k in map && map[k] < S.items[S.idx].options.length) { e.preventDefault(); return choose(map[k]); }
      if (k === 'enter' && tag !== 'button') {
        e.preventDefault();
        if (S.mode === 'sim') return move(1);
        if (S.revealed[S.idx]) return S.idx === S.items.length - 1 ? finish() : move(1);
      }
      if (S.mode === 'sim' && k === 'arrowright') return move(1);
      if (S.mode === 'sim' && k === 'arrowleft') return move(-1);
    }
    if (r === 'vocab' && V.tab === 'cards' && vocabDeck().length) {
      const click = (act) => app.querySelector(`[data-act="${act}"]`)?.click();
      if (e.key === ' ') { e.preventDefault(); click('flip'); }
      else if (e.key === 'ArrowRight') click('vnext');
      else if (e.key === 'ArrowLeft') click('vprev');
      else if (e.key.toLowerCase() === 'k') click('vknown');
      else if (e.key.toLowerCase() === 'u') click('vunknown');
    }
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    store.set('theme', t);
  });

  /* ───────── PWA: bisa dipasang dan dibuka offline ───────── */
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
  let installEvt = null;
  const installBtn = document.getElementById('installBtn');
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; if (installBtn) installBtn.hidden = false; });
  window.addEventListener('appinstalled', () => { installEvt = null; if (installBtn) installBtn.hidden = true; });
  installBtn?.addEventListener('click', async () => {
    if (!installEvt) return;
    installEvt.prompt();
    await installEvt.userChoice.catch(() => {});
    installEvt = null; installBtn.hidden = true;
  });

  render();
})();
