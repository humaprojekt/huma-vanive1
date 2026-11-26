export interface PolaroidItem {
  id: string;
  src: string;
  caption: string;
  date: string;
  location: string;
  backNote: string;
  rotation: number;
  tapeRotation?: number;
}

export interface ArchiveFile {
  id: string;
  filename: string;
  src: string;
  date: string;
  location: string;
  note: string;
}

export interface ArchiveFolder {
  id: string;
  label: string;
  count: number;
  summary: string;
  photos: { src: string; caption: string; date: string }[];
}

export const SCRAPBOOK_DATA = {
  meta: {
    pageTitle: 'Kumpulan Kecil Tentang Kita — Buku Kenangan Interaktif',
    description: 'Surat cinta digital dan perjalanan kenangan dalam format buku binder editorial.',
    brandPill: 'ARSIP NO. 01 · TENTANG KITA',
    editionLabel: 'EDISI NO. 01 · SEJAK OKT 2022',
    coupleNames: 'HANA & KAI',
    subtitle: 'BUKU KENANGAN INTERAKTIF',
  },

  hero: {
    coverTitle: 'Kumpulan Kecil Tentang Kita',
    coverPhoto: '/media/photos/couple_cafe.jpg',
    coverQuote: '“setiap sore biasa, disimpan rapi.”',
    scrollCue: 'nikmati pelan-pelan — gulir perlahan untuk membuka sampul ↓',
    baliCard: {
      title: 'PULAU BALI · INDONESIA',
      coords: '8.4095° LS · 115.1889° BT',
    },
  },

  prologue: {
    insideLabel: 'SAMPUL DALAM · KANTONG ARSIP',
    cardHeader: 'KARTU ARSIP PUSTAKA · NO. 01',
    cardLines: [
      'Judul: Kumpulan Kecil Tentang Kita',
      'Dimulai: 14 Oktober 2022',
      'Bab: 04 Halaman + Epilog',
      'Status: Masih terus diisi...',
    ],
    pocketStamp: 'SIMPAN RAPI · PENUH KENANGAN',
    eyebrow: 'PROLOG · DEDIKASI',
    headline: 'Sebelum kita tahu sore-sore kecil ini akan jadi tahun terbaik kita.',
    body: 'Setiap potongan peta, langit senja yang sedikit buram, dan catatan kopi setengah hangat—kita jilid rapi agar tak pernah lupa rasanya tumbuh bersama.',
    cutoutPhoto: '/media/photos/couple_cafe.jpg',
    partnerLeftNote: 'udah pesan matcha duluan',
    partnerRightNote: 'telat 10 menit (lagi)',
    turnHint: 'balik halaman →',
  },

  chapter1: {
    tabLabel: '01',
    navTitle: 'BAB 01 · AWAL CERITA',
    eyebrow: "BAB 01 · AWAL CERITA · OKT '22",
    headline: 'Bagaimana Selasa hujan berubah jadi segalanya.',
    paragraphs: [
      'Kita bertemu di kedai kopi sudut jalan tepat saat hujan turun deras. Tak ada satu pun yang bawa payung, jadi satu cangkir kopi berubah jadi tiga jam di dekat jendela berembun, berbagi croissant sampai lampu meredup.',
      'Saat hujan akhirnya reda, jalanan berbau tanah basah dan kayu manis—dan rasanya tak ada satu pun dari kita yang ingin pulang.',
    ],
    tornQuote: '“tentu saja tak ada yang bawa payung.”',
    tornSource: '— ditulis di tisu kafe',
    miniPolaroid: {
      id: 'ch1-table',
      src: '/media/photos/couple_table.jpg',
      caption: 'meja jendela #4',
      date: '14 Oktober 2022',
      location: 'Kedai Kopi Sudut Jalan',
      backNote: 'Dua cangkir kopi dan dua pastry yang jadi saksi obrolan tiga jam pertama kita tanpa pernah melihat jam.',
      rotation: 3.5,
      tapeRotation: -12,
    } as PolaroidItem,
    rightEyebrow: 'POTRET SORE PERTAMA · KLIK FOTO UNTUK CATATAN BELAKANG',
    polaroids: [
      {
        id: 'ch1-p1',
        src: '/media/photos/couple_window.jpg',
        caption: 'kedai kopi terbaik di kota',
        date: '14 Okt 2022 · 16.15 WITA',
        location: 'Meja #4 Dekat Jendela',
        backNote: 'Tawa paling jujur di pertemuan pertama. Hujan masih turun pelan di luar kaca.',
        rotation: -3.2,
        tapeRotation: 14,
      },
      {
        id: 'ch1-p2',
        src: '/media/photos/evening_sky_1.jpg',
        caption: 'langit tepat setelah hujan',
        date: '14 Okt 2022 · 18.08 WITA',
        location: 'Persimpangan Jalan Pulang',
        backNote: 'Begitu keluar kafe, langit langsung berubah warna persik dan biru lembut. Kita berhenti sebentar cuma buat memotret.',
        rotation: 2.8,
        tapeRotation: -14,
      },
      {
        id: 'ch1-p3',
        src: '/media/photos/evening_sky_2.jpg',
        caption: 'jalan kaki 40 menit pulang',
        date: '14 Okt 2022 · 18.42 WITA',
        location: 'Trotoar Menuju Rumah',
        backNote: 'Padahal bisa naik kendaraan 10 menit, tapi kita sengaja muter lewat jalan rindang biar obrolannya belum selesai.',
        rotation: -1.8,
        tapeRotation: 10,
      },
    ] as PolaroidItem[],
    marginNotes: {
      top: 'kita duduk sampai\nkursi mulai diangkat!',
      bottom: 'langit sore terlalu bagus,\njadi kita ambil 3 foto',
    },
  },

  chapter3: {
    tabLabel: '03',
    navTitle: 'BAB 03 · KEBIASAAN KECIL',
    runningHeader: ["MINGGU '24", 'DIARI KITA', '@HANA.KAI'] as const,
    introHandwriting:
      'Kita punya rutinitas Minggu yang tenang: seduh kopi pelan sebelum jam sembilan, roti hangat, dan tanpa alarm.',
    stickyTitle: 'Daftar Minggu Ini:',
    stickyItems: [
      'oat milk latte hangat',
      'roti sourdough pasar',
      'debat soal playlist',
      'tidur siang sebentar',
    ],
    leftPhotos: [
      {
        id: 'ch3-matcha',
        src: '/media/photos/matcha_hands.jpg',
        caption: 'es matcha jalan kaki',
        date: 'Minggu Pagi · 10.20',
        location: 'Jalan Favorit Kita',
        backNote: 'Aturan tidak tertulis setiap akhir pekan: selalu mampir beli es matcha kurang gula sebelum jalan santai.',
        rotation: -4,
      },
      {
        id: 'ch3-mono',
        src: '/media/photos/monochrome_studio.jpg',
        caption: 'potret hitam putih sore',
        date: 'Minggu Sore · 15.40',
        location: 'Sudut Studio Kecil',
        backNote: 'Foto candid favorit saat sibuk memilih warna dan menata catatan bareng.',
        rotation: 2.5,
      },
    ] as PolaroidItem[],
    clippedHeader: 'BAB 03  |  BELANJA & KEBIASAAN',
    clippedSubtitle: '> daftar pasar minggu:',
    clippedItems: [
      'sayur segar & buah beri',
      'roti sourdough hangat',
      'es matcha (gula sedikit)',
      'dua roti kayu manis',
    ],
    pullQuote: '“Cinta bukan cuma soal perjalanan jauh — tapi berbagi suapan terakhir di hari Minggu biasa.”',
    body: 'Kebiasaan kecil bikin hari-hari terasa seperti rumah: menyiapkan cangkir di dekat ketel, menyisakan pinggiran roti, dan tetap bilang “udah sampai ya” setiap malam.',
    closingHandwriting: '— setiap Minggu, tetap hari favorit kita',
  },

  chapter4: {
    tabLabel: '04',
    navTitle: 'BAB 04 · ARSIP & PERJALANAN',
    eyebrow: 'BAB 04 · PERJALANAN & SINGGAH · KERTAS KRAFT',
    cutoutNote: 'toko roti terbaik!!',
    cutoutPhoto: '/media/photos/couple_cafe.jpg',
    baliMap: {
      title: 'PETA PULAU BALI',
      coordsLine1: '8.4095° LS',
      coordsLine2: '115.1889° BT',
      quote: '“waktu berjalan pelan”',
      stops: ['Canggu', 'Ubud', 'Kintamani', 'Uluwatu'],
    },
    metaTitleTop: 'Cerita',
    metaTitleBox: 'Perjalanan',
    files: [
      {
        id: 'f1',
        filename: 'hutan_senja.jpg',
        src: '/media/photos/forest_walk.jpg',
        date: 'Agustus 2024',
        location: 'Jalur Hutan Sore',
        note: 'Jalan kaki di antara pepohonan tinggi sambil mencari tempat makan malam lokal.',
      },
      {
        id: 'f2',
        filename: 'danau_biru.jpg',
        src: '/media/photos/lake_whistler.jpg',
        date: 'September 2024',
        location: 'Tepi Danau Tenang',
        note: 'Air danau sebening cermin dan awan sore yang rasanya sengaja dilukis.',
      },
      {
        id: 'f3',
        filename: 'senja_04.jpg',
        src: '/media/photos/evening_sky_1.jpg',
        date: 'Oktober 2024',
        location: 'Langit Perjalanan Pulang',
        note: 'Satu lagi langit senja yang langsung masuk folder favorit kita.',
      },
      {
        id: 'f4',
        filename: 'bunga_sore.jpg',
        src: '/media/photos/bloom_tree.jpg',
        date: 'November 2024',
        location: 'Sudut Jalan Penuh Bunga',
        note: 'Bunga ungu di pinggir jalan yang terlalu cantik untuk dilewatkan begitu saja.',
      },
    ] as ArchiveFile[],
    folders: [
      {
        id: 'bali-24',
        label: 'BALI_24',
        count: 48,
        summary: 'Empat hari tanpa jadwal ketat — kopi pagi di Ubud, angin pantai Canggu, dan langit jingga di Uluwatu.',
        photos: [
          { src: '/media/photos/couple_cafe.jpg', caption: 'sarapan pelan di Ubud', date: 'Hari 01' },
          { src: '/media/photos/evening_sky_1.jpg', caption: 'senja pulang dari pantai', date: 'Hari 02' },
          { src: '/media/photos/matcha_hands.jpg', caption: 'es matcha di tengah terik', date: 'Hari 03' },
        ],
      },
      {
        id: 'jalan-jauh',
        label: 'JALAN_JAUH',
        count: 32,
        summary: 'Kumpulan belokan spontan, kedai pinggir jalan, dan lagu-lagu yang diputar berulang di perjalanan.',
        photos: [
          { src: '/media/photos/forest_walk.jpg', caption: 'jalan setapak sore', date: 'Perjalanan 01' },
          { src: '/media/photos/lake_whistler.jpg', caption: 'berhenti di tepi danau', date: 'Perjalanan 02' },
          { src: '/media/photos/bloom_tree.jpg', caption: 'musim bunga mekar', date: 'Perjalanan 03' },
        ],
      },
    ] as ArchiveFolder[],
  },

  closingPolaroids: [
    {
      id: 'cl-1',
      src: '/media/photos/couple_window.jpg',
      caption: '14 okt 2022',
      date: '14 Okt 2022',
      location: 'Kafe Pertama',
      backNote: 'Hari pertama yang selalu bikin senyum sendiri setiap kali diingat.',
      rotation: -9,
    },
    {
      id: 'cl-2',
      src: '/media/photos/lake_whistler.jpg',
      caption: 'danau biru',
      date: 'Sep 2024',
      location: 'Tepi Danau',
      backNote: 'Suasana paling sunyi dan damai di perjalanan tahun ini.',
      rotation: 8,
    },
    {
      id: 'cl-3',
      src: '/media/photos/matcha_hands.jpg',
      caption: 'es matcha #47',
      date: 'Mei 2024',
      location: 'Jalan Minggu',
      backNote: 'Entah sudah gelas ke berapa, tapi rasanya selalu lebih enak diminum berdua.',
      rotation: -6,
    },
    {
      id: 'cl-4',
      src: '/media/photos/evening_sky_1.jpg',
      caption: 'langit senja',
      date: 'Okt 2024',
      location: 'Rooftop Favorit',
      backNote: 'Langit sore yang selalu mengingatkan kita untuk melambat sejenak.',
      rotation: 10,
    },
    {
      id: 'cl-5',
      src: '/media/photos/street_cat.jpg',
      caption: 'teman gang',
      date: 'Jul 2024',
      location: 'Gang Kecil Dekat Kafe',
      backNote: 'Kucing ramah yang selalu menghampiri setiap kali kita lewat.',
      rotation: 4,
    },
    {
      id: 'cl-6',
      src: '/media/photos/bloom_tree.jpg',
      caption: 'jalan sore',
      date: 'Nov 2024',
      location: 'Sudut Taman',
      backNote: 'Bunga yang mekar sempurna tepat di minggu ulang tahun kita.',
      rotation: -5,
    },
  ] as PolaroidItem[],

  postcard: {
    header: 'KARTU POS',
    greeting: 'Untuk Hana,',
    paragraphs: [
      'Terima kasih untuk setiap kopi Minggu yang pelan, setiap belokan salah yang berubah jadi kenangan terbaik, dan setiap hari biasa yang kamu buat pantas disimpan.',
      'Untuk semua bab yang belum sempat kita tempel di binder ini.',
    ],
    signOff: 'Selalu milikmu,',
    signature: 'Kai',
    editionFooter: 'DICETAK DENGAN CINTA · EDISI 01 DARI 01',
    postmarkTop: '14 OKT',
    postmarkBottom: '2026',
    stampPhoto: '/media/photos/evening_sky_1.jpg',
    stampCaption: 'SELAMANYA · 01',
    stampTooltip: 'Dicetak penuh cinta · Edisi 1 dari 1',
    addressFields: [
      { label: 'UNTUK:', value: 'Hana — Orang Favoritku' },
      { label: 'DARI:', value: 'Kai — Meja #4 Dekat Jendela' },
      { label: 'TANGGAL:', value: 'Oktober 2022 — Selamanya' },
    ],
    rewindLabel: 'KEMBALI KE HALAMAN AWAL',
    colophonCredit: 'dirangkai dengan sabar · akhir jilid 01',
  },
};
