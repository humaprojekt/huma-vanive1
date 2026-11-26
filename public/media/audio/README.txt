Cara memasang lagu asli untuk Bridging 2 (Pemutar Vinyl & Lirik Berjalan):

1. Simpan file audio kamu di folder ini, misalnya:
   public/media/audio/lagu-kita.mp3

2. Buka `src/data/song.ts`, lalu ubah:
   audioUrl: '/media/audio/lagu-kita.mp3'

3. Sesuaikan `title`, `artist`, dan daftar `lyrics` beserta timestamp `time` (dalam detik).
   Pemutar vinyl, jarum kuningan, equalizer, progress bar, dan sorotan lirik berjalan akan otomatis sinkron!
