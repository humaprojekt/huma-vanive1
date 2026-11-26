export interface MemoryPin {
  id: string;
  label: string;
  count: number;
  side: 'left' | 'right';
  xPct: number;
  yPct: number;
  src: string;
  previewStack: string[];
  date: string;
  coords: string;
  story: string;
}

export const MEMORY_MAP_DATA = {
  backLabel: 'Album',
  headerTitle: 'PETA KENANGAN KENCAN KITA',
  totalLabel: '343 FOTO TERSEMAT · 8 TEMPAT',
  hintLabel: 'Ketuk tiap pin untuk buka foto & cerita',
  pins: [
    {
      id: 'pin-1',
      label: 'Kafe Pertama',
      count: 37,
      side: 'left',
      xPct: 16,
      yPct: 19,
      src: '/media/photos/couple_window.jpg',
      previewStack: ['/media/photos/couple_table.jpg', '/media/photos/couple_cafe.jpg'],
      date: '14 Oktober 2022',
      coords: '8.6500° LS · 115.2167° BT',
      story: 'Kedai kecil di sudut jalan tempat kita berteduh dari hujan Selasa dan lupa waktu selama tiga jam penuh.',
    },
    {
      id: 'pin-2',
      label: 'Jalan Matcha',
      count: 65,
      side: 'left',
      xPct: 54,
      yPct: 30,
      src: '/media/photos/matcha_hands.jpg',
      previewStack: ['/media/photos/couple_table.jpg', '/media/photos/bloom_tree.jpg'],
      date: 'Setiap Akhir Pekan',
      coords: '8.6478° LS · 115.1385° BT',
      story: 'Rute jalan kaki favorit sambil memegang dua gelas es matcha kurang gula dan mengomentari setiap kafe lucu yang lewat.',
    },
    {
      id: 'pin-3',
      label: 'Taman Minggu',
      count: 12,
      side: 'left',
      xPct: 22,
      yPct: 54,
      src: '/media/photos/forest_walk.jpg',
      previewStack: ['/media/photos/bloom_tree.jpg', '/media/photos/evening_sky_2.jpg'],
      date: '18 Februari 2023',
      coords: '8.5069° LS · 115.2625° BT',
      story: 'Jalan setapak rindang untuk kabur sebentar dari bising kota, duduk di bangku kayu sambil mendengarkan playlist baru.',
    },
    {
      id: 'pin-4',
      label: 'Jalan Bunga',
      count: 23,
      side: 'left',
      xPct: 64,
      yPct: 68,
      src: '/media/photos/bloom_tree.jpg',
      previewStack: ['/media/photos/matcha_hands.jpg', '/media/photos/evening_sky_1.jpg'],
      date: '12 Mei 2023',
      coords: '8.5192° LS · 115.2633° BT',
      story: 'Pohon bunga ungu yang mekar rimbun di pinggir jalan—terlalu cantik jadi kita berhenti khusus untuk mengambil potretnya.',
    },
    {
      id: 'pin-5',
      label: 'Danau Pegunungan',
      count: 98,
      side: 'right',
      xPct: 18,
      yPct: 21,
      src: '/media/photos/lake_whistler.jpg',
      previewStack: ['/media/photos/forest_walk.jpg', '/media/photos/couple_cafe.jpg'],
      date: '22 September 2023',
      coords: '8.2752° LS · 115.1668° BT',
      story: 'Udara sejuk berkabut tipis, air danau hijau kebiruan, dan termos kopi hangat yang kita bawa dari pagi.',
    },
    {
      id: 'pin-6',
      label: 'Senja Rooftop',
      count: 42,
      side: 'right',
      xPct: 62,
      yPct: 28,
      src: '/media/photos/evening_sky_1.jpg',
      previewStack: ['/media/photos/evening_sky_2.jpg', '/media/photos/couple_window.jpg'],
      date: '09 Maret 2024',
      coords: '8.8291° LS · 115.0849° BT',
      story: 'Langit sore berwarna persik keunguan yang bikin kita diam beberapa menit cuma buat menikmati angin.',
    },
    {
      id: 'pin-7',
      label: 'Kucing Gang',
      count: 10,
      side: 'right',
      xPct: 33,
      yPct: 50,
      src: '/media/photos/street_cat.jpg',
      previewStack: ['/media/photos/monochrome_studio.jpg', '/media/photos/matcha_hands.jpg'],
      date: '04 Juli 2024',
      coords: '8.6594° LS · 115.1301° BT',
      story: 'Penjaga gang kecil dekat toko roti favorit—selalu menyambut dengan duduk manis di dekat kaki kita.',
    },
    {
      id: 'pin-8',
      label: 'Hari Jadi',
      count: 56,
      side: 'right',
      xPct: 66,
      yPct: 68,
      src: '/media/photos/couple_cafe.jpg',
      previewStack: ['/media/photos/couple_window.jpg', '/media/photos/couple_table.jpg'],
      date: '14 Oktober 2024',
      coords: '8.5069° LS · 115.2625° BT',
      story: 'Merayakan tahun berikutnya dengan cara paling sederhana: sarapan santai, tawa hangat, dan saling membaca catatan kecil.',
    },
  ] as MemoryPin[],
};
