/**
 * Data Terstruktur — Profil Kecamatan Long Mesangat
 * Sumber data: Portal Resmi Kecamatan Long Mesangat (longmesangat.kutaitimurkab.go.id),
 * Portal Pemerintah Kabupaten Kutai Timur, Wikipedia Indonesia, serta portal resmi 7 desa.
 *
 * Tips untuk pengembangan selanjutnya:
 * Anda dapat memperbarui nama pejabat, berita, atau tautan desa cukup dari file ini.
 */

const VILLAGES = [
  {
    id: "melan",
    name: "Desa Melan",
    code: "6404030001",
    origin: "Desa Induk / Asli",
    category: ["induk"],
    isOrigin: true,
    head: "Haidir Lemansyah",
    populationNote: "625 jiwa (tercatat di portal desa)",
    address: "Jl. Mawar RT 02, Desa Melan",
    email: "inidesamelan@gmail.com",
    url: "https://desamelan.kutaitimurkab.go.id/",
    summary:
      "Desa induk dan tertua di Kecamatan Long Mesangat. Berawal dari Kampung Melan yang diubah namanya pada tahun 1967, merujuk pada banyaknya sumber air bening di wilayah ini.",
    details:
      "Sejarah Desa Melan lekat dengan masyarakat adat pribumi di Kutai Timur dengan kepala desa pertama bernama Musa. Nilai musyawarah, demokrasi desa, dan gotong royong menjadi ciri kuat masyarakatnya. Pada September 2026, desa ini melaksanakan pembangunan gorong-gorong galvanis jalan tani untuk memperlancar transportasi petani.",
    highlights: [
      "Desa induk pembentuk Kecamatan Long Mesangat bersama 6 desa eks-UPT",
      "Identik dengan keberadaan banyak sumber mata air alami yang jernih",
      "Penguatan infrastruktur jalan tani untuk mendukung ekonomi agraris",
    ],
  },
  {
    id: "sika-makmur",
    name: "Desa Sika Makmur",
    code: "6404030004",
    origin: "Eks-UPT Transmigrasi SP 1",
    category: ["transmigrasi", "pangan"],
    isOrigin: false,
    head: "Zamal Yusuf",
    populationNote: "Lihat data terbaru di portal desa / Disdukcapil",
    address: "Kantor Desa Sika Makmur, Kec. Long Mesangat",
    email: "—",
    url: "https://desasikamakmur.kutaitimurkab.go.id/",
    summary:
      "Desa eks-Unit Pemukiman Transmigrasi SP 1 yang genap merayakan HUT ke-34 pada Desember 2026. Aktif mengembangkan budidaya perikanan air tawar, pertanian, perkebunan karet, dan UMKM.",
    details:
      "Visi Desa Sika Makmur adalah mewujudkan desa yang sejahtera dan berbudaya. Pada Desember 2026, desa ini mencatat kesiapan panen raya ikan patin sebanyak 1.000 ekor setelah 7 bulan pemeliharaan, selain memiliki aktivitas UPPB karet rakyat bersama Desa Mukti Utama.",
    highlights: [
      "Merayakan Hari Jadi ke-34 (Desember 2026) bertema pelestarian tradisi & desa berkualitas",
      "Sentra budidaya ikan patin air tawar (panen raya 1.000 ekor pada Des 2026)",
      "Unit Pengolahan dan Pemasaran Bokar (UPPB) karet bersama Mukti Utama",
    ],
  },
  {
    id: "segoi-makmur",
    name: "Desa Segoi Makmur",
    code: "6404030003",
    origin: "Eks-UPT Transmigrasi SP 2",
    category: ["transmigrasi", "pangan"],
    isOrigin: false,
    head: "Syakir",
    populationNote: "Luas ±2.432 ha (SK Bupati No. 146.3/K.579/2016)",
    address: "Desa Segoi Makmur, Kec. Long Mesangat",
    email: "—",
    url: "https://desasegoimakmur.kutaitimurkab.go.id/",
    summary:
      "Berdiri dari program transmigrasi 1992 dan menjadi desa definitif pada 30 April 1997. Namanya berasal dari Sungai Segoi, dengan masyarakat majemuk dari beragam suku.",
    details:
      "Desa Segoi Makmur berjarak ±200 km utara Sangatta dan ±180 km utara Samarinda. Berbatasan dengan Desa Sika Makmur di utara, Muara Dun (Muara Ancalong) di barat, dan Telaga di timur. Letaknya yang strategis di tengah antardesa memberi peluang besar bagi sektor pertanian, perkebunan, dan perdagangan lokal.",
    highlights: [
      "Masyarakat multietnis harmonis: Jawa, Sunda, Dayak Kenyah, Kutai, Madura, & lainnya",
      "Luas wilayah ±2.432 hektare yang didominasi perkebunan dan pertanian sawah",
      "Aktif menyelenggarakan Musrenbangdes & keterbukaan informasi berbasis digital",
    ],
  },
  {
    id: "mukti-utama",
    name: "Desa Mukti Utama",
    code: "6404030002",
    origin: "Eks-UPT Transmigrasi SP 3",
    category: ["transmigrasi"],
    isOrigin: false,
    head: "Kamino",
    populationNote: "706 jiwa (tercatat di portal desa)",
    address: "Jl. Jati RT 03, Desa Mukti Utama",
    email: "muktiutamd@gmail.com",
    url: "https://desamuktiutama.kutaitimurkab.go.id/",
    summary:
      "Mengusung semboyan Transparan dalam Pelayanan, Maju dalam Pembangunan. Fokus pada penguatan pasar desa, infrastruktur pertanian, BUMDes, dan pengembangan wisata desa.",
    details:
      "Desa Mukti Utama aktif membangun sarana pelayanan publik, termasuk peningkatan dan penimbunan halaman Kantor Desa (Desember 2026), jalan usaha tani/perkebunan, pengelolaan kios pasar desa, serta penertiban administrasi pertanahan warga.",
    highlights: [
      "Komitmen tata kelola pemerintahan desa yang bersih, inovatif, dan transparan",
      "Rencana pengembangan kios pasar desa dan wisata desa sebagai ikon inovasi",
      "Penguatan sarana prasarana pelayanan publik dan kelembagaan BUMDes",
    ],
  },
  {
    id: "sumber-sari",
    name: "Desa Sumber Sari",
    code: "6404030006",
    origin: "Pusat Kecamatan · Eks-UPT SP 4",
    category: ["transmigrasi", "pangan"],
    isOrigin: false,
    head: "Muhammad Zakaria",
    populationNote: "1.526 jiwa (tercatat di portal desa)",
    address: "Jl. Pesut RT 05 Dusun II (Lokasi Kantor Camat: Jl. Pembangunan RT 010)",
    email: "pemdessumbersari640818@gmail.com",
    url: "https://desasumbersari.kutaitimurkab.go.id/",
    summary:
      "Pusat pemerintahan dan lokasi Kantor Camat Long Mesangat. Mengembangkan kawasan konservasi serta potensi maskot ekowisata Buaya Badas dan Taman Central Desa.",
    details:
      "Sebagai pusat layanan kecamatan, Desa Sumber Sari memiliki penduduk terpadat di antara data portal desa saat ini. Pemerintah desa mendorong transparansi APBDes, ketahanan pangan, penguatan BUMDes, serta peningkatan kapasitas kader Posyandu 'Teratai' untuk 6 Standar Pelayanan Minimal.",
    highlights: [
      "Ibu kota Kecamatan Long Mesangat (lokasi Kantor Camat di Jl. Pembangunan)",
      "Pengembangan wilayah konservasi & akses ekowisata Buaya Badas",
      "Koordinat kantor desa: 0.575363° LU, 116.715147° BT",
    ],
  },
  {
    id: "tanah-abang",
    name: "Desa Tanah Abang",
    code: "6404030007",
    origin: "Eks-UPT Transmigrasi SP 7",
    category: ["transmigrasi", "pangan"],
    isOrigin: false,
    head: "Tercatat di portal resmi desa",
    populationNote: "Lihat data terbaru di portal desa / Disdukcapil",
    address: "Desa Tanah Abang, Kec. Long Mesangat",
    email: "—",
    url: "https://desatanahabang.kutaitimurkab.go.id/",
    summary:
      "Lumbung padi sawah utama di Kecamatan Long Mesangat dengan potensi lahan sekitar 450 hektare dan capaian panen raya mencapai 5,8 ton per hektare.",
    details:
      "Pada Januari 2024, panen raya padi sawah di Desa Tanah Abang menghasilkan peningkatan produktivitas dari 4 ton/ha menjadi 5,8 ton/ha. Pada 28 Agustus 2026, Tim Kementerian Pertanian bersama Kementerian PUPR meninjau langsung potensi persawahan dan penguatan infrastruktur irigasi di desa ini.",
    highlights: [
      "Potensi lahan persawahan ±450 hektare (±300 ha terbuka)",
      "Peningkatan hasil panen raya hingga 5,8 ton per hektare",
      "Menjadi lokasi peninjauan irigasi & panen padi oleh Kementan & PUPR (Agu 2026)",
    ],
  },
  {
    id: "sumber-agung",
    name: "Desa Sumber Agung",
    code: "6404030005",
    origin: "Eks-UPT Transmigrasi SP 8",
    category: ["transmigrasi"],
    isOrigin: false,
    head: "Tercatat di portal resmi desa",
    populationNote: "Lihat data terbaru di portal desa / Disdukcapil",
    address: "Desa Sumber Agung, Kec. Long Mesangat",
    email: "—",
    url: "https://desasumberagung.kutaitimurkab.go.id/",
    summary:
      "Bagian dari 6 desa eks-UPT Transmigrasi yang terhubung melalui jalan poros dengan Desa Tanah Abang. Menekankan gotong royong dan kemandirian warga.",
    details:
      "Desa Sumber Agung berkomitmen membangun masyarakat desa yang mandiri, sejahtera, dan berbudaya di Kecamatan Long Mesangat. Semangat kebersamaan dan kerja bakti lingkungan menjadi agenda rutin pemerintah desa bersama masyarakat.",
    highlights: [
      "Terhubung strategis melalui jalan poros penghubung Tanah Abang–Sumber Agung",
      "Mengedepankan budaya gotong royong dalam pembangunan lingkungan desa",
      "Portal keterbukaan informasi resmi terintegrasi dengan Diskominfo Kutim",
    ],
  },
];

