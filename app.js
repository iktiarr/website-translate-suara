/* kredit-maliki: Template oleh Maliki Saputra (@malikisaputra) — https://malikisaputra.biz.id. Lisensi Nonkomersial Maliki Studio: wajib kredit, dilarang dijual (lihat LICENSE). */
(function () {
  'use strict';
  const KUNCI = 'terjemah-suara-v1';
  const BAHASA = { id: { kode: 'id-ID', nama: 'Indonesia' }, en: { kode: 'en-US', nama: 'English' } };
  const bawaan = { penyedia: 'google', oaUrl: 'https://api.openai.com/v1', oaModel: 'gpt-4o-mini', oaKey: '', gmModel: 'gemini-2.0-flash', gmKey: '', bacakan: true };
  const $ = (s) => document.querySelector(s);
  let A = muat();
  let rec = null, aktif = null;

  function muat() { try { return Object.assign({}, bawaan, JSON.parse(localStorage.getItem(KUNCI) || '{}')); } catch (e) { return { ...bawaan }; } }
  function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify(A)); } catch (e) { /* mode privat */ } }
  function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('tampil'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('tampil'), 2600); }
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lawan = (b) => (b === 'id' ? 'en' : 'id');
  const NAMA_PENYEDIA = { google: 'Salin ke Google Translate (gratis)', openai: 'API kompatibel OpenAI', gemini: 'Google Gemini API' };

  function labelPenyedia() { const el = $('#labelPenyedia'); if (el) el.textContent = NAMA_PENYEDIA[A.penyedia]; }

  // ---------- Terjemahan ----------
  function prompt(teks, dari) {
    return `Terjemahkan teks percakapan berikut dari ${BAHASA[dari].nama} ke ${BAHASA[lawan(dari)].nama}. Jawab HANYA dengan hasil terjemahan, tanpa penjelasan.\n\n${teks}`;
  }
  async function terjemah(teks, dari) {
    if (A.penyedia === 'openai') {
      if (!A.oaKey && !/localhost|127\.0\.0\.1/.test(A.oaUrl)) throw new Error('Kunci API OpenAI belum diisi (⚙).');
      const r = await fetch(A.oaUrl.replace(/\/$/, '') + '/chat/completions', {
        method: 'POST',
        headers: { 'content-type': 'application/json', ...(A.oaKey ? { authorization: 'Bearer ' + A.oaKey } : {}) },
        body: JSON.stringify({ model: A.oaModel, temperature: 0.2, messages: [{ role: 'user', content: prompt(teks, dari) }] })
      });
      if (!r.ok) throw new Error('API ' + r.status + ': ' + (await r.text()).slice(0, 140));
      const j = await r.json();
      return j.choices[0].message.content.trim();
    }
    if (A.penyedia === 'gemini') {
      if (!A.gmKey) throw new Error('Kunci API Gemini belum diisi (⚙).');
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(A.gmModel)}:generateContent`;
      const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': A.gmKey },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt(teks, dari) }] }], generationConfig: { temperature: 0.2 } }) });
      if (!r.ok) throw new Error('Gemini ' + r.status + ': ' + (await r.text()).slice(0, 140));
      const j = await r.json();
      return j.candidates[0].content.parts.map((p) => p.text).join('').trim();
    }
    return null; // mode google: tidak ada hasil otomatis
  }
  function urlGoogle(teks, dari) {
    return `https://translate.google.com/?sl=${dari}&tl=${lawan(dari)}&op=translate&text=${encodeURIComponent(teks)}`;
  }

  function bacakan(teks, bahasa) {
    if (!('speechSynthesis' in window) || !teks) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = BAHASA[bahasa].kode;
    const suara = speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith(BAHASA[bahasa].kode.slice(0, 2)));
    if (suara) u.voice = suara;
    speechSynthesis.speak(u);
  }

  async function proses(teks, dari) {
    teks = teks.trim();
    if (!teks) return;
    $('#kosong') && $('#kosong').remove();
    const el = document.createElement('div');
    el.className = 'gel ' + dari;
    el.innerHTML = `<div class="asal">${esc(BAHASA[dari].nama)}: ${esc(teks)}</div><div class="hasil">…</div><div class="meta"></div>`;
    $('#log').appendChild(el); el.scrollIntoView({ behavior: 'smooth', block: 'end' });
    const hasil = el.querySelector('.hasil'), meta = el.querySelector('.meta');
    try {
      const t = await terjemah(teks, dari);
      if (t === null) {
        hasil.textContent = 'Buka Google Translate untuk melihat terjemahan.';
        meta.innerHTML = `<a href="${urlGoogle(teks, dari)}" target="_blank" rel="noopener">Buka Google Translate ↗</a><button data-salin>Salin teks</button>`;
        meta.querySelector('[data-salin]').onclick = () => navigator.clipboard.writeText(teks).then(() => toast('Teks disalin'));
      } else {
        hasil.textContent = t;
        meta.innerHTML = `<button data-ulang>🔊 Putar</button><button data-salin>Salin</button>`;
        meta.querySelector('[data-ulang]').onclick = () => bacakan(t, lawan(dari));
        meta.querySelector('[data-salin]').onclick = () => navigator.clipboard.writeText(t).then(() => toast('Hasil disalin'));
        if (A.bacakan) bacakan(t, lawan(dari));
      }
    } catch (e) {
      hasil.textContent = 'Gagal menerjemahkan.';
      meta.innerHTML = `<span style="font-size:12px;color:var(--redup)">${esc(e.message)}</span><a href="${urlGoogle(teks, dari)}" target="_blank" rel="noopener">Coba di Google Translate ↗</a>`;
    }
  }

  // ---------- Pengenalan suara ----------
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function cekDukungan() {
    const p = $('#peringatan'), pesan = [];
    if (!SR) pesan.push('Browser ini tidak mendukung pengenalan suara (Web Speech API). Pakai Chrome di Android/desktop, atau ketik teks di bawah.');
    if (!window.isSecureContext) pesan.push('Mikrofon hanya jalan di HTTPS atau localhost.');
    if (pesan.length) { p.hidden = false; p.textContent = pesan.join(' '); }
    if (!SR) document.querySelectorAll('.mik').forEach((b) => (b.disabled = true));
  }
  function mulai(bahasa) {
    if (!SR) return;
    if (rec) { rec.stop(); if (aktif === bahasa) return; }
    speechSynthesis && speechSynthesis.cancel();
    rec = new SR();
    rec.lang = BAHASA[bahasa].kode; rec.interimResults = false; rec.maxAlternatives = 1; rec.continuous = false;
    aktif = bahasa;
    const btn = document.querySelector(`.mik[data-bahasa="${bahasa}"]`);
    btn.setAttribute('aria-pressed', 'true');
    rec.onresult = (e) => proses(e.results[0][0].transcript, bahasa);
    rec.onerror = (e) => toast(e.error === 'not-allowed' ? 'Izin mikrofon ditolak.' : e.error === 'no-speech' ? 'Tidak terdengar suara.' : 'Galat suara: ' + e.error);
    rec.onend = () => { btn.setAttribute('aria-pressed', 'false'); rec = null; aktif = null; };
    try { rec.start(); } catch (e) { toast('Tidak bisa mulai merekam.'); }
  }

  // ---------- Pengaturan ----------
  function bukaAtur() {
    const f = $('#formAtur');
    f.penyedia.value = A.penyedia;
    ['oaUrl', 'oaModel', 'oaKey', 'gmModel', 'gmKey'].forEach((k) => (f[k].value = A[k]));
    f.bacakan.checked = A.bacakan;
    tampilGrup(); $('#dlgAtur').showModal();
  }
  function tampilGrup() {
    const v = $('#formAtur').penyedia.value;
    $('#grupOpenai').hidden = v !== 'openai'; $('#grupGemini').hidden = v !== 'gemini';
  }

  function ikat() {
    document.querySelectorAll('.mik').forEach((b) => b.addEventListener('click', () => mulai(b.dataset.bahasa)));
    $('#btnAtur').onclick = bukaAtur;
    $('#formAtur').addEventListener('change', tampilGrup);
    $('#dlgAtur').addEventListener('close', () => {
      if ($('#dlgAtur').returnValue !== 'simpan') return;
      const f = $('#formAtur');
      A.penyedia = f.penyedia.value;
      ['oaUrl', 'oaModel', 'oaKey', 'gmModel', 'gmKey'].forEach((k) => (A[k] = f[k].value.trim() || bawaan[k]));
      A.bacakan = f.bacakan.checked; simpan(); labelPenyedia(); toast('Pengaturan disimpan');
    });
    const kirim = () => { const i = $('#teksManual'); proses(i.value, $('#arahManual').value); i.value = ''; };
    $('#formKetik').addEventListener('submit', (e) => { e.preventDefault(); kirim(); });
  }

  function demo() { // contoh tampilan untuk pratinjau (?demo), bukan hasil API
    $('#kosong') && $('#kosong').remove();
    [['id', 'Permisi, stasiun kereta terdekat di mana ya?', 'Excuse me, where is the nearest train station?'],
     ['en', 'Go straight two blocks, then turn left.', 'Jalan lurus dua blok, lalu belok kiri.'],
     ['id', 'Terima kasih banyak!', 'Thank you so much!']].forEach(([b, a, h], i) => {
      const el = document.createElement('div');
      el.className = 'gel ' + b; el.style.animationDelay = i * 120 + 'ms';
      el.innerHTML = `<div class="asal">${BAHASA[b].nama}: ${esc(a)}</div><div class="hasil">${esc(h)}</div><div class="meta"><button>🔊 Putar</button><button>Salin</button></div>`;
      $('#log').appendChild(el);
    });
  }

  cekDukungan(); labelPenyedia(); ikat();
  if (/[?&]demo/.test(location.search)) demo();
  if ('speechSynthesis' in window) speechSynthesis.getVoices();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
