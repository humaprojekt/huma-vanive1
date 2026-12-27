import { cldAudio, cldPhoto } from '../lib/cloudinary';

export interface LyricLine {
  /** Waktu munculnya baris lirik dalam detik (ter-sync dengan MP3 asli) */
  time: number;
  text: string;
}

export interface SongConfig {
  badge: string;
  title: string;
  artist: string;
  albumSide: string;
  coverArt: string;
  audioUrl: string | null;
  /** Mulai langsung dari bagian reff/ikonik (detik) supaya langsung dapet feel-nya */
  startTimeSec: number;
  durationSec: number;
  lyricsEyebrow: string;
  scrollHint: string;
  lyrics: LyricLine[];
}

export interface AmbientBgmConfig {
  title: string;
  audioUrl: string;
  /** Mulai dari detik saat gitar & beat romantis-semangat langsung masuk */
  startTimeSec: number;
  /** Target comfortable background volume (0..1) */
  volume: number;
}

/**
 * Lagu latar romantis & semangat yang diputar halus selama halaman dijelajahi.
 * Mulai di detik 19 tepat saat gitar hangat masuk menuju beat utamanya di detik 29.
 */
export const AMBIENT_BGM: AmbientBgmConfig = {
  title: 'A Special Feeling',
  audioUrl: cldAudio('bgm-special-feeling'),
  startTimeSec: 19,
  volume: 0.28,
};

/**
 * Lagu utama di pemutar piringan hitam (Act 2):
 * Daniel Caesar feat. H.E.R. - Best Part
 * Mulai langsung dari detik 39 ("You're the coffee that I need in the morning..."
 * -> "I just wanna see how beautiful you are..." -> "If life is a movie, then you're the best part").
 */
export const SONG_DATA: SongConfig = {
  badge: 'SEDANG DIPUTAR · LAGU KITA',
  title: 'Best Part',
  artist: 'Daniel Caesar feat. H.E.R.',
  albumSide: 'SIDE A',
  coverArt: cldPhoto('couple/fruit-golden-selfie', 800),
  audioUrl: cldAudio('daniel-caesar-best-part'),
  startTimeSec: 39,
  durationSec: 211,
  lyricsEyebrow: 'LIRIK BERJALAN · BEST PART',
  scrollHint: 'lanjut ke rol film ↓',
  lyrics: [
    { time: 14.58, text: "You don't know, babe" },
    { time: 17.58, text: 'When you hold me, and kiss me slowly' },
    { time: 23.09, text: "It's the sweetest thing" },
    { time: 27.43, text: "And it don't change, if I had it my way" },
    { time: 34.06, text: 'You would know that you are' },
    { time: 39.65, text: "You're the coffee that I need in the morning" },
    { time: 42.73, text: "You're my sunshine in the rain when it's pouring" },
    { time: 46.05, text: "Won't you give yourself to me? Give it all, oh" },
    { time: 51.3, text: 'I just wanna see' },
    { time: 53.36, text: 'I just wanna see how beautiful you are' },
    { time: 59.77, text: "You know that I see it, I know you're a star" },
    { time: 66.11, text: "Where you go, I'll follow, no matter how far" },
    { time: 72.68, text: "If life is a movie, then you're the best part, oh" },
    { time: 82.25, text: "You're the best part, ooh" },
    { time: 91.41, text: "It's this sunrise, and those brown eyes, yes" },
    { time: 98.19, text: "You're the one that I desire" },
    { time: 104.39, text: 'When we wake up, and then we make love' },
    { time: 111.12, text: 'It makes me feel so nice' },
    { time: 116.33, text: "You're my water when I'm stuck in the desert" },
    { time: 119.48, text: "You're the Tylenol I take when my head hurts" },
    { time: 123.35, text: "You're the sunshine on my life" },
    { time: 130.34, text: 'I just wanna see how beautiful you are' },
    { time: 136.6, text: "You know that I see it, I know you're a star" },
    { time: 142.99, text: "Where you go, I'll follow, no matter how far" },
    { time: 149.22, text: "If life is a movie, then you're the best part" },
    { time: 158.96, text: "You're the best part" },
    { time: 167.72, text: "If you love me, won't you say something?" },
    { time: 174.07, text: "If you love me, won't you, won't you?" },
  ],
};
