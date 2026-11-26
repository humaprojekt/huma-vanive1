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
   * Letakkan file audio sungguhan di `public/media/audio/lagu-kita.mp3`
   * lalu isi audioUrl: '/media/audio/lagu-kita.mp3'.
   * Jika kosong (null), pemutar otomatis memakai mode demo hangat + animasi lirik penuh!
   */
  audioUrl: string | null;
  durationSec: number;
  lyricsEyebrow: string;
  scrollHint: string;
  lyrics: LyricLine[];
}

export const SONG_DATA: SongConfig = {
  badge: 'SEDANG DIPUTAR · LAGU KITA',
  title: 'Lagu Untuk Sore Ini',
  artist: 'Artis Pilihan Kita · Trek 01',
  albumSide: 'SIDE A',
  coverArt: '/media/photos/couple_cafe.jpg',
  audioUrl: null,
  durationSec: 64,
  lyricsEyebrow: 'LIRIK BERJALAN · TULISAN PILIHAN',
  scrollHint: 'gulir pelan untuk membaca kartu pos terakhir ↓',
  lyrics: [
    { time: 0, text: 'Di antara riuh sore yang pelan mereda,' },
    { time: 6, text: 'kita simpan tawa di sudut paling tenang.' },
    { time: 12, text: 'Ada kamu yang selalu jadi tempat pulang paling hangat.' },
    { time: 19, text: 'Menemani setiap halaman yang belum sempat ditulis,' },
    { time: 26, text: 'dari kopi Selasa hujan sampai senja di tepi pulau.' },
    { time: 33, text: 'Tak perlu terburu-buru mengejar hari esok,' },
    { time: 40, text: 'selama langkah kita masih seirama pelan-pelan.' },
    { time: 48, text: 'Semua hari biasa terasa cukup bila dijalani berdua,' },
    { time: 56, text: 'tersimpan rapi di antara lembaran waktu kita.' },
  ],
};
