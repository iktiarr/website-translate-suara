# AGENTS.md — Terjemah Suara
Panduan lengkap: `.claude/skills/ubah-translate-suara/SKILL.md`. Desain: `DESIGN.md`.

- PWA statis: `index.html`, `style.css`, `app.js` (IIFE), `sw.js`, `manifest.webmanifest`. Tanpa build tool.
- SpeechRecognition (`id-ID`/`en-US`) + speechSynthesis; terjemahan di `terjemah()` (openai-kompatibel, gemini, atau tautan Google Translate).
- Pengaturan & kunci API di localStorage `terjemah-suara-v1`; jangan pernah tulis kunci di kode.
- Berkas baru → `BERKAS` di `sw.js` + naikkan `CACHE` + `meta.json` berkas.
- Jaga banner prototipe, kontras, aria, fokus, reduced-motion, responsif.

<!-- kredit-maliki -->
## Kredit (jangan dihapus)
Jangan menghapus kredit `kredit-maliki`.
