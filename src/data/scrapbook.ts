import { cldPhoto, cldThumb } from '../lib/cloudinary';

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
    coverPhoto: cldPhoto('couple/warung-sunlight'),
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
    body: 'Potongan cerita kecil dari ruang OSIS sampai hari-hari yang kita jalanin bareng sekarang.',
    cutoutPhoto: cldPhoto('couple/sembahyang-bali'),
    partnerLeftNote: 'Tuadi',
    partnerRightNote: 'Ade',
    turnHint: 'balik halaman →',
  },

  chapter1: {
    tabLabel: '01',
    navTitle: 'BAB 01 · AWAL CERITA',
    eyebrow: 'BAB 01 · AWAL CERITA · SMK → 30 NOV 2025',
    headline: 'Dari ruang OSIS, salah kostum wisuda, sampe hutang kopi.',
    paragraphs: [
      'Kita satu SMK, ketua OSIS dan sekretaris, tapi aku telat sadar kalo udah suka kamu. Selama 4 tahun kuliah kita cuma ketemu sekali di Ayam Taliwang Jl. Hayam Wuruk, say hi, selfie, terus udah.',
      'Pas aku wisuda, kamu ngajak photoshoot dan expect aku bawa toga, eh aku malah datang pake baju casual. Dari balas hutang kopi itu, lanjut 3 sampai 5 bulan berjuang sampe jadian di 30 November 2025.',
    ],
    tornQuote: '“niatnya photoshoot wisuda, eh aku malah datang pake baju casual tanpa toga.”',
    tornSource: 'salah paham paling manis',
    miniPolaroid: {
      id: 'ch1-table',
      src: cldPhoto('smk/osis-smk-blazers'),
      caption: 'foto OSIS SMK · jas biru',
      date: 'Masa SMK',
      location: 'SMK Kita',
      backNote: 'Ketua OSIS sama sekretaris di satu frame. Ceritanya sebenernya udah mulai dari sini, cuma akunya aja yang telat banget sadar.',
      rotation: 3.5,
      tapeRotation: -12,
    } as PolaroidItem,
    rightEyebrow: 'POTRET BAB 01 · KLIK FOTO',
    polaroids: [
      {
        id: 'ch1-p1',
        src: cldPhoto('smk/smk-batik-2018'),
        caption: 'seragam batik SMK · 2018',
        date: '16 Okt 2018',
        location: 'Masa SMK',
        backNote: 'Throwback jaman masih pake batik sekolah. Ade senyum jempol di depan, aku melet di belakang. Nggak kepikiran beberapa tahun lagi bakal jadi pacar.',
        rotation: -3.2,
        tapeRotation: 14,
      },
      {
        id: 'ch1-p2',
        src: cldPhoto('smk/smk-waterfall-2019'),
        caption: 'syuting bareng · 2019',
        date: '10 Jun 2019',
        location: 'Air Terjun · Project SMK',
        backNote: 'Jaman masih sibuk project sekolah bareng. Aku pegang kamera sama mic, kamu pegang balon putih di tengah. Kalo diliat lagi sekarang lucu banget.',
        rotation: 2.8,
        tapeRotation: -14,
      },
      {
        id: 'ch1-p3',
        src: cldPhoto('food/kopi-kenangan-ade'),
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
      'Ade: rasa & bunga',
      'Tuadi: logika',
      'Lorong 06A',
    ],
    leftPhotos: [
      {
        id: 'ch3-indogrosir-ade',
        src: cldPhoto('story/indogrosir-ade'),
        caption: 'gaya Ade di lorong 06A',
        date: 'Belanja Bareng',
        location: 'Indogrosir · Lorong 06A',
        backNote: 'Kalo fotografer lagi jadi model troli belanja. Satu kaki naik, senyum lepas banget di depan rak grosiran.',
        rotation: -4,
      },
      {
        id: 'ch3-indogrosir-tuadi',
        src: cldPhoto('story/indogrosir-tuadi'),
        caption: 'giliran Tuadi pose jempol',
        date: 'Belanja Bareng',
        location: 'Indogrosir · Lorong 06A',
        backNote: 'Troli sama, lorong sama, cuma gaya programmer emang mentok di jempol doang. Tapi tetep seneng asal sama kamu.',
        rotation: 2.5,
      },
    ] as PolaroidItem[],
    clippedHeader: 'BAB 03  |  RASA × LOGIKA',
    clippedSubtitle: '> catatan kecil:',
    clippedItems: [
      'nemenin Ade motret di alam, nemenin Tuadi di acara tech',
      'ingetin Ade makan mulu (doyan icip-icip)',
      'pokcoy rebus, durian, iga bakar, pantang ditolak',
    ],
    pullQuote: '“Satunya pake rasa, satunya pake logika. Beda banget, tapi kita berhasil bersama, saling sayang, dan tumbuh bareng.”',
  },

  chapter4: {
    tabLabel: '04',
    navTitle: 'BAB 04 · ARSIP & ANTAR NGEJOB',
    eyebrow: 'BAB 04 · ANTAR NGEJOB & ARSIP',
    cutoutNote: 'bonceng Ade ngejob',
    cutoutPhoto: cldPhoto('couple/motor-ngejob'),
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
        src: cldPhoto('story/ade-stream'),
        date: 'Antar Ngejob',
        location: 'Tepi Sungai Hutan Bali',
        note: 'Nemenin kamu ngejob biar nggak kecapekan di jalan dan mastiin kamu pulang selamat. Keren banget lihat kamu fokus di balik kamera.',
      },
      {
        id: 'f2',
        filename: 'bunga_buat_ade.jpg',
        src: cldPhoto('flowers/ade-lily-bouquet'),
        date: 'Fakta: Suka Bunga',
        location: 'Buket Lily & Mawar',
        note: 'Fakta penting tentang Ade: dia suka banget sama bunga. Liat senyumnya pas meluk buket ini langsung bikin hati adem.',
      },
      {
        id: 'f3',
        filename: 'marine_park.jpg',
        src: cldPhoto('marine-park/ade-aquarium'),
        date: 'Liburan Marine Park',
        location: 'Bali Safari & Marine Park',
        note: 'Foto candid kamu lagi ngeliatin akuarium dengan tenang. Salah satu foto liburan ke Marine Park yang paling bagus hasilnya.',
      },
      {
        id: 'f4',
        filename: 'photobooth_kita.jpg',
        src: cldPhoto('couple/lumivox-strip'),
        date: 'Photobooth Bareng',
        location: 'Lumivox Studio',
        note: 'Enam frame pose konyol di photobooth kayu. Nggak ada yang jaim, yang penting ketawa bareng.',
      },
    ] as ArchiveFile[],
    folders: [
      {
        id: 'bobo-paws',
        label: 'BOBO_&_PAWS',
        count: 14,
        summary: 'Ade suka banget kucing, aku dari lahir cuma pernah punya anjing. Sampai pacaran sama Ade baru ngerasain punya Bobo, kucing oren yang sekarang jadi berandalan gang di rumahku. Beda lagi, tapi justru manis rasanya.',
        photos: [
          { src: cldPhoto('animals/bobo-closeup'), caption: 'Bobo si kucing oren', date: 'Berandalan Gang' },
          { src: cldPhoto('animals/tuadi-cat-backpack'), caption: 'tim anjing gendong tas kucing', date: 'Demi Bobo' },
          { src: cldPhoto('animals/puppy-and-kitten'), caption: 'anjing & kucing satu frame', date: 'Akur Banget' },
          { src: cldPhoto('animals/dog-coffee'), caption: 'melotot pengen ikut ngopi', date: 'Tim Anjing' },
          { src: cldPhoto('animals/black-cat-scritches'), caption: 'kucing item minta dielus', date: 'Kucing Jalanan' },
          { src: cldPhoto('animals/kittens-nasi'), caption: 'pengawal nasi bungkus', date: 'Gemes Banget' },
        ],
      },
      {
        id: 'misi-makan',
        label: 'POKCOY_&_ICIP',
        count: 24,
        summary: 'Ade tuh susah banget makan tapi doyan icip-icip, maunya nggak ketebak, harus diingetin mulu. Paling kuinget jelas pokcoy rebus! Apa pun permintaanmu soal makanan nggak bakal pernah kutolak.',
        photos: [
          { src: cldPhoto('food/ade-fruit-golden'), caption: 'ngemil buah pas golden hour', date: 'Sore Hari' },
          { src: cldPhoto('food/floor-plecing-couple'), caption: 'lesehan makan plecing kangkung', date: 'Makan di Rumah' },
          { src: cldPhoto('food/ade-photo-sate'), caption: 'wajib foto sate dulu', date: 'Warung Sate' },
          { src: cldPhoto('food/tumis-pakis'), caption: 'tumis pakis favorit', date: 'Icip-Icip' },
          { src: cldPhoto('food/nasi-daun-pisang'), caption: 'nasi daun pisang berdua', date: 'Makan Siang' },
          { src: cldPhoto('food/nasi-merah-matching'), caption: 'nasi merah & sandal kembar', date: 'Santai Bareng' },
        ],
      },
    ] as ArchiveFolder[],
  },

  closingPolaroids: [
    {
      id: 'cl-1',
      src: cldPhoto('flowers/car-bouquet'),
      caption: 'buket mawar di mobil',
      date: 'Bunga Buat Ade',
      location: 'Di Dalam Mobil',
      backNote: 'Fakta paling jelas: Ade suka banget sama bunga. Liat dia seneng dapet buket mawar sambil aku sok pasang muka cemberut.',
      rotation: -9,
    },
    {
      id: 'cl-2',
      src: cldPhoto('couple/lumivox-boxing'),
      caption: 'pose tinju di photobooth',
      date: 'Photobooth Bareng',
      location: 'Lumivox Studio',
      backNote: 'Momen receh di dalam kotak kayu photobooth. Dua-duanya pasang muka galak tapi malah kelihatan kocak banget.',
      rotation: 8,
    },
    {
      id: 'cl-3',
      src: cldPhoto('food/ade-coffee-foam'),
      caption: 'kumis busa kopi susu',
      date: 'Ngopi Santai',
      location: 'Kafe Taman',
      backNote: 'Ekspresi paling gemes pas habis seruput es kopi susu terus busanya nempel semua di bibir. Selalu bikin ketawa tiap lihat foto ini.',
      rotation: -6,
    },
    {
      id: 'cl-4',
      src: cldPhoto('story/tuadi-macbook-flowers'),
      caption: 'ngoding ketiban bunga',
      date: 'Kerja di Kafe',
      location: 'Kafe Taman',
      backNote: 'Lagi serius buka MacBook di bawah pohon, tau-tau rambut udah penuh bunga kecil yang jatuh. Katanya cocok banget sama Ade yang suka bunga.',
      rotation: 10,
    },
    {
      id: 'cl-5',
      src: cldPhoto('flowers/ade-christmas-bouquet'),
      caption: 'ade & buket lily',
      date: 'Suka Banget Bunga',
      location: 'Malam Natal',
      backNote: 'Tiap kali dikasih bunga, wajahnya selalu langsung cerah. Makanya di kotak ini juga sengaja aku selipin banyak bunga.',
      rotation: 4,
    },
    {
      id: 'cl-6',
      src: cldPhoto('food/sate-tenda-couple'),
      caption: 'makan sate berdua',
      date: 'Kuliner Malam',
      location: 'Warung Sate',
      backNote: 'Sate sama lontong di warung tenda pinggir jalan. Sederhana banget, tapi selalu jadi salah satu momen makan paling seru bareng kamu.',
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
    stampPhoto: cldThumb('couple/warung-sunlight', 480),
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
