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
  headerTitle: 'PETA KENANGAN TUADI & ADE',
  totalLabel: 'JEJAK CERITA · BALI & SEKITARNYA',
  hintLabel: 'Klik tiap pin buat lihat foto & ceritanya',
  pins: [
    {
      id: 'pin-1',
      label: 'Antar Ade Ngejob',
      count: 29,
      side: 'left',
      xPct: 22,
      yPct: 19,
      src: '/media/photos/couple/motor-ngejob.jpg',
      previewStack: ['/media/photos/couple/warung-sunlight.jpg', '/media/photos/couple/all-white-couple.jpg'],
      date: 'Tiap Ngejob',
      coords: '8.6705° LS · 115.2336° BT',
      story: 'Aku selalu mau nemenin dan antar Ade ngejob biar nggak kelelahan dan aman di jalan. Bukan karena aku bilang dia nggak bisa naik motor, tapi jujur rasa excited tiap bonceng dia tuh nggak pernah berubah.',
    },
    {
      id: 'pin-2',
      label: 'Primakara · Build With AI',
      count: 14,
      side: 'left',
      xPct: 54,
      yPct: 30,
      src: '/media/photos/story/primakara-stage.jpg',
      previewStack: ['/media/photos/story/macbook-photobooth-clean.jpg', '/media/photos/story/macbook-update.jpg'],
      date: '2026',
      coords: '8.6901° LS · 115.2266° BT',
      story: 'Acara tech di Primakara University. Duniaku yang isinya logika dan kode jadi jauh lebih seru karena ada Ade yang ikut hadir dan foto bareng di atas panggung.',
    },
    {
      id: 'pin-3',
      label: 'Sungai Hutan · Hunting Foto',
      count: 24,
      side: 'left',
      xPct: 22,
      yPct: 54,
      src: '/media/photos/story/ade-stream.jpg',
      previewStack: ['/media/photos/story/video-01-poster.jpg', '/media/photos/story/primakara-stage.jpg'],
      date: '07 Juli 2026',
      coords: '8.3588° LS · 115.1360° BT',
      story: 'Liat Ade di dunianya sendiri sebagai fotografer. Pasang tripod di batu sungai, fokus nyari angle pake rasa. Keren banget tiap kali liat kamu lagi kerja.',
    },
    {
      id: 'pin-4',
      label: 'Indogrosir · Lorong 06A',
      count: 8,
      side: 'left',
      xPct: 64,
      yPct: 68,
      src: '/media/photos/story/indogrosir-ade.jpg',
      previewStack: ['/media/photos/story/indogrosir-tuadi.jpg', '/media/photos/story/primakara-stage.jpg'],
      date: 'Belanja Bareng',
      coords: '8.6500° LS · 115.2167° BT',
      story: 'Satu troli, satu lorong 06A, tapi gayanya beda banget. Ade udah kayak model majalah, sementara aku mentok di pose jempol. Hal receh kayak gini yang selalu bikin ketawa.',
    },
    {
      id: 'pin-5',
      label: 'Bobo · Berandalan Gang',
      count: 18,
      side: 'right',
      xPct: 18,
      yPct: 21,
      src: '/media/photos/animals/bobo-closeup.jpg',
      previewStack: ['/media/photos/animals/tuadi-cat-backpack.jpg', '/media/photos/animals/kittens-broom.jpg'],
      date: 'Rumah Tuadi',
      coords: '8.6337° LS · 115.2692° BT',
      story: 'Bobo, kucing oren pertama yang dirawat Ade dari kecil, sekarang malah jadi berandalan gang di rumahku. Faktanya seumur hidup keluargaku cuma punya anjing, baru sejak pacaran sama Ade aku ngerasain punya kucing.',
    },
    {
      id: 'pin-6',
      label: 'Liburan ke Marine Park',
      count: 26,
      side: 'right',
      xPct: 62,
      yPct: 28,
      src: '/media/photos/marine-park/marine-selfie.jpg',
      previewStack: [
        '/media/photos/marine-park/ade-aquarium.jpg',
        '/media/photos/animals/capybara-couple.jpg',
        '/media/photos/marine-park/ade-cockatoo.jpg',
        '/media/photos/marine-park/aquarium-ray.jpg',
        '/media/photos/marine-park/ade-palm-shades.jpg',
      ],
      date: 'Liburan Bareng',
      coords: '8.5797° LS · 115.3469° BT',
      story: 'Seharian jalan di Marine Park. Dari lihat ikan pari di akuarium, foto bareng burung kakatua, sampai ketemu masbro capybara yang bikin Ade masang ekspresi curiga. Capek jalan tapi seru banget!',
    },
    {
      id: 'pin-7',
      label: 'Aku, Dia & Binatang',
      count: 25,
      side: 'right',
      xPct: 33,
      yPct: 50,
      src: '/media/photos/animals/puppy-and-kitten.jpg',
      previewStack: ['/media/photos/animals/dog-squish.jpg', '/media/photos/animals/black-cat-scritches.jpg'],
      date: 'Kucing & Anjing',
      coords: '8.6500° LS · 115.2167° BT',
      story: 'Satunya tim kucing, satunya dari lahir selalu punya anjing. Lagi-lagi kita beda, tapi nggak apa-apa, justru ini yang bikin rasanya makin manis.',
    },
    {
      id: 'pin-8',
      label: 'Misi Makan & Pokcoy Rebus',
      count: 34,
      side: 'right',
      xPct: 66,
      yPct: 68,
      src: '/media/photos/food/pokcoy-rebus.jpg',
      previewStack: [
        '/media/photos/food/floor-plecing-couple.jpg',
        '/media/photos/food/ade-photo-sate.jpg',
        '/media/photos/food/durian-couple.jpg',
        '/media/photos/food/nasi-daun-pisang.jpg',
        '/media/photos/food/kopi-kenangan-ade.jpg',
      ],
      date: 'Prinsip Sakral',
      coords: '8.6344° LS · 115.2326° BT',
      story: 'Ade tuh susah banget makan tapi doyan icip-icip, maunya nggak ketebak, dan harus diingetin mulu. Paling diinget jelas pokcoy rebus! Prinsip sakralku, apa pun permintaan Ade soal makanan nggak bakal pernah kutolak.',
    },
  ] as MemoryPin[],
};
