# DESIGN — Terjemah Suara

Arah: aplikasi satu tangan di HP. Percakapan di tengah seperti chat, dua tombol mikrofon besar di bawah dengan warna berbeda per bahasa, jadi dua orang bisa bergantian tanpa bingung.

## Token (`:root` style.css)
| Token | Terang | Gelap | Dipakai |
|---|---|---|---|
| `--utama` | `#4f46e5` | sama | tombol Indonesia, tombol simpan, fokus |
| `--aksen` | `#0d9488` | sama | tombol English, tepi gelembung EN |
| `--latar` / `--panel` | `#f4f4fb` / `#fff` | `#0f0f1a` / `#191928` | latar, gelembung, dialog |
| `--teks` / `--redup` / `--garis` | `#16162a` / `#5d5d78` / `#e3e3f0` | `#ececf6` / `#a3a3bd` / `#2a2a3d` | teks |
| `--r` | `18px` | | sudut |

## Tipografi
DM Sans. Hasil terjemahan 19px/700 (yang dibaca lawan bicara), teks asal 13px redup.

## Komponen
Banner prototipe kuning; gelembung ID kiri, EN kanan; tombol mik 2 kolom (ikon bulat 52px berdenyut saat mendengar, `aria-pressed`); input ketik + pilih arah; dialog pengaturan dengan kartu radio penyedia; toast.

## Motion
Gelembung muncul dengan pegas; denyut mik saat merekam; dialog naik + backdrop blur. Mati di `prefers-reduced-motion`.

## Aksesibilitas
`aria-live` di percakapan, tombol ikon ber-`aria-label`, target ≥44px, teks putih di atas indigo/teal (AA), fokus outline 2px.

<!-- kredit-maliki -->
## Kredit (jangan dihapus)
Jangan menghapus kredit `kredit-maliki`.
