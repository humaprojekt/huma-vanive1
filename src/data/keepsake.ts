/**
 * ============================================================================
 * KEEPSAKE BOX, MILESTONES & PERSONAL FEELING LETTER DATA
 * ============================================================================
 * Edit file ini kalo mau ganti tanggal jadian, nama, cerita di kotak kenangan,
 * frame film 35mm, atau isi surat perasaan di akhir web.
 */

export interface MilestoneNode {
  year: string;
  label: string;
  sublabel: string;
  accent?: boolean;
}

export interface UnwrittenPromise {
  code: string;
  title: string;
  note: string;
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
    closedSubPrompt: 'nyalain suaranya ya biar makin kerasa suasananya',
    loopWhisper: 'Putaran ke-{n} · mau diulang berapa kali pun, tetap seru sama kamu.',
    openHint: 'klik barang di dalam kotak, atau scroll pelan ke bawah buat buka bukunya ↓',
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

    /** Antique key tag inside the box */
    keyTooltip: 'Langsung lompat ke surat perasaan di akhir',
  },

  /** ACT 1 BRIDGE: "HOW FAR WE'VE BEEN" MILESTONE RIBBON */
  milestones: {
    eyebrow: 'HOW FAR WE’VE BEEN · SEJAUH INI BARENG',
    headline: 'Dari satu ruang OSIS, sempat lost contact 4 tahun, sampe akhirnya bisa jalan bareng sejauh ini.',
    stats: [
      { key: 'days', label: 'HARI RESMI BARENG', fallbackValue: '365+' },
      { key: 'places', label: 'MOMEN & TEMPAT', value: '8+' },
      { key: 'cups', label: 'HUTANG KOPI & ICIP-ICIP', value: '∞' },
      { key: 'chapters', label: 'BAB TERSIMPAN', value: '04' },
    ],
    timeline: [
      { year: 'MASA SMK', label: 'Ketua & Sekretaris', sublabel: 'Satu OSIS, tapi aku telat sadar kalo suka kamu' },
      { year: '4 THN KULIAH', label: 'Hayam Wuruk', sublabel: 'Ketemu sekali di Ayam Taliwang, say hi, selfie, udah' },
      { year: 'WISUDA', label: 'Salah Paham Lucu', sublabel: 'Photoshoot pake baju casual, lupa bawa toga' },
      { year: '30 NOV 2025', label: 'Resmi Jadian', sublabel: 'Setelah 3 sampai 5 bulan serius berjuang', accent: true },
      { year: '∞', label: 'Unlimited Journey', sublabel: 'Masih banyak hal seru yang pengen kita lakuin bareng', accent: true },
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
    endSubtitle: 'dan masih banyak banget momen kosong yang pengen kita isi bareng.',
    frameDurationMs: 3600,
    frames: [
      {
        id: 'fr-01',
        frameCode: '01A',
        src: '/media/photos/smk/smk-batik-2018.jpg',
        dateStamp: "'18 · 10 · 16",
        location: 'MASA SMK · KETUA & SEKRETARIS OSIS',
        subtitle: 'Mulai dari satu sekolah dan satu OSIS, dulu telat sadar, untung akhirnya ketemu lagi.',
        kenBurns: 'zoom-in',
      },
      {
        id: 'fr-02',
        frameCode: '02A',
        src: '/media/photos/couple/vid-8509-poster.jpg',
        videoSrc: '/media/videos/couple-8509.mp4',
        dateStamp: "'26 · 02 · 15",
        location: 'ANTAR & BONCENG ADE',
        subtitle: 'Bukan karena kamu nggak bisa naik motor, tapi rasa excited pas bonceng kamu tuh nggak pernah berubah.',
        kenBurns: 'pan-right',
      },
      {
        id: 'fr-03',
        frameCode: '03A',
        src: '/media/photos/story/video-01-poster.jpg',
        videoSrc: '/media/videos/memory-clip-01.mp4',
        dateStamp: "'26 · 07 · 07",
        location: 'PHOTOGRAPHER × PROGRAMMER',
        subtitle: 'Satunya pake rasa di balik kamera, satunya pake logika. Beda banget, tapi kita berhasil bareng.',
        kenBurns: 'zoom-out',
      },
      {
        id: 'fr-04',
        frameCode: '04A',
        src: '/media/photos/food/durian-couple.jpg',
        dateStamp: "'26 · MISI MAKAN",
        location: 'ICIP-ICIP & POKCOY REBUS',
        subtitle: 'Apa pun yang Ade pengen makan nggak bakal pernah aku tolak. Dari pokcoy rebus sampe durian.',
        kenBurns: 'pan-left',
      },
      {
        id: 'fr-05',
        frameCode: '05A',
        src: '/media/photos/animals/vid-1104-poster.jpg',
        videoSrc: '/media/videos/animals-1104.mp4',
        dateStamp: "'26 · BOBO & PAWS",
        location: 'TIM ANJING × TIM KUCING',
        subtitle: 'Seumur hidup cuma pernah punya anjing, sampe pacaran sama Ade baru ngerasain punya Bobo.',
        kenBurns: 'zoom-in',
      },
      {
        id: 'fr-06',
        frameCode: '06A',
        src: '/media/photos/couple/vid-8238-poster.jpg',
        videoSrc: '/media/videos/couple-8238.mp4',
        dateStamp: "'26 · UNTUK ADE",
        location: 'BUNGA BUAT ADE',
        subtitle: 'Bunga di telinga buat Ade yang suka banget sama bunga. Makasih udah jalan sejauh ini bareng aku.',
        kenBurns: 'zoom-out',
      },
    ] as FilmFrame[],
  },

  /** ACT 3: UNLIMITED HORIZON & CLICKABLE FEELING LETTER */
  horizon: {
    eyebrow: 'UNLIMITED JOURNEY · NEXT CHAPTER',
    headline: 'Sejauh ini udah seru banget, tapi perjalanan kita masih panjang.',
    subheadline:
      'Sengaja aku taruh surat ini di tengah padang bunga, karena aku tau kamu suka banget sama bunga. Semua yang di kotak tadi baru awal, masih banyak hari yang pengen aku lewatin bareng kamu.',

    /** Floating Wax-Sealed Envelope */
    envelope: {
      topScript: 'Untuk Ade',
      subTitle: 'SEBUAH SURAT KECIL DARI TUADI',
      waxInitials: 'T & A',
      bottomLine1: 'VOLUME 02 · UNWRITTEN CHAPTERS',
      bottomLine2: 'klik segel lilin atau tulisan di bawah buat baca isi suratku',
    },

    /** Clickable words at the end of the experience */
    clickableWords: {
      lead: 'Ada beberapa hal yang pengen aku sampaikan langsung ke kamu.',
      triggerText: 'Klik di sini buat baca perasaanku ke kamu',
      openedTriggerText: 'Baca lagi surat dariku',
    },

    /** Unwritten future promises / next adventures */
    unwrittenTitle: 'VOLUME 02 · HAL-HAL YANG PENGEN TERUS KITA LAKUIN',
    promises: [
      {
        code: '01',
        title: 'Tetep Jadi Tukang Boncengmu',
        note: 'Bukan karena kamu nggak bisa naik motor, tapi nemenin kamu ngejob, mastiin kamu aman di jalan, dan rasa excited tiap bonceng kamu nggak bakal berubah.',
      },
      {
        code: '02',
        title: 'Janji Soal Makanan Ade',
        note: 'Semoga aku selalu dikasih kekuatan, rezeki, dan kesehatan biar selalu sigap nurutin apa pun yang Ade pengen icip, dari pokcoy rebus sampe apa pun itu.',
      },
      {
        code: '∞',
        title: 'Unlimited Journey',
        note: 'Isi kepala kita boleh beda jauh, tapi ke mana pun nanti kita melangkah, aku pengen tetep tumbuh dan jalan bareng kamu.',
      },
    ] as UnwrittenPromise[],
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
      'Satu hal yang selalu aku minta ke Tuhan, semoga aku selalu dikasih kesehatan, kekuatan, dan kemakmuran biar bisa terus jaga kamu, nemenin kamu ngejob dengan aman di jalan, dan selalu sigap kasih kamu makanan yang layak tanpa pernah nolak permintaanmu. Makasih udah sabar, udah mau tumbuh bareng, dan udah selalu bikin hari-hariku lebih hangat. Yuk kita lanjutin perjalanan kita ke depan, pelan-pelan aja, yang penting bareng terus.',
    ],
    secretPsPrompt: 'ada catatan tambahan dikit di bawah (klik buat buka)',
    secretPsText:
      'P.S. Kalo waktu bisa diulang lagi dari jaman wisuda kemarin, aku tetep bakal salah kostum pake baju casual, tetep bakal ajak kamu ngopi, dan tetep bakal milih kamu lagi.',
    signOff: 'Sayang selalu,',
    signature: 'Tuadi',
    footerStamp: 'DISIMPAN SELAMANYA · TUADI & ADE',
  },

  /** ACT 4: SEAMLESS TIME-LOOP OUTRO */
  timeLoop: {
    eyebrow: 'TIME LOOP · BALIK KE AWAL',
    quote: '“Cerita kita nggak berhenti di sini. Ini cuma tutup kotak sementara, sebelum kita mulai lagi dari awal.”',
    buttonLabel: 'TUTUP KOTAK & MULAI LAGI DARI AWAL',
    scrollHint: 'atau scroll terus ke bawah buat nutup kotaknya otomatis ↓',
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