const NEWS_ITEMS = [
  {
    date: "8 Des 2026",
    category: "Pemerintahan",
    title: "Rapat Silaturahmi & Pengantar Tugas Camat Long Mesangat",
    excerpt:
      "Diselenggarakan di Gedung BPU Kantor Camat bersama ±160 undangan dari Forkopimcam, kepala desa, BPD, tokoh adat, dan dunia usaha. Miranti Robiyanur, S.Sos., M.Si. melanjutkan tugas sebagai Plt. Camat menggantikan Rapichin, SSTP.",
    source: "Narasitni.co.id",
    url: "https://narasitni.co.id/pergantian-camat-long-mesangat-komunikasi-pemerintah-kecamatan-dan-unsur-masyarakat-diharapkan-terjaga/",
  },
  {
    date: "19 Nov 2026",
    category: "Infrastruktur",
    title: "Pemerintah Kecamatan Gandeng Perusahaan & Warga Tangani Jembatan Rusak",
    excerpt:
      "Wujud kepedulian nyata terhadap kelancaran akses transportasi masyarakat dengan menggerakkan gotong royong lintas unsur untuk memperbaiki jembatan di jalur penghubung Long Mesangat.",
    source: "Portal Kec. Long Mesangat",
    url: "https://longmesangat.kutaitimurkab.go.id/",
  },
  {
    date: "4 Nov 2026",
    category: "Prestasi",
    title: "Raih Nominasi pada Tiga Lomba Bidang Kesehatan Tingkat Kabupaten",
    excerpt:
      "Kecamatan Long Mesangat kembali menorehkan prestasi membanggakan melalui keikutsertaan aktif kader dan fasilitas kesehatan dalam tiga kategori perlombaan tingkat Kabupaten Kutai Timur.",
    source: "Portal Kec. Long Mesangat",
    url: "https://longmesangat.kutaitimurkab.go.id/",
  },
  {
    date: "16 Sep 2026",
    category: "Pemerintahan",
    title: "FORKOMPIMCAM Perkuat Kolaborasi Deteksi Dini & Mitigasi Kerawanan Wilayah",
    excerpt:
      "Sinergi lintas sektor antara pemerintah kecamatan, TNI, Polri, dan unsur desa guna menjaga ketertiban, keamanan, serta kesiapsiagaan terhadap potensi kerawanan di wilayah.",
    source: "Portal Kec. Long Mesangat",
    url: "https://longmesangat.kutaitimurkab.go.id/",
  },
  {
    date: "28 Agu 2026",
    category: "Pertanian",
    title: "Tim Kementan & PUPR Tinjau Irigasi dan Panen Padi di Desa Tanah Abang",
    excerpt:
      "Direktorat Jenderal Irigasi Lahan Persawahan Kementan bersama PUPR meninjau potensi persawahan ±450 hektare sekaligus mengikuti panen padi bersama petani lokal.",
    source: "Portal Kec. Long Mesangat",
    url: "https://longmesangat.kutaitimurkab.go.id/",
  },
  {
    date: "12 Agu 2026",
    category: "Prestasi",
    title: "Inovasi Kolaborasi Pemeliharaan Jalan Tampil di Camat Berprestasi Kaltim 2026",
    excerpt:
      "Model kerja sama dua tahun bersama perusahaan dan pengusaha lokal untuk merawat ±19 km ruas jalan tanah dipresentasikan di Samarinda sebagai salah satu dari sembilan wakil kabupaten/kota se-Kaltim.",
    source: "Pemkab Kutai Timur",
    url: "https://kutaitimurkab.go.id/berita/detail/jaga-akses-transportasi-long-mesangat-bangun-kolaborasi-dengan-dunia-usaha",
  },
];

