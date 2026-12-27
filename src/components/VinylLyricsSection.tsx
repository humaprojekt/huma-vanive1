import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { SCRAPBOOK_DATA, type PolaroidItem } from '../data/scrapbook';
import { SONG_DATA } from '../data/song';
import { soundEngine } from '../lib/soundEngine';
import { PolaroidCard } from './Keepsakes';

interface VinylLyricsSectionProps {
  soundEnabled: boolean;
  onEnableSound: () => void;
  onSelectPolaroid: (item: PolaroidItem) => void;
  onPlayingChange?: (playing: boolean) => void;
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const VinylLyricsSection: React.FC<VinylLyricsSectionProps> = ({
  soundEnabled,
  onEnableSound,
  onSelectPolaroid,
  onPlayingChange,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(SONG_DATA.startTimeSec);
  const [duration, setDuration] = useState(SONG_DATA.durationSec);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasInitializedStartRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);

  // Notify parent (so site-wide ambient BGM smoothly ducks/pauses while Vinyl plays)
  useEffect(() => {
    onPlayingChange?.(isPlaying);
  }, [isPlaying, onPlayingChange]);

  // If global sound toggle in TopBar is muted while Vinyl is playing, pause Vinyl cleanly
  useEffect(() => {
    if (!soundEnabled && isPlaying) {
      setIsPlaying(false);
    }
  }, [soundEnabled, isPlaying]);

  // Determine current active lyric line index
  const activeIdx = SONG_DATA.lyrics.reduce((acc, line, idx) => {
    return currentTime >= line.time ? idx : acc;
  }, 0);

  // Handle real HTML5 audio (with smooth vinyl needle-drop fade-in at startTimeSec) OR warm demo mode
  useEffect(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    if (SONG_DATA.audioUrl && audioRef.current) {
      const audio = audioRef.current;
      if (isPlaying && soundEnabled) {
        if (!hasInitializedStartRef.current && SONG_DATA.startTimeSec > 0) {
          hasInitializedStartRef.current = true;
          audio.currentTime = SONG_DATA.startTimeSec;
        }
        audio.volume = 0;
        audio.play().catch(() => setIsPlaying(false));
        const target = 0.85;
        let step = 0;
        const steps = 16;
        fadeTimerRef.current = window.setInterval(() => {
          step += 1;
          audio.volume = Math.min(target, (step / steps) * target);
          if (step >= steps && fadeTimerRef.current !== null) {
            window.clearInterval(fadeTimerRef.current);
            fadeTimerRef.current = null;
          }
        }, 45);
      } else {
        audio.pause();
      }
      return () => {
        if (fadeTimerRef.current !== null) {
          window.clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
        }
      };
    }

    // Demo playback loop (smoothly advances lyrics from startTimeSec before real MP3 is added)
    if (!isPlaying) {
      soundEngine.stopDemoAmbience();
      return;
    }

    if (soundEnabled) {
      soundEngine.startDemoAmbience();
    } else {
      soundEngine.stopDemoAmbience();
    }

    const timer = window.setInterval(() => {
      setCurrentTime((prev) => (prev + 0.25 >= duration ? SONG_DATA.startTimeSec : prev + 0.25));
    }, 250);

    return () => {
      window.clearInterval(timer);
      soundEngine.stopDemoAmbience();
    };
  }, [isPlaying, soundEnabled, duration]);

  const togglePlay = () => {
    if (!isPlaying && !soundEnabled) {
      onEnableSound();
    } else {
      soundEngine.playPaperTap();
    }
    setIsPlaying((p) => !p);
  };

  const seekTo = (nextSec: number) => {
    const clamped = Math.max(0, Math.min(duration, nextSec));
    setCurrentTime(clamped);
    if (audioRef.current) {
      audioRef.current.currentTime = clamped;
    }
  };

  const stepLyric = (dir: -1 | 1) => {
    soundEngine.playPaperTap();
    const targetIdx = Math.max(0, Math.min(SONG_DATA.lyrics.length - 1, activeIdx + dir));
    seekTo(SONG_DATA.lyrics[targetIdx].time + 0.1);
  };

  // Show a focused 4-line sliding window around the active lyric
  const windowStart = Math.max(
    0,
    Math.min(SONG_DATA.lyrics.length - 4, activeIdx - 1)
  );
  const visibleLyrics = SONG_DATA.lyrics.slice(windowStart, windowStart + 4);

