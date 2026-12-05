# Birthday Keepsake Zine — 6 Desember 2026

Website ucapan ulang tahun interaktif bergaya *analog keepsake zine* (amplop pos pembuka, 35mm contact sheet, video viewfinder, surat bergaris, kue ulang tahun SVG + harapan, tiket agenda kencan, dan pemutar lagu *Monokrom — Tulus*).

## Struktur Folder
- `index.html` — Struktur halaman utama
- `style.css` — Tema editorial hangat (*archival paper*, *deep plum*, & aksen *gold*)
- `script.js` — Semua isi teks, foto, video, musik, dan interaktivitas (bagian `CONFIG`)
- `assets/` — Folder untuk menaruh file foto (`.jpg`/`.png`) atau lagu (`.mp3`)

## Cara Edit Konten
1. Taruh foto kalian (jika ada) ke folder `assets/`, lalu isi `fotoCover` atau `fotoUrl` di `script.js` (contoh: `"assets/foto-1.jpg"`).
2. Musik latar sudah terpasang langsung ke `assets/monokrom.mp3` (*Monokrom — Tulus*) dan otomatis diputar saat amplop dibuka.
3. Ubah teks surat atau agenda tiket di bagian `CONFIG` pada `script.js`.
4. Buka `index.html` di browser untuk melihat hasilnya.
