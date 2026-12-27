import { cldPhoto } from '../lib/cloudinary';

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
  hintLabel: 'Klik pin buat lihat ceritanya',
  pins: [
    {
      id: 'pin-1',
      label: 'Antar Ngejob',
      count: 29,
      side: 'left',
      xPct: 22,
      yPct: 19,
      src: cldPhoto('couple/motor-ngejob'),
      previewStack: [cldPhoto('couple/all-white-couple'), cldPhoto('couple/warung-soto')],
      date: 'Tiap Ngejob',
      coords: '8.6705° LS · 115.2336° BT',
      story: 'Aku selalu mau nemenin dan antar Ade ngejob biar nggak kelelahan dan aman di jalan. Bukan karena aku bilang dia nggak bisa naik motor, tapi jujur rasa excited tiap bonceng dia tuh nggak pernah berubah.',
    },
    {
      id: 'pin-2',
      label: 'Primakara',
      count: 14,
      side: 'left',
      xPct: 54,
      yPct: 30,
      src: cldPhoto('story/primakara-stage'),
      previewStack: [cldPhoto('story/macbook-photobooth-clean'), cldPhoto('story/macbook-update')],
      date: '2026',
      coords: '8.6901° LS · 115.2266° BT',
      story: 'Acara tech di Primakara University. Duniaku yang isinya logika dan kode jadi jauh lebih seru karena ada Ade yang ikut hadir dan foto bareng di atas panggung.',
    },
    {
      id: 'pin-3',
      label: 'Sungai Hutan',
      count: 24,
      side: 'left',
      xPct: 22,
      yPct: 54,
      src: cldPhoto('story/ade-stream'),
      previewStack: [cldPhoto('story/video-01-poster'), cldPhoto('couple/waterfall-cockatoo')],
      date: '07 Juli 2026',
      coords: '8.3588° LS · 115.1360° BT',
      story: 'Liat Ade di dunianya sendiri sebagai fotografer. Pasang tripod di batu sungai, fokus nyari angle pake rasa. Keren banget tiap kali liat kamu lagi kerja.',
    },
    {
      id: 'pin-4',
      label: 'Indogrosir',
      count: 8,
      side: 'left',
      xPct: 64,
      yPct: 68,
      src: cldPhoto('story/indogrosir-ade'),
      previewStack: [cldPhoto('story/indogrosir-tuadi'), cldPhoto('couple/lumivox-strip')],
      date: 'Belanja Bareng',
      coords: '8.6500° LS · 115.2167° BT',
      story: 'Satu troli, satu lorong 06A, tapi gayanya beda banget. Ade udah kayak model majalah, sementara aku mentok di pose jempol. Hal receh kayak gini yang selalu bikin ketawa.',
    },
    {
      id: 'pin-5',
      label: 'Bobo',
      count: 18,
      side: 'right',
      xPct: 18,
      yPct: 21,
      src: cldPhoto('animals/bobo-closeup'),
      previewStack: [cldPhoto('animals/tuadi-cat-backpack'), cldPhoto('animals/kittens-broom')],
      date: 'Rumah Tuadi',
      coords: '8.6337° LS · 115.2692° BT',
      story: 'Bobo, kucing oren pertama yang dirawat Ade dari kecil, sekarang malah jadi berandalan gang di rumahku. Faktanya seumur hidup keluargaku cuma punya anjing, baru sejak pacaran sama Ade aku ngerasain punya kucing.',
    },
    {
      id: 'pin-6',
      label: 'Marine Park',
      count: 26,
      side: 'right',
      xPct: 62,
      yPct: 28,
      src: cldPhoto('marine-park/marine-selfie'),
      previewStack: [
        cldPhoto('marine-park/ade-aquarium'),
        cldPhoto('animals/capybara-couple'),
        cldPhoto('animals/capybara-tuadi'),
        cldPhoto('marine-park/ade-cockatoo'),
        cldPhoto('marine-park/aquarium-ray'),
        cldPhoto('marine-park/ade-palm-shades'),
      ],
      date: 'Liburan Bareng',
      coords: '8.5797° LS · 115.3469° BT',
      story: 'Seharian jalan di Marine Park. Dari lihat ikan pari di akuarium, foto bareng burung kakatua, sampai ketemu masbro capybara yang bikin Ade masang ekspresi curiga. Capek jalan tapi seru banget!',
    },
    {
      id: 'pin-7',
      label: 'Kucing & Anjing',
      count: 25,
      side: 'right',
      xPct: 33,
      yPct: 50,
      src: cldPhoto('animals/puppy-and-kitten'),
      previewStack: [cldPhoto('animals/dog-squish'), cldPhoto('animals/black-cat-scritches')],
      date: 'Kucing & Anjing',
      coords: '8.6500° LS · 115.2167° BT',
      story: 'Satunya tim kucing, satunya dari lahir selalu punya anjing. Lagi-lagi kita beda, tapi nggak apa-apa, justru ini yang bikin rasanya makin manis.',
    },
    {
      id: 'pin-8',
      label: 'Misi Makan',
      count: 34,
      side: 'right',
      xPct: 66,
      yPct: 68,
      src: cldPhoto('food/pokcoy-rebus'),
      previewStack: [
        cldPhoto('food/plecing-kangkung-plate'),
        cldPhoto('food/ade-foto-makanan'),
        cldPhoto('food/durian-couple'),
        cldPhoto('food/nasi-campur'),
        cldPhoto('food/buah-lontar'),
      ],
      date: 'Prinsip Sakral',
      coords: '8.6344° LS · 115.2326° BT',
      story: 'Ade tuh susah banget makan tapi doyan icip-icip, maunya nggak ketebak, dan harus diingetin mulu. Paling diinget jelas pokcoy rebus! Prinsip sakralku, apa pun permintaan Ade soal makanan nggak bakal pernah kutolak.',
    },
  ] as MemoryPin[],
};
