# Terjemah Suara — Penerjemah Percakapan Dua Arah

Webapp (PWA) untuk ngobrol dua bahasa: tekan tombol Bahasa Indonesia atau English, bicara, lalu terjemahannya muncul dan dibacakan. Memakai Web Speech API bawaan browser untuk mendengar & membaca, dan penyedia terjemahan yang kamu pilih sendiri.

> **Prototipe — batasan jujur**
> - **Pengenalan suara gratis, tapi tergantung browser.** Paling stabil di Google Chrome (Android & desktop). Di Chrome, rekaman suaramu dikirim ke server Google untuk dikenali (butuh internet). Firefox belum mendukung; Safari/iOS dukungannya terbatas dan bisa berubah.
> - **Terjemahan otomatis butuh API.** Pilih (a) kunci API milikmu sendiri (OpenAI/kompatibel, Gemini) — biaya ditanggung akunmu; atau (b) mode gratis "Salin ke Google Translate" yang membuka tab Google Translate, hasilnya tidak dibacakan otomatis.
> - Kunci API disimpan di localStorage browser dan dipanggil langsung dari browser. Aman untuk pemakaian pribadi di HP sendiri; JANGAN dipasang untuk publik dengan kunci milikmu.
> - Beberapa penyedia memblok panggilan langsung dari browser (CORS). OpenAI, OpenRouter, Groq, Gemini umumnya bisa; kalau gagal, pesan error tampil dan ada tautan cadangan ke Google Translate.
> - Suara pembaca (speechSynthesis) tergantung suara yang terpasang di perangkat.
> - Mikrofon hanya jalan di HTTPS atau localhost. Offline: tampilan bisa dibuka, tapi pengenalan suara & terjemahan tetap butuh internet.

## Fitur
- Dua tombol besar: Indonesia (id-ID) dan English (en-US)
- Terjemahan dua arah, gelembung percakapan kiri-kanan
- Hasil dibacakan otomatis (bisa dimatikan), tombol putar ulang & salin
- Penyedia: API kompatibel OpenAI (termasuk server lokal Ollama/LM Studio), Gemini, atau Google Translate
- Ketik manual bila suara tidak tersedia
- PWA: bisa di-install ke layar utama, mode gelap mengikuti sistem
- Pratinjau dengan contoh percakapan: `index.html?demo`

## Cara menjalankan
1. Unggah folder ke hosting HTTPS gratis (GitHub Pages / Netlify), atau uji lokal: `python3 -m http.server` lalu buka `http://localhost:8000`.
2. Buka di Chrome, izinkan mikrofon.
3. Klik ⚙, pilih penyedia. Untuk Gemini: buat kunci di aistudio.google.com › Get API key. Untuk OpenAI: platform.openai.com › API keys.
4. Tekan tombol bahasa orang yang berbicara, bicara, tunggu hasilnya.
5. Install: menu Chrome › Tambahkan ke layar utama.

## Struktur folder
```
index.html            tampilan + dialog pengaturan
style.css             token warna & komponen
app.js                pengenalan suara, terjemahan, pembacaan, pengaturan
sw.js                 cache offline tampilan
manifest.webmanifest  PWA
ikon.svg              ikon
```

## Ubah brand/warna
`--utama` (tombol Indonesia), `--aksen` (tombol English) dan palet di `:root` `style.css`. Detail di `DESIGN.md`. Tambah bahasa: lihat skill `ubah-translate-suara`.

## Ubah pakai Claude
- **Claude Code / Claude Desktop:** buka folder paket, skill `.claude/skills/ubah-translate-suara` terbaca otomatis.
- **claude.ai:** unggah ZIP skill (tombol "Unduh Skill" di malikisaputra.biz.id/kode) lewat Customize › Skills › "+" › Create skill › Upload a skill (folder skill sebagai akar ZIP). Syarat: "Code execution and file creation" aktif di Settings › Capabilities (Free/Pro/Max); di Team/Enterprise diatur Owner. Sumber: support.claude.com/en/articles/12512180 (dicek 6 Nov 2026).