  return (
    <section
      id="section-bridging-2"
      className="relative min-h-[110vh] w-full py-24 px-4 sm:px-8 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Native HTML5 audio element for Vinyl Song */}
      {SONG_DATA.audioUrl && (
        <audio
          ref={audioRef}
          src={SONG_DATA.audioUrl}
          preload="metadata"
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration || SONG_DATA.durationSec);
            if (!hasInitializedStartRef.current && SONG_DATA.startTimeSec > 0) {
              e.currentTarget.currentTime = SONG_DATA.startTimeSec;
              hasInitializedStartRef.current = true;
            }
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => {
            setIsPlaying(false);
            hasInitializedStartRef.current = false;
            setCurrentTime(SONG_DATA.startTimeSec);
          }}
        />
      )}

      {/* Closed binder silhouette gently exiting off the far-left desk edge */}
      <div
        className="closing-binder hidden xl:block absolute -left-[330px] top-1/2 -translate-y-1/2 w-[450px] h-[610px] rounded-[14px] bg-[#242322] -rotate-[4deg] shadow-binder pointer-events-none"
        aria-hidden="true"
      />

      {/* Orbiting Fanned Polaroids (Desktop) */}
      <div className="hidden lg:block pointer-events-none absolute inset-0 max-w-[1440px] mx-auto">
        {[
          { item: SCRAPBOOK_DATA.closingPolaroids[0], pos: 'top-[8%] left-[7%] w-[166px]' },
          { item: SCRAPBOOK_DATA.closingPolaroids[1], pos: 'top-[7%] right-[7%] w-[172px]' },
          { item: SCRAPBOOK_DATA.closingPolaroids[2], pos: 'bottom-[9%] left-[8%] w-[166px]' },
          { item: SCRAPBOOK_DATA.closingPolaroids[3], pos: 'bottom-[8%] right-[7%] w-[170px]' },
          { item: SCRAPBOOK_DATA.closingPolaroids[4], pos: 'bottom-[5%] left-[30%] w-[144px]' },
          { item: SCRAPBOOK_DATA.closingPolaroids[5], pos: 'bottom-[5%] right-[30%] w-[148px]' },
        ].map(({ item, pos }, idx) => (
          <div
            key={item.id}
            data-fan-idx={idx}
            className={`scattered-polaroid pointer-events-auto absolute ${pos}`}
          >
            <PolaroidCard item={item} onSelect={onSelectPolaroid} showTape={false} compact hideCaption />
          </div>
        ))}
      </div>

      {/* CENTERPIECE: Tactile Vintage Vinyl Song Player + Animated Synced Lyrics Card */}
      <div
        className="vinyl-player-card relative z-20 w-full max-w-[760px] rounded-[18px] bg-[#F9F9F5]/95 backdrop-blur-md border border-[#E2DED4] p-6 sm:p-8"
        style={{
          boxShadow: '6px 18px 42px rgba(28,25,20,0.16), 1px 3px 6px rgba(28,25,20,0.08)',
        }}
      >
        {/* Top subtle masking tape pinning the card onto the desk */}
        <div className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-[92px] h-[22px] -rotate-[2deg] pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-[265px_1fr] gap-7 md:gap-8 items-center">
          {/* LEFT ZONE: Vinyl Disc, Album Sleeve, Brass Tonearm & Playback Controls */}
          <div className="flex flex-col items-center md:items-start">
            <div className="relative w-[228px] h-[152px] flex items-center">
              {/* Spinning Vinyl Record */}
              <div
                className="animate-vinyl absolute right-0 top-[2px] w-[146px] h-[146px] rounded-full bg-[#1F1E1D] border border-[#353330] shadow-lg flex items-center justify-center"
                style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
              >
                <div className="w-[116px] h-[116px] rounded-full border border-[#33312E]" />
                <div className="absolute w-[90px] h-[90px] rounded-full border border-[#33312E]" />
                <div className="absolute w-[66px] h-[66px] rounded-full border border-[#33312E]" />
                <div className="absolute w-[46px] h-[46px] rounded-full bg-[#B84A39] flex items-center justify-center">
                  <div className="w-[8px] h-[8px] rounded-full bg-[#F9F9F5]" />
                </div>
              </div>

              {/* Album Cover Sleeve */}
              <div className="relative z-10 w-[148px] h-[148px] rounded-[6px] overflow-hidden bg-[#FDFCFA] border border-[#E5E2D9] shadow-[4px_8px_16px_rgba(28,25,20,0.22)]">
                <img
                  src={SONG_DATA.coverArt}
                  alt={SONG_DATA.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#1C1B19]/80 text-[#F8F6F1] font-mono text-[9px] tracking-wider">
                  {SONG_DATA.albumSide}
                </span>
              </div>

              {/* Tactile Brass Tonearm (pivots smoothly onto vinyl when playing!) */}
              <div
                className="absolute right-[-4px] top-2 z-20 origin-top transition-transform duration-700 ease-out pointer-events-none"
                style={{ transform: isPlaying ? 'rotate(24deg)' : 'rotate(4deg)' }}
              >
                <div className="w-4 h-4 rounded-full bg-[#C5A875] border border-[#8F774B] shadow-sm" />
                <div className="w-[2.5px] h-[68px] mx-auto bg-gradient-to-b from-[#C5A875] to-[#9B7F4D] rounded-full -mt-1" />
                <div className="w-2.5 h-3.5 mx-auto bg-[#2B2A27] rounded-[2px] -mt-1 rotate-[14deg]" />
              </div>
            </div>

            {/* Track Info */}
            <div className="mt-5 w-full text-center md:text-left">
              <p className="font-mono text-[9.5px] tracking-[0.14em] text-[#B84A39]">
                {isPlaying ? SONG_DATA.badge : 'SIAP DIPUTAR · LAGU KITA'}
              </p>
              <h3 className="font-display text-[22px] text-[#1C1B19] mt-0.5 leading-snug">
                {SONG_DATA.title}
              </h3>
              <p className="text-[12px] text-[#8E8B83]">{SONG_DATA.artist}</p>
            </div>

            {/* Interactive Scrub Bar */}
            <div className="w-full mt-4">
              <input
                type="range"
                min={0}
                max={duration}
                step={0.25}
                value={currentTime}
                onChange={(e) => seekTo(Number(e.target.value))}
                aria-label="Posisi lagu"
                className="w-full h-1.5 accent-[#B84A39] bg-[#E6E2D8] rounded-lg cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[9.5px] text-[#8E8B83] mt-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="mt-3 w-full flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => stepLyric(-1)}
                className="p-2 text-[#5F5D57] hover:text-[#1C1B19] transition-colors cursor-pointer"
                aria-label="Baris lirik sebelumnya"
              >
                <SkipBack className="w-4 h-4 fill-current" />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-[#1C1B19] text-[#F9F9F5] flex items-center justify-center shadow-md hover:bg-[#B84A39] transition-colors cursor-pointer"
                aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={() => stepLyric(1)}
                className="p-2 text-[#5F5D57] hover:text-[#1C1B19] transition-colors cursor-pointer"
                aria-label="Baris lirik berikutnya"
              >
                <SkipForward className="w-4 h-4 fill-current" />
              </button>
            </div>
          </div>

          {/* RIGHT ZONE: Animated Synced Lyrics Panel */}
          <div className="md:border-l md:border-[#E7E4DC] md:pl-8 flex flex-col justify-between min-h-[272px]">
            {/* Header + Animated Equalizer Bars */}
            <div className="flex items-center gap-3">
              <div className="flex items-end gap-[3px] h-4" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((b) => (
                  <span
                    key={b}
                    className="eq-bar w-[3px] h-full rounded-full bg-[#B84A39]"
                    style={{
                      animationDelay: `${b * 0.14}s`,
                      animationPlayState: isPlaying ? 'running' : 'paused',
                      opacity: isPlaying ? 1 : 0.45,
                    }}
                  />
                ))}
              </div>
              <span className="text-[10px] font-semibold tracking-[0.16em] text-[#8E8B83]">
                {SONG_DATA.lyricsEyebrow}
              </span>
            </div>

            {/* Interactive Animated Lyric Lines (click any line to jump!) */}
            <div className="my-5 flex flex-col gap-2.5">
              {visibleLyrics.map((line, i) => {
                const realIdx = windowStart + i;
                const isActive = realIdx === activeIdx;
                return (
                  <button
                    key={line.time}
                    type="button"
                    onClick={() => {
                      soundEngine.playPaperTap();
                      seekTo(line.time + 0.05);
                    }}
                    className={`text-left transition-all duration-500 rounded-[10px] cursor-pointer ${
                      isActive
                        ? 'px-4 py-3 bg-[#F4E6A4]/40 border border-[#E8D78A]/80 font-display italic text-[20px] sm:text-[22px] text-[#1C1B19] leading-snug shadow-[0_2px_10px_rgba(244,230,164,0.3)] scale-[1.01]'
                        : 'px-2 py-1 font-serif italic text-[15px] text-[#8E8B83] hover:text-[#5F5D57] opacity-75'
                    }`}
                  >
                    {line.text}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <span className="font-script text-[16px] text-[#8E8B83]">
                {SONG_DATA.scrollHint}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile horizontal strip of loose Polaroids below player */}
      <div className="lg:hidden mt-10 w-full max-w-[420px] grid grid-cols-3 gap-3">
        {SCRAPBOOK_DATA.closingPolaroids.slice(0, 3).map((item) => (
          <PolaroidCard key={item.id} item={item} onSelect={onSelectPolaroid} showTape={false} compact hideCaption />
        ))}
      </div>
    </section>
  );
};
