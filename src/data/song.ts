import { cldPhoto } from '../lib/cloudinary';

export interface LyricLine {
  /** Waktu munculnya baris lirik dalam detik (mudah disesuaikan dengan MP3 asli nanti) */
  time: number;
  text: string;
}

export interface SongConfig {
  badge: string;
  title: string;
  artist: string;
  albumSide: string;
  coverArt: string;
  /**
   * Isi audioUrl dengan URL audio Cloudinary (misal hasil upload MP3 ke `vanive1/audio/...`)
   * atau path lokal. Jika kosong (null), pemutar otomatis memakai mode demo hangat + animasi lirik penuh!
   */
  audioUrl: string | null;
  durationSec: number;
  lyricsEyebrow: string;
  scrollHint: string;
  lyrics: LyricLine[];
}

export const SONG_DATA: SongConfig = {
  badge: 'SEDANG DIPUTAR · LAGU KITA',
  title: 'Lagu Buat Kamu',
  artist: 'Playlist Tuadi & Ade · Track 01',
  albumSide: 'SIDE A',
  coverArt: cldPhoto('couple/warung-sunlight', 800),
  audioUrl: null,
  durationSec: 64,
  lyricsEyebrow: 'LIRIK BERJALAN · PLAYLIST KITA',
  scrollHint: 'scroll pelan ke bawah buat nonton gulungan film 35mm kita ↓',
  lyrics: [
    { time: 0, text: 'Dari ruang OSIS yang dulu sempat kelewat,' },
    { time: 6, text: 'nggak nyangka kita bisa ketemu lagi kayak gini.' },
    { time: 12, text: 'Isi kepala kita boleh beda banget,' },
    { time: 19, text: 'satunya pake rasa, satunya pake logika.' },
    { time: 26, text: 'Tapi tiap bonceng kamu, rasanya selalu excited.' },
    { time: 33, text: 'Apa pun yang kamu pengen icip, ayo kita cari bareng.' },
    { time: 40, text: 'Ada Bobo di rumah, ada kamu di sampingku.' },
    { time: 48, text: 'Nggak perlu buru-buru, yang penting kita jalan bareng terus.' },
    { time: 56, text: 'Makasih ya udah bikin hari-hari biasa jadi kerasa hangat.' },
  ],
};
