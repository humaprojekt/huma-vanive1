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
    pageTitle: 'Kumpulan Kecil Tentang Kita · Tuadi & Ade',
    description: 'Kotak kenangan dan cerita perjalanan Tuadi & Ade sejak 30 November 2025.',
    brandPill: 'ARSIP NO. 01 · TUADI & ADE',
    editionLabel: 'EDISI NO. 01 · 30 NOV 2025',
    coupleNames: 'TUADI & ADE',
    subtitle: 'BUKU KENANGAN KITA',
  },

  hero: {
    coverTitle: 'Kumpulan Kecil Tentang Kita',
    coverPhoto: '/media/photos/couple/warung-sunlight.jpg',
    coverQuote: '“sempat kelewat di SMK, akhirnya ketemu lagi sama kamu.”',
    scrollCue: 'scroll pelan-pelan aja buat buka sampulnya ↓',
    baliCard: {
      title: 'PULAU BALI · INDONESIA',
      coords: '8.4095° LS · 115.1889° BT',
    },
  },

  prologue: {
    insideLabel: 'SAMPUL DALAM · KANTONG ARSIP',
    cardHeader: 'KARTU ARSIP · NO. 01',
    cardLines: [
      'Judul: Kumpulan Kecil Tentang Kita',
      'Nama: Tuadi & Ade',
      'Jadian: 30 November 2025',
      'Status: Masih terus berlanjut...',
    ],
    pocketStamp: 'DISIMPAN RAPI · PENUH KENANGAN',
    eyebrow: 'PROLOG',
    headline: 'Telat sadar pas jaman SMK, untung akhirnya ketemu lagi.',
    body: 'Dulu cuma ketua OSIS sama sekretaris di SMK yang sama, terus 4 tahun kuliah nggak ada kabar sama sekali. Nggak nyangka gara-gara salah paham baju wisuda dan traktiran kopi, kita bisa sejauh ini.',
    cutoutPhoto: '/media/photos/couple/motor-ngejob.jpg',
    partnerLeftNote: 'selalu excited bonceng kamu',
    partnerRightNote: 'fotografer andalanku',
    turnHint: 'balik halaman →',
  },

  chapter1: {
    tabLabel: '01',
    navTitle: 'BAB 01 · AWAL CERITA',
    eyebrow: 'BAB 01 · AWAL CERITA · SMK → 30 NOV 2025',
    headline: 'Dari ruang OSIS, salah kostum wisuda, sampe hutang kopi.',
    paragraphs: [
      'Kita satu SMK. Aku ketua OSIS dan kamu sekretarisnya, tapi aku telat banget sadar kalo waktu itu udah suka sama kamu. Selama 4 tahun kuliah kita cuma pernah ketemu sekali di Ayam Taliwang Jl. Hayam Wuruk. Itu pun cuma say hi, selfie, terus udah, nggak chatan dan nggak tau kabar masing-masing.',
      'Eh pas aku wisuda, kamu ngajakin photoshoot. Lucunya kamu udah expect aku bawa toga sama jubah, sementara aku malah datang dandan casual. Salah paham yang manis banget. Abis itu mulai chatan lagi karena aku pengen balas hutang udah difotoin dan ditraktir kopi, terus lanjut 3 sampai 5 bulan serius berjuang buat jadian sama kamu di 30 November 2025.',
    ],
    tornQuote: '“niatnya photoshoot wisuda, eh aku malah datang pake baju casual tanpa toga.”',
    tornSource: 'salah paham paling manis',
    miniPolaroid: {
      id: 'ch1-table',
      src: '/media/photos/smk/osis-smk-blazers.jpg',
      caption: 'foto OSIS SMK · jas biru',
      date: 'Masa SMK',
      location: 'SMK Kita',
      backNote: 'Ketua OSIS sama sekretaris di satu frame. Ceritanya sebenernya udah mulai dari sini, cuma akunya aja yang telat banget sadar.',
      rotation: 3.5,
      tapeRotation: -12,
    } as PolaroidItem,
    rightEyebrow: 'POTRET AWAL CERITA · KLIK FOTO BUAT BACA CATATAN DI BELAKANGNYA',
    polaroids: [
      {
        id: 'ch1-p1',
        src: '/media/photos/smk/smk-batik-2018.jpg',
        caption: 'seragam batik SMK · 2018',
        date: '16 Okt 2018',
        location: 'Masa SMK',
        backNote: 'Throwback jaman masih pake batik sekolah. Ade senyum jempol di depan, aku melet di belakang. Nggak kepikiran beberapa tahun lagi bakal jadi pacar.',
        rotation: -3.2,
        tapeRotation: 14,
      },
      {
        id: 'ch1-p2',
        src: '/media/photos/smk/smk-waterfall-2019.jpg',
        caption: 'syuting bareng · 2019',
        date: '10 Jun 2019',
        location: 'Air Terjun · Project SMK',
        backNote: 'Jaman masih sibuk project sekolah bareng. Aku pegang kamera sama mic, kamu pegang balon putih di tengah. Kalo diliat lagi sekarang lucu banget.',
        rotation: 2.8,
        tapeRotation: -14,
      },
      {
        id: 'ch1-p3',
        src: '/media/photos/food/kopi-kenangan-ade.jpg',
        caption: 'hutang kopi kenangan',
        date: 'Menuju 30 Nov 2025',
        location: 'Kopi Kenangan',
        backNote: 'Awalnya cuma pengen balas hutang karena udah difotoin wisuda dan ditraktir kopi, ujungnya malah jadi 3 sampai 5 bulan berjuang buat jadian sama kamu.',
        rotation: -1.8,
        tapeRotation: 10,
      },
    ] as PolaroidItem[],
    marginNotes: {
      top: '4 tahun kuliah cuma ketemu\nsekali di Ayam Taliwang!',
      bottom: 'niatnya balas traktir kopi,\nujungnya beneran jatuh cinta',
    },
  },

  chapter3: {
    tabLabel: '03',
    navTitle: 'BAB 03 · RASA & LOGIKA',
    runningHeader: ['TUADI & ADE', 'DUA DUNIA', '@TUADI.ADE'] as const,
    introHandwriting:
      'Dia fotografer, aku programmer. Isi kepala kita beda total. Satunya pake rasa, satunya pake logika.',
    stickyTitle: 'Dua Isi Kepala:',
    stickyItems: [
      'Ade: pake rasa, lensa & suka bunga',
      'Tuadi: pake logika',
      'pose wajib lorong 06A',
      'tetep berhasil bertumbuh',
    ],
    leftPhotos: [
      {
        id: 'ch3-indogrosir-ade',
        src: '/media/photos/story/indogrosir-ade.jpg',
        caption: 'gaya Ade di lorong 06A',
        date: 'Belanja Bareng',
        location: 'Indogrosir · Lorong 06A',
        backNote: 'Kalo fotografer lagi jadi model troli belanja. Satu kaki naik, senyum lepas banget di depan rak grosiran.',
        rotation: -4,
      },
      {
        id: 'ch3-indogrosir-tuadi',
        src: '/media/photos/story/indogrosir-tuadi.jpg',
        caption: 'giliran Tuadi pose jempol',
        date: 'Belanja Bareng',
        location: 'Indogrosir · Lorong 06A',
        backNote: 'Troli sama, lorong sama, cuma gaya programmer emang mentok di jempol doang. Tapi tetep seneng asal sama kamu.',
        rotation: 2.5,
      },
    ] as PolaroidItem[],
    clippedHeader: 'BAB 03  |  RASA × LOGIKA & MISI MAKAN',
    clippedSubtitle: '> catatan soal kita:',
    clippedItems: [
      'nemenin Ade motret di alam, nemenin Tuadi di acara tech',
      'pose wajib dorong troli di lorong 06A Indogrosir',
      'ingetin Ade makan mulu (susah makan tapi doyan icip-icip)',
      'pokcoy rebus, durian, iga bakar, pantang ditolak',
    ],
    pullQuote: '“Satunya pake rasa, satunya pake logika. Beda banget, tapi kita berhasil bersama, saling sayang, dan tumbuh bareng.”',
    body: 'Kerjaan sama karir kita emang nggak ada nyambungnya sama sekali. Tapi justru karena beda, kita jadi saling ngisi. Aku belajar ngelihat hal-hal kecil pake rasa dari kamu, dan kamu sabar banget ngadepin kepalaku yang isinya kode melulu.',
    closingHandwriting: 'beda dunia tapi tetep cocok',
  },

  chapter4: {
    tabLabel: '04',
    navTitle: 'BAB 04 · ARSIP & ANTAR NGEJOB',
    eyebrow: 'BAB 04 · ANTAR NGEJOB & ARSIP',
    cutoutNote: 'selalu excited bonceng Ade ngejob!!',
    cutoutPhoto: '/media/photos/couple/motor-ngejob.jpg',
    baliMap: {
      title: 'PETA PULAU BALI',
      coordsLine1: '8.4095° LS',
      coordsLine2: '115.1889° BT',
      quote: '“yang penting Ade aman di jalan”',
      stops: ['Hayam Wuruk', 'Primakara', 'Marine Park', 'Rumah Bobo'],
    },
    metaTitleTop: 'Arsip',
    metaTitleBox: 'Tuadi & Ade',
    files: [
      {
        id: 'f1',
        filename: 'ade_di_sungai.jpg',
        src: '/media/photos/story/ade-stream.jpg',
        date: 'Antar Ngejob',
        location: 'Tepi Sungai Hutan Bali',
        note: 'Nemenin kamu ngejob biar nggak kecapekan di jalan dan mastiin kamu pulang selamat. Keren banget lihat kamu fokus di balik kamera.',
      },
      {
        id: 'f2',
        filename: 'bunga_buat_ade.jpg',
        src: '/media/photos/flowers/ade-lily-bouquet.jpg',
        date: 'Fakta: Suka Bunga',
        location: 'Buket Lily & Mawar',
        note: 'Fakta penting tentang Ade: dia suka banget sama bunga. Liat senyumnya pas meluk buket ini langsung bikin hati adem.',
      },
      {
        id: 'f3',
        filename: 'marine_park.jpg',
        src: '/media/photos/marine-park/ade-aquarium.jpg',
        date: 'Liburan Marine Park',
        location: 'Bali Safari & Marine Park',
        note: 'Foto candid kamu lagi ngeliatin akuarium dengan tenang. Salah satu foto liburan ke Marine Park yang paling bagus hasilnya.',
      },
      {
        id: 'f4',
        filename: 'photobooth_mac.jpg',
        src: '/media/photos/story/macbook-photobooth-clean.jpg',
        date: 'Sela Kerja',
        location: 'MacBook & Photo Booth',
        note: 'Lagi buka laptop buat kerja, tapi deretan Photo Booth di bawah isinya foto konyol kita berdua semua.',
      },
    ] as ArchiveFile[],
    folders: [
      {
        id: 'bobo-paws',
        label: 'BOBO_&_PAWS',
        count: 14,
        summary: 'Ade suka banget kucing, aku dari lahir cuma pernah punya anjing. Sampai pacaran sama Ade baru ngerasain punya Bobo, kucing oren yang sekarang jadi berandalan gang di rumahku. Beda lagi, tapi justru manis rasanya.',
        photos: [
          { src: '/media/photos/animals/bobo-closeup.jpg', caption: 'Bobo si kucing oren', date: 'Berandalan Gang' },
          { src: '/media/photos/animals/tuadi-cat-backpack.jpg', caption: 'tim anjing gendong tas kucing', date: 'Demi Bobo' },
          { src: '/media/photos/animals/puppy-and-kitten.jpg', caption: 'anjing & kucing satu frame', date: 'Akur Banget' },
          { src: '/media/photos/animals/dog-coffee.jpg', caption: 'melotot pengen ikut ngopi', date: 'Tim Anjing' },
          { src: '/media/photos/animals/black-cat-scritches.jpg', caption: 'kucing item minta dielus', date: 'Kucing Jalanan' },
          { src: '/media/photos/animals/kittens-nasi.jpg', caption: 'pengawal nasi bungkus', date: 'Gemes Banget' },
        ],
      },
      {
        id: 'misi-makan',
        label: 'POKCOY_&_ICIP',
        count: 24,
        summary: 'Ade tuh susah banget makan tapi doyan icip-icip, maunya nggak ketebak, harus diingetin mulu. Paling kuinget jelas pokcoy rebus! Apa pun permintaanmu soal makanan nggak bakal pernah kutolak.',
        photos: [
          { src: '/media/photos/food/pokcoy-rebus.jpg', caption: 'legenda pokcoy rebus!', date: 'Paling Diinget' },
          { src: '/media/photos/food/floor-plecing-couple.jpg', caption: 'lesehan makan plecing kangkung', date: 'Makan di Rumah' },
          { src: '/media/photos/food/ade-photo-sate.jpg', caption: 'wajib foto sate dulu', date: 'Warung Sate' },
          { src: '/media/photos/food/durian-couple.jpg', caption: 'makan durian bareng', date: 'Icip-Icip' },
          { src: '/media/photos/food/nasi-daun-pisang.jpg', caption: 'nasi daun pisang berdua', date: 'Makan Siang' },
          { src: '/media/photos/food/nasi-merah-matching.jpg', caption: 'nasi merah & sandal kembar', date: 'Santai Bareng' },
        ],
      },
    ] as ArchiveFolder[],
  },

  closingPolaroids: [
    {
      id: 'cl-1',
      src: '/media/photos/flowers/car-bouquet.jpg',
      caption: 'buket mawar di mobil',
      date: 'Bunga Buat Ade',
      location: 'Di Dalam Mobil',
      backNote: 'Fakta paling jelas: Ade suka banget sama bunga. Liat dia seneng dapet buket mawar sambil aku sok pasang muka cemberut.',
      rotation: -9,
    },
    {
      id: 'cl-2',
      src: '/media/photos/animals/bobo-closeup.jpg',
      caption: 'bobo · berandalan gang',
      date: 'Rumah Tuadi',
      location: 'Kucing Pertama Kita',
      backNote: 'Kucing oren yang dirawat Ade dari kecil, sekarang jadi berandalan gang di rumahku. Pengalaman pertamaku ngerasain punya kucing!',
      rotation: 8,
    },
    {
      id: 'cl-3',
      src: '/media/photos/food/pokcoy-rebus.jpg',
      caption: 'paling diinget: pokcoy rebus',
      date: 'Menu Andalan',
      location: 'Meja Makan',
      backNote: 'Susah banget makan tapi banyak maunya, dan pokcoy rebus plus telur rebus dan kerupuk ini tetep jadi yang paling kuinget.',
      rotation: -6,
    },
    {
      id: 'cl-4',
      src: '/media/photos/story/primakara-stage.jpg',
      caption: 'rasa × logika',
      date: '2026',
      location: 'Primakara University',
      backNote: 'Kerjaan beda jauh, isi kepala beda total, tapi kita berhasil bareng, saling sayang, dan bertumbuh.',
      rotation: 10,
    },
    {
      id: 'cl-5',
      src: '/media/photos/flowers/ade-christmas-bouquet.jpg',
      caption: 'ade & buket lily',
      date: 'Suka Banget Bunga',
      location: 'Malam Natal',
      backNote: 'Tiap kali dikasih bunga, wajahnya selalu langsung cerah. Makanya di kotak ini juga sengaja aku selipin banyak bunga.',
      rotation: 4,
    },
    {
      id: 'cl-6',
      src: '/media/photos/food/floor-plecing-couple.jpg',
      caption: 'lesehan plecing kangkung',
      date: 'Makan Bareng',
      location: 'Rumah',
      backNote: 'Makan sederhana lesehan di lantai pake plecing kangkung sama tempe, tapi rasanya tetep paling nikmat karena bareng kamu.',
      rotation: -5,
    },
  ] as PolaroidItem[],

  postcard: {
    header: 'KARTU POS',
    greeting: 'Buat Ade,',
    paragraphs: [
      'Makasih udah jalan sejauh ini bareng aku.',
      'Semoga makin banyak cerita seru yang bisa kita tambahin lagi nanti.',
    ],
    signOff: 'Dari,',
    signature: 'Tuadi',
    editionFooter: 'EDISI 01 DARI 01',
    postmarkTop: '30 NOV',
    postmarkBottom: '2025',
    stampPhoto: '/media/photos/couple/warung-sunlight.jpg',
    stampCaption: 'TUADI & ADE',
    stampTooltip: 'Edisi 1 dari 1',
    addressFields: [
      { label: 'UNTUK:', value: 'Ade' },
      { label: 'DARI:', value: 'Tuadi' },
      { label: 'TANGGAL:', value: '30 November 2025' },
    ],
    rewindLabel: 'KEMBALI KE AWAL',
    colophonCredit: 'dibuat khusus buat Ade · volume 01',
  },
};
