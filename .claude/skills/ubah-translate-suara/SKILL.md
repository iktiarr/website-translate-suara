---
name: ubah-translate-suara
description: Pakai saat pengguna ingin mengubah atau menambah bahasa, penyedia terjemahan, warna, tombol, atau perilaku suara di aplikasi Terjemah Suara (PWA Web Speech API).
---
# Ubah Terjemah Suara

## Peta berkas
- `index.html` — header, banner prototipe, `#log` percakapan, input ketik, dua tombol `.mik[data-bahasa]`, `<dialog id="dlgAtur">` pengaturan penyedia, kredit.
- `style.css` — token `:root` (`--utama`, `--aksen`, `--latar`, `--panel`, `--teks`, `--redup`, `--garis`, `--r`), mode gelap via `prefers-color-scheme`, komponen.
- `app.js` (IIFE) — `BAHASA` (kode BCP-47), `bawaan` (pengaturan), `muat/simpan` (localStorage `terjemah-suara-v1`), `terjemah()` per penyedia, `urlGoogle()`, `bacakan()`, `proses()` (gelembung), `mulai()` (SpeechRecognition), `bukaAtur/ikat`, `demo()`.
- `sw.js` — cache tampilan (`BERKAS`, `CACHE`; naikkan versi tiap berkas berubah). `manifest.webmanifest`, `ikon.svg`.
- `DESIGN.md` — token & komponen.

## Cara menambah
- **Bahasa baru (mis. Jepang)**: tambah `ja: {kode:'ja-JP', nama:'Jepang'}` di `BAHASA`; ubah `lawan()` menjadi pasangan yang dipilih (tambah `<select>` bahasa A/B), tambah tombol `.mik[data-bahasa="ja"]`, opsi di `#arahManual`.
- **Penyedia baru**: radio di dialog + grup input, field di `bawaan`, cabang di `terjemah()`. Kunci API hanya di localStorage; jangan pernah ditulis di kode.
- **Field pengaturan**: tambah ke `bawaan` (otomatis jadi migrasi karena `Object.assign`), form, dan daftar kunci di `bukaAtur` + handler `close`.

## Aturan aman
- Jangan menyematkan kunci API di kode atau repo. Jangan hapus data localStorage pengguna; field baru lewat `bawaan`.
- Jaga banner prototipe jujur (suara gratis di Chrome, terjemahan butuh API).
- Tanpa build tool. Jaga kontras teks putih di tombol, label/aria, fokus terlihat, target ≥44px, `prefers-reduced-motion`, responsif 390–1280px. Baca `DESIGN.md`.
- Uji di Chrome HP & desktop (HTTPS/localhost), konsol bersih; `node --check app.js`.

## Contoh permintaan
1. **"Ganti warna jadi hijau tosca"** → `--utama: #0d9488` di style.css, `theme_color` manifest.
2. **"Tambah bahasa Arab"** → lihat "Bahasa baru"; kode `ar-SA`, pertimbangkan `dir="rtl"` di gelembung.
3. **"Pakai DeepL"** → penyedia baru; catatan: DeepL API memblok CORS, butuh proxy server kecil.
4. **"Simpan riwayat percakapan"** → simpan array gelembung ke localStorage kunci baru, tombol Hapus riwayat.
5. **"Mode mendengar terus"** → `rec.continuous = true`, `interimResults = true`, proses hanya `isFinal`.
6. **"Matikan suara pembaca bawaan"** → `bacakan: false` di `bawaan`.

<!-- kredit-maliki -->
## Kredit (jangan dihapus)
Jangan menghapus kredit `kredit-maliki`.