## Mau hasil lebih maksimal?
- impeccable — https://github.com/pbakaus/impeccable (Apache-2.0, dicek 6 Nov 2026)
- ui-ux-pro-max — https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (MIT menurut GitHub API, dicek 6 Nov 2026)

## Lisensi
Lisensi Nonkomersial Maliki Studio (kredit wajib, dilarang dijual) (lihat `LICENSE`).

Dibuat oleh Maliki Studio — malikisaputra.biz.id, follow TikTok/IG @malikisaputra

<!-- panduan-ai-maliki -->
## Ubah sendiri sesuai kebutuhanmu pakai AI

Kamu tidak perlu jago coding. Template ini sudah disiapkan supaya mudah diubah AI: ada **AGENTS.md** (aturan proyek untuk AI), **DESIGN.md** (gaya desain), dan skill Claude di folder `.claude/skills/`. Pilih salah satu cara di bawah.

### Cara 1: ChatGPT, Claude, atau Gemini di browser (paling gampang, gratis)
1. Unduh ZIP template ini, lalu ekstrak.
2. Buka chatgpt.com, claude.ai, atau gemini.google.com.
3. Unggah berkas yang mau diubah (biasanya `index.html`, `style.css`, `app.js`, atau berkas data). Unggah juga `AGENTS.md` dan `DESIGN.md` (kalau ada) biar AI paham aturannya. ChatGPT juga bisa menerima ZIP utuh.
4. Tulis permintaanmu (contoh di bawah), lalu minta: "Kirim ulang berkas yang diubah secara utuh."
5. Ganti berkas lama dengan hasil dari AI, lalu buka `index.html` di browser untuk cek.

### Cara 2: Claude Code (paling rapi untuk perubahan besar)
1. Pasang Claude Code (lihat claude.com/claude-code), atau pakai aplikasi Claude Desktop tab Code.
2. Buka folder template ini, lalu jalankan `claude` di terminal folder itu.
3. Tulis permintaanmu. Kalau ada folder `.claude/skills/ubah-…`, Claude Code otomatis memakainya, jadi hasilnya tetap mengikuti desain aslinya.

### Cara 3: Codex (OpenAI)
1. Pasang Codex CLI atau pakai Codex di aplikasi ChatGPT.
2. Buka folder template, jalankan `codex`. Codex otomatis membaca `AGENTS.md`.
3. Tulis permintaanmu, cek perubahannya, lalu setujui.

### Cara 4: Google Antigravity atau Gemini CLI (gratis)
1. Antigravity: buka aplikasinya, pilih **Open Folder** ke folder template ini, lalu tulis permintaan di panel agen.
2. Gemini CLI: jalankan `gemini` di folder template.
3. Di awal, tulis: "Baca AGENTS.md dan DESIGN.md dulu sebelum mengubah apa pun."

### Contoh permintaan yang bisa langsung kamu pakai
- "Ganti nama, logo teks, dan warna utama jadi hijau tua sesuai usahaku: [nama usaha]."
- "Tambahkan kolom [nama kolom] di formulir dan tampilkan di daftar."
- "Ubah semua data contoh jadi data usahaku: [tempel datanya]."
- "Tambahkan halaman/menu baru untuk [kebutuhan], gaya desainnya sama dengan yang sudah ada."
- "Jelaskan dulu cara kerja aplikasi ini dengan bahasa sederhana, baru ubah [bagian]."

### Tips biar hasilnya bagus
- Satu permintaan = satu perubahan. Cek dulu hasilnya, baru minta yang berikutnya.
- Simpan salinan folder asli sebelum mengubah, jadi bisa balik kalau ada yang rusak.
- Kalau ada error, salin pesan errornya (klik kanan > Inspect > Console) lalu tempel ke AI.
- Data aplikasi tersimpan di browser (localStorage). Backup dulu sebelum ganti versi.
- Jangan hapus kredit "Template oleh @malikisaputra", dan template ini **tidak boleh diperjualbelikan** tanpa izin. Mau menjual atau kerja sama? Diskusikan dulu dengan kreatornya (@malikisaputra).

Masih bingung? Komen di TikTok/IG **@malikisaputra**, nanti aku bantu.
