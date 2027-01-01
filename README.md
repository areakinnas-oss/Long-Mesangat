# Profil Kecamatan Long Mesangat

Website profil (*company profile*) Kecamatan Long Mesangat, Kabupaten Kutai Timur, Provinsi Kalimantan Timur. Dibangun menggunakan **HTML5**, **CSS Vanilla**, dan **JavaScript Vanilla** yang ringan, cepat, responsif, dan mudah dipelajari untuk proyek web pertama.

## Fitur Utama

- **Ringkasan & Identitas Resmi**: Kode Kemendagri (`64.08.18`), kode BPS (`6404012`), luas wilayah (`526,98 km²`), koordinat, visi, dan 5 misi resmi.
- **Sejarah & Struktur Organisasi**: Linimasa pemekaran dari 1967 hingga 2026 serta bagan struktur organisasi Kecamatan Tipe B (Perbup Kutim No. 39 Tahun 2023).
- **Direktori Interaktif 7 Desa**: Filter kategori, pencarian instan, jendela detail tiap desa, dan tautan langsung ke portal resmi masing-masing desa (`.kutaitimurkab.go.id`).
- **Potensi Ekonomi & Budaya**: Padi sawah Desa Tanah Abang, perkebunan rakyat & perikanan patin, ekowisata konservasi, dan harmoni budaya.
- **Kabar & Inovasi 2026**: Kumpulan berita dan capaian terbaru dengan filter kategori.
- **Galeri Foto & Peta Lokasi**: Galeri dengan *lightbox* interaktif (mendukung tombol panah & `Esc`) serta peta interaktif OpenStreetMap.
- **Layanan Publik & Aspirasi**: Informasi jam layanan, tombol salin kontak cepat, dan formulir kritik/saran.

## Struktur Folder

```text
long-mesangat/
├── index.html          # Halaman utama profil kecamatan
├── css/
│   └── style.css       # Sistem desain, tata letak responsif, & animasi
├── js/
│   ├── data.js         # Data 7 desa, berita, dan galeri (mudah diperbarui)
│   └── main.js         # Logika filter, modal, lightbox, & formulir
├── assets/
│   └── images/         # Aset foto teroptimasi
└── vercel.json         # Konfigurasi hosting & header keamanan Vercel
```

## Cara Menjalankan di Komputer Sendiri

Tidak perlu instalasi *package* tambahan. Anda bisa membuka `index.html` langsung di browser, atau menggunakan server lokal sederhana:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

## Cara Mengubah Data

Untuk memperbarui nama pejabat, informasi desa, atau berita terbaru, cukup edit file [`js/data.js`](js/data.js).

## Sumber Informasi Resmi

- [Portal Resmi Kecamatan Long Mesangat](https://longmesangat.kutaitimurkab.go.id/)
- [Pemerintah Kabupaten Kutai Timur](https://kutaitimurkab.go.id/)
- [Long Mesangat — Wikipedia Bahasa Indonesia](https://id.wikipedia.org/wiki/Long_Mesangat,_Kutai_Timur)
- Portal resmi 7 desa: Desa Melan, Sika Makmur, Segoi Makmur, Mukti Utama, Sumber Sari, Tanah Abang, dan Sumber Agung.

## Catatan Visual

Foto-foto pada galeri dan banner adalah **ilustrasi visual** bertema lanskap, pertanian, perkebunan, sungai konservasi, arsitektur pemerintahan, dan budaya Kalimantan Timur untuk mendampingi informasi faktual resmi. Dokumentasi lapangan asli dapat diakses melalui situs resmi Kecamatan Long Mesangat dan portal desa terkait.
