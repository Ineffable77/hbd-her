# 🎂 Birthday Web - Panduan Kustomisasi

## Struktur Folder
```
birthday-web/
├── index.html
├── style/
│   └── main.css
├── script/
│   └── main.js
├── img/
│   ├── manusia.jpg        ← foto profil utama (ganti ini)
│   ├── hat.svg
│   ├── ballon1.svg
│   ├── ballon2.svg
│   ├── ballon3.svg
│   ├── photo1.svg         ← ganti dengan foto asli (.jpg/.png)
│   ├── photo2.svg
│   ├── photo3.svg
│   ├── photo4.svg
│   └── photo5.svg
└── music/
    └── hbd.mpeg           ← file musik background
```

## Yang Perlu Diganti

### 1. Nama & teks ucapan (index.html)
- `<span id="name">Intann</span>` → ganti "Intann" dengan nama orangnya
- Teks di dalam `.hbd-chatbox` → isi dengan pesan aslimu
- `<h5 id="wishText">Bismillah traktiran ehe</h5>` → ganti dengan wishnya
- Caption foto di `.photo-caption` → isi sesuai momen di foto

### 2. Foto (img/)
- Ganti `photo1.svg` s.d. `photo5.svg` dengan foto asli format `.jpg` atau `.png`
- Update src di index.html: `src="./img/photo1.jpg"` dst.
- Ukuran ideal: foto landscape/portrait bebas, akan di-crop otomatis

### 3. Font warna bisa diubah di main.css
- Warna utama: `#ff69b4` (pink)
- Background: `#0a0a12` (gelap)

## Fitur Baru yang Ditambahkan
✅ Galeri 5 foto - muncul satu per satu dengan efek zoom out + polaroid tilt
✅ Particle background - bintang-bintang kecil bergerak di belakang
✅ Wave emoji animasi di greeting
✅ Font Dancing Script untuk judul & quote
✅ Dark theme dengan glow effect
✅ Closing quote sebelum akhir
✅ Sweetalert dengan dark theme
✅ Hover effect di foto (tilt kembali lurus)