const GALLERY_ITEMS = [
  {
    src: "assets/images/hero-long-mesangat.jpg",
    title: "Lanskap Pagi Kawasan Pedalaman & Sungai",
    caption: "Ilustrasi visual bentang alam perbukitan hijau, aliran sungai, dan permukiman pedalaman Kutai Timur.",
    wide: true,
  },
  {
    src: "assets/images/kantor-kecamatan.jpg",
    title: "Pusat Pelayanan Pemerintahan Kecamatan",
    caption: "Ilustrasi visual arsitektur kantor kecamatan bernuansa ornamen kayu khas Kalimantan Timur.",
    wide: false,
  },
  {
    src: "assets/images/sawah-tanah-abang.jpg",
    title: "Hamparan Padi Sawah & Saluran Irigasi",
    caption: "Ilustrasi visual potensi lumbung pangan padi sawah seluas ±450 ha di Desa Tanah Abang.",
    wide: false,
  },
  {
    src: "assets/images/ekonomi-perkebunan-perikanan.jpg",
    title: "Perkebunan Rakyat & Budidaya Ikan Patin",
    caption: "Ilustrasi visual sinergi perkebunan karet/sawit dan perikanan air tawar yang menggerakkan ekonomi desa.",
    wide: false,
  },
  {
    src: "assets/images/sungai-konservasi.jpg",
    title: "Kawasan Konservasi & Ekowisata Sungai",
    caption: "Ilustrasi visual potensi sumber air bersih dan koridor ekowisata konservasi sungai di Long Mesangat.",
    wide: false,
  },
  {
    src: "assets/images/infrastruktur-jalan.jpg",
    title: "Akses Jalan Poros & Jembatan Penghubung",
    caption: "Ilustrasi visual kolaborasi pemeliharaan jalan dan jembatan penghubung antar desa di Long Mesangat.",
    wide: true,
  },
  {
    src: "assets/images/budaya-kerajinan.jpg",
    title: "Kerajinan Anyaman & Harmoni Budaya",
    caption: "Ilustrasi visual kekayaan kerajinan rotan, manik-manik, dan keragaman budaya masyarakat Kutai Timur.",
    wide: false,
  },
];
