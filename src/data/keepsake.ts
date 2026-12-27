/**
 * ============================================================================
 * KEEPSAKE BOX, MILESTONES & PERSONAL FEELING LETTER DATA
 * ============================================================================
 * Edit file ini kalo mau ganti tanggal jadian, nama, cerita di kotak kenangan,
 * frame film 35mm, atau isi surat perasaan di akhir web.
 */

import { cldDinner, cldPhoto, cldVideo } from '../lib/cloudinary';

export interface MilestoneNode {
  year: string;
  label: string;
  accent?: boolean;
}

export interface FilmFrame {
  id: string;
  frameCode: string;
  src: string;
  /** Optional real video clip (.mp4) played live inside the 35mm cinema gate */
  videoSrc?: string;
  dateStamp: string;
  location: string;
  subtitle: string;
  kenBurns: 'zoom-in' | 'pan-right' | 'zoom-out' | 'pan-left';
}

export interface GiftClue {
  code: string;
  hint: string;
}

export interface DinnerInvitation {
  insertBadge: string;
  insertTitle: string;
  insertLead: string;
  insertCta: string;
  eyebrow: string;
  restaurantName: string;
  restaurantSubtitle: string;
  meaningNote: string;
  headline: string;
  intro: string;
  dayDate: string;
  time: string;
  address: string;
  mapsUrl: string;
  menuUrl: string;
  dressCodeTitle: string;
  dressCodeNote: string;
  dressCodeSwatches: { label: string; hex: string }[];
  confirmButtonLabel: string;
  confirmedStampTop: string;
  confirmedStampBottom: string;
  heroPhoto: string;
  galleryPhotos: { src: string; alt: string }[];
}

export const KEEPSAKE_DATA = {
  /** Format YYYY-MM-DD (resmi jadian sejak 30 November 2025) */
  anniversaryStartDate: '2025-11-30',

  /** ACT 0: VINTAGE WOODEN KEEPSAKE BOX */
  box: {
    eyebrow: 'A KEEPSAKE FOR OUR ANNIVERSARY',
    plaqueTitle: 'Kotak Kenangan Kita',
    plaqueSubtitle: 'TUADI & ADE · VOLUME 01',
    plaqueDate: 'SEJAK 30 NOV 2025',
    closedPrompt: 'klik pita atau kotak ini buat buka',
    loopWhisper: 'Putaran ke-{n} · mau diulang berapa kali pun, tetap seru sama kamu.',
    openHint: 'klik isi kotak, atau scroll ke bawah ↓',
    openBookCta: 'Buka Bukunya',

    /** Taped keepsakes inside the open wooden lid */
    lidTickets: [
      { code: 'OSIS', title: 'KETUA & SEKRETARIS', subtitle: 'awal yang telat kusadari' },
      { code: '30 NOV', title: 'TUADI & ADE · 2025', subtitle: 'hari kita resmi jadian' },
    ],
    lidFlowerCaption: 'bunga buat Ade yang suka banget sama bunga',

    /** Twine-tied opening note inside the wooden box */
    boxNote: {
      badge: 'CATATAN DI DALAM KOTAK',
      title: 'Buat Ade, sebelum buka bukunya...',
      date: '30 November 2025',
      body: [
        'Aku tau ini agak telat dari tanggal anniv kita, tapi aku tetep pengen nunjukin perasaanku lewat kotak kecil ini. Sengaja aku selipin bunga juga di dalamnya, soalnya aku tau kamu suka banget sama bunga.',
        'Isinya potongan momen kita dari jaman SMK, salah paham wisuda yang lucu, sampe hal-hal kecil yang bikin kita tumbuh bareng. Santai aja bacanya pelan-pelan ya, De.',
      ],
      signature: 'Tuadi',
    },
  },

  /** ACT 1 BRIDGE: "HOW FAR WE'VE BEEN" MILESTONE RIBBON */
  milestones: {
    eyebrow: 'HOW FAR WE’VE BEEN · SEJAUH INI BARENG',
    headline: 'Dari ruang OSIS sampai sejauh ini bareng.',
    stats: [
      { key: 'days', label: 'HARI BARENG', fallbackValue: '365+' },
      { key: 'places', label: 'JEJAK TEMPAT', value: '8+' },
      { key: 'cups', label: 'KOPI & ICIP', value: '∞' },
      { key: 'chapters', label: 'BAB CERITA', value: '04' },
    ],
    timeline: [
      { year: 'MASA SMK', label: 'Ketua & Sekretaris' },
      { year: '4 THN KULIAH', label: 'Hayam Wuruk' },
      { year: 'WISUDA', label: 'Salah Kostum' },
      { year: '30 NOV 2025', label: 'Resmi Jadian', accent: true },
      { year: '∞', label: 'Lanjut Terus', accent: true },
    ] as MilestoneNode[],
  },

  /** ACT 2.5: WATCHABLE 35MM ANALOG MEMORY FILM ROLL */
  filmRoll: {
    eyebrow: '35MM MEMORY REEL · ROLL 01',
    title: 'Kilas Balik Momen Kita',
    stockCode: 'KODAK PORTRA 400 · 35MM',
    playLabel: 'Putar Filmnya',
    replayLabel: 'Putar Ulang',
    skipToLetterLabel: 'Lanjut ke Surat Buat Ade ↓',
    endTitle: 'End of Roll 01',
    endSubtitle: 'masih banyak momen kosong yang pengen kita isi bareng.',
    frameDurationMs: 3600,
    frames: [
      {
        id: 'fr-01',
        frameCode: '01A',
        src: cldPhoto('smk/smk-batik-2018'),
        dateStamp: "'18 · 10 · 16",
        location: 'MASA SMK',
        subtitle: 'Mulai dari satu sekolah, untung akhirnya ketemu lagi.',
        kenBurns: 'zoom-in',
      },
      {
        id: 'fr-02',
        frameCode: '02A',
        src: cldPhoto('couple/vid-8509-poster'),
        videoSrc: cldVideo('couple-8509'),
        dateStamp: "'26 · 02 · 15",
        location: 'ANTAR ADE',
        subtitle: 'Rasa excited tiap bonceng kamu nggak pernah berubah.',
        kenBurns: 'pan-right',
      },
      {
        id: 'fr-03',
        frameCode: '03A',
        src: cldPhoto('story/video-01-poster'),
        videoSrc: cldVideo('memory-clip-01'),
        dateStamp: "'26 · 07 · 07",
        location: 'RASA × LOGIKA',
        subtitle: 'Satunya pake rasa, satunya pake logika.',
        kenBurns: 'zoom-out',
      },
      {
        id: 'fr-04',
        frameCode: '04A',
        src: cldPhoto('story/cafe-workdate-poster'),
        videoSrc: cldVideo('cafe-workdate'),
        dateStamp: "'26 · 09 · 15",
        location: 'WORK DATE',
        subtitle: 'Nongkrong sambil kerja bareng, tetap sempat bercanda.',
        kenBurns: 'pan-left',
      },
      {
        id: 'fr-05',
        frameCode: '05A',
        src: cldPhoto('food/vid-3080-poster'),
        videoSrc: cldVideo('food-3080'),
        dateStamp: "'26 · MISI MAKAN",
        location: 'ICIP-ICIP',
        subtitle: 'Apa pun yang Ade pengen icip, ayo kita cari bareng.',
        kenBurns: 'zoom-in',
      },
      {
        id: 'fr-06',
        frameCode: '06A',
        src: cldPhoto('animals/vid-1104-poster'),
        videoSrc: cldVideo('animals-1104'),
        dateStamp: "'26 · BOBO & PAWS",
        location: 'BOBO & PAWS',
        subtitle: 'Dari tim anjing, akhirnya ngerasain punya Bobo.',
        kenBurns: 'zoom-in',
      },
      {
        id: 'fr-07',
        frameCode: '07A',
        src: cldPhoto('couple/vid-8238-poster'),
        videoSrc: cldVideo('couple-8238'),
        dateStamp: "'26 · UNTUK ADE",
        location: 'BUNGA BUAT ADE',
        subtitle: 'Bunga buat Ade yang suka banget sama bunga.',
        kenBurns: 'zoom-out',
      },
    ] as FilmFrame[],
  },

  /** ACT 3: UNLIMITED HORIZON & CLICKABLE FEELING LETTER */
  horizon: {
    eyebrow: 'UNLIMITED JOURNEY · NEXT CHAPTER',
    headline: 'Sejauh ini udah seru banget, tapi perjalanan kita masih panjang.',

    /** Floating Wax-Sealed Envelope */
    envelope: {
      topScript: 'Untuk Ade',
      subTitle: 'SEBUAH SURAT KECIL DARI TUADI',
      waxInitials: 'T & A',
      bottomLine1: 'VOLUME 02 · UNWRITTEN CHAPTERS',
      bottomLine2: 'klik amplop atau segel lilin buat buka suratnya',
      openedBottomLine: 'klik amplop atau kertas surat buat baca lagi',
    },
  },

  /**
   * ==========================================================================
   * SURAT PERASAANKU (PERSONAL FEELING LETTER)
   * Nanti bisa diganti atau ditambah langsung dengan kata-kata aslimu ya!
   * ==========================================================================
   */
  feelingLetter: {
    eyebrow: 'PRIVATE LETTER · BUAT ADE',
    dateLabel: 'ANNIVERSARY KITA · VOLUME 01',
    title: 'Buat Ade',
    salutation: 'Hai De,',
    paragraphs: [
      'Aku tau ini agak telat dari tanggal 30 November kita, tapi aku tetep pengen bikin sesuatu yang beneran nyimpen cerita kita dan nunjukin gimana perasaanku ke kamu. Makasih ya udah mau jalan sejauh ini bareng aku.',
      'Kalo dipikir-pikir lucu banget perjalanan kita. Dari jaman SMK jadi ketua OSIS dan sekretaris yang waktu itu aku telat sadar kalo suka kamu, sempat 4 tahun nggak ada kabar dan cuma ketemu sekali di Ayam Taliwang Hayam Wuruk, sampe salah paham photoshoot wisuda pake baju casual tanpa toga. Dari yang awalnya cuma pengen balas hutang kopi, eh malah beneran serius berjuang 3 sampai 5 bulan biar bisa sama kamu.',
      'Kita tuh sebenernya beda banget. Kamu fotografer yang kerja pake rasa, aku programmer yang kerjanya pake logika. Kamu suka kucing dan suka banget sama bunga, sementara aku seumur hidup cuma tau anjing sampe akhirnya ada Bobo di rumah. Kamu susah makan tapi seneng icip-icip, sampe pokcoy rebus aja jadi momen yang paling kuinget. Tapi anehnya, semua perbedaan itu nggak pernah jadi masalah, malah bikin semuanya terasa manis.',
      'Satu hal yang selalu aku minta ke Tuhan, semoga aku selalu dikasih kesehatan, kekuatan, dan kemakmuran biar bisa terus jaga kamu, nemenin kamu ngejob dengan aman di jalan, dan selalu sigap kasih kamu makanan yang layak tanpa pernah nolak permintaanmu. Makasih udah sabar, udah mau tumbuh bareng, dan udah selalu bikin hari-hariku lebih hangat. Yuk kita lanjutin perjalanan kita ke depan, yang penting bareng terus.',
      'Oh iya De, aku juga udah siapin satu malam khusus buat kita berdua biar bisa makan bareng dengan tenang dan rayain perjalanan kita sejauh ini. Buka kartu kecil di bawah ini ya, jadwalnya udah aku kunciin buat kamu.',
    ],
    secretPsPrompt: 'ada catatan tambahan dikit di bawah (klik buat buka)',
    secretPsText:
      'P.S. Kalo waktu bisa diulang lagi dari jaman wisuda kemarin, aku tetep bakal salah kostum pake baju casual, tetep bakal ajak kamu ngopi, dan tetep bakal milih kamu lagi.',
    signOff: 'Sayang selalu,',
    signature: 'Tuadi',
    footerStamp: 'DISIMPAN SELAMANYA · TUADI & ADE',
  },

  /**
   * ==========================================================================
   * DINNER DATE INVITATION CARD (YUME 夢 · Japanese Dining, Denpasar)
   * Lembar kedua di dalam amplop surat, menginformasikan jadwal ngedate.
   * ==========================================================================
   */
  dinnerInvitation: {
    insertBadge: 'KARTU SELIPAN · DI DALAM AMPLOP',
    insertTitle: 'Ada satu jadwal yang udah aku kunciin buat kita.',
    insertLead: 'Senin, 28 Desember · 19.00 WITA · YUME 夢',
    insertCta: 'Buka Kartu Dinner Kita',
    eyebrow: 'DINNER DATE · CONFIRMED',
    restaurantName: 'YUME 夢',
    restaurantSubtitle: 'Japanese Dining · Renon, Denpasar',
    meaningNote: 'Yume (夢) artinya mimpi',
    headline: 'Jadwal Ngedate Kita',
    intro:
      'Tempatnya tenang, lampunya hangat, dan makanannya enak buat kita icip-icip pelan-pelan. Kamu nggak perlu mikirin apa-apa lagi, tinggal siap-siap aja buat Senin malam nanti.',
    dayDate: 'Senin, 28 Desember',
    time: '19.00 WITA',
    address: 'Jl. Cok Agung Tresna No. 106, Panjer, Renon, Denpasar',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=YUME+Japanese+Dining+Jl.+Cok+Agung+Tresna+No.106+Denpasar+Bali',
    menuUrl: 'https://yume-l-japanese-dining.menujoys.com/',
    dressCodeTitle: 'Nuansa Putih / Pink',
    dressCodeNote:
      'Pake baju nuansa putih atau pink ya De, biar makin manis dan kompak buat foto bareng nanti.',
    dressCodeSwatches: [
      { label: 'Ivory White', hex: '#FAF6EE' },
      { label: 'Soft Blush Pink', hex: '#F0C4CE' },
    ],
    confirmButtonLabel: 'Siap, sampai ketemu Senin',
    confirmedStampTop: 'LOCKED IN · OUR DATE',
    confirmedStampBottom: 'SENIN 28 DES · 19.00 WITA',
    heroPhoto: cldDinner('yume-interior', 1400),
    galleryPhotos: [
      {
        src: cldDinner('yume-platter', 900),
        alt: 'Platter sashimi dan sushi YUME dengan hiasan bunga kecil',
      },
      {
        src: cldDinner('yume-table', 900),
        alt: 'Detail meja kayu berukir YUME dan ocha dingin',
      },
    ],
  } as DinnerInvitation,

  /** ACT 3B: REAL-LIFE GIFT CLUE CARD (Before the final Time-Loop card) */
  realLifeGift: {
    eyebrow: 'ONE MORE THING · DI DUNIA NYATA',
    headline: 'Nggak cuma di layar, ada kado beneran yang nungguin kamu.',
    clues: [
      {
        code: 'CLUE 01',
        hint: 'Hal yang paling bikin wajahmu langsung cerah, kali ini datang seratus sekaligus.',
      },
      {
        code: 'CLUE 02',
        hint: 'Sepasang teman baru buat melangkah makin cantik di Senin malam nanti.',
      },
    ] as GiftClue[],
  },

  /** ACT 4: SEAMLESS TIME-LOOP OUTRO */
  timeLoop: {
    eyebrow: 'TIME LOOP · BALIK KE AWAL',
    quote: '“Cerita kita nggak berhenti di sini. Ini cuma tutup kotak sementara, sebelum kita mulai lagi dari awal.”',
    buttonLabel: 'TUTUP KOTAK & MULAI LAGI DARI AWAL',
    rewindingLabel: 'Nyimpen kenangan balik ke dalam kotak...',
  },
};

/** Helper to compute days together from anniversaryStartDate */
export function getDaysTogether(startDateStr: string = KEEPSAKE_DATA.anniversaryStartDate): number {
  const start = new Date(`${startDateStr}T00:00:00`);
  if (Number.isNaN(start.getTime())) return 365;
  const now = new Date();
  const diffMs = Math.max(0, now.getTime() - start.getTime());
  return Math.max(1, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}
