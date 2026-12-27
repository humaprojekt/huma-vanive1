import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, Film, Pause, Play, RotateCcw } from 'lucide-react';
import { KEEPSAKE_DATA } from '../data/keepsake';
import { soundEngine } from '../lib/soundEngine';

interface MemoryFilmRollSectionProps {
  onContinueToLetter: () => void;
  onEnterSection: (label: string) => void;
}

/**
 * ACT 2.5 — WATCHABLE 35MM ANALOG MEMORY FILM ROLL
 * Smoothly advances a physical 35mm celluloid strip through an illuminated cinema gate
 * with Ken Burns motion, analog grain, shutter clicks, and poetic subtitles before
 * transitioning into the Unlimited Horizon & Wax-Sealed Feeling Letter.
 */
export const MemoryFilmRollSection: React.FC<MemoryFilmRollSectionProps> = ({
  onContinueToLetter,
  onEnterSection,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { filmRoll } = KEEPSAKE_DATA;
  const frames = filmRoll.frames;

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasFinished, setHasFinished] = useState(false);
  const [shutterFlash, setShutterFlash] = useState(false);
  const [progress, setProgress] = useState(0);
  const hasAutoStartedRef = useRef(false);

  const triggerShutter = useCallback(() => {
    soundEngine.playFilmShutter();
    setShutterFlash(true);
    window.setTimeout(() => setShutterFlash(false), 160);
  }, []);

  // Auto-start watching the film roll once scrolled into center view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.48) {
          onEnterSection('35MM REEL · KILAS BALIK');
          if (!hasAutoStartedRef.current) {
            hasAutoStartedRef.current = true;
            setIsPlaying(true);
            soundEngine.playFilmShutter();
          }
        } else if (!entry.isIntersecting) {
          setIsPlaying(false);
        }
      },
      { threshold: [0.15, 0.48] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onEnterSection]);

  // Smooth frame playback timer (advances celluloid strip frame by frame)
  useEffect(() => {
    if (!isPlaying || hasFinished) return;

    const stepMs = 60;
    const totalMs = filmRoll.frameDurationMs;
    let elapsed = 0;
    setProgress(0);

    const interval = window.setInterval(() => {
      elapsed += stepMs;
      const pct = Math.min(100, (elapsed / totalMs) * 100);
      setProgress(pct);

      if (elapsed >= totalMs) {
        window.clearInterval(interval);
        if (activeIdx < frames.length - 1) {
          triggerShutter();
          setActiveIdx((prev) => prev + 1);
        } else {
          triggerShutter();
          setIsPlaying(false);
          setHasFinished(true);
          setProgress(100);
        }
      }
    }, stepMs);

    return () => window.clearInterval(interval);
  }, [isPlaying, activeIdx, hasFinished, frames.length, filmRoll.frameDurationMs, triggerShutter]);

  const handleSelectFrame = (idx: number) => {
    triggerShutter();
    setHasFinished(false);
    setActiveIdx(idx);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleReplay = () => {
    triggerShutter();
    setHasFinished(false);
    setActiveIdx(0);
    setProgress(0);
    setIsPlaying(true);
  };

  const currentFrame = frames[activeIdx];
  const prevFrame = activeIdx > 0 ? frames[activeIdx - 1] : null;
  const nextFrame = activeIdx < frames.length - 1 ? frames[activeIdx + 1] : null;

  return (
    <section
      id="section-film-roll"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center py-24 overflow-hidden select-none"
      style={{
        background:
          'linear-gradient(180deg, #DDDAD2 0%, #3A332B 10%, #161310 20%, #13100E 82%, #2B2620 94%, #DDDAD2 100%)',
      }}
      aria-label="Gulungan Film Kenangan 35mm"
    >
      {/* Subtle Optical Projector Light Beam Cone from Above */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[55%] opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 46% 68% at 50% 24%, rgba(248, 224, 180, 0.14) 0%, rgba(248, 224, 180, 0.03) 55%, transparent 78%)',
        }}
      />

      {/* Section Header */}
      <div className="relative z-10 text-center px-6 mb-9">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-[#D8AF72]/90 uppercase">
          <Film className="w-3.5 h-3.5" />
          <span>{filmRoll.eyebrow}</span>
        </div>
        <h2 className="font-[var(--font-display)] italic text-[32px] xl:text-[36px] text-[#F6EFE2] mt-2 leading-tight">
          {filmRoll.title}
        </h2>
      </div>

      {/* =====================================================================
          PHYSICAL 35MM CELLULOID FILM STRIP STAGE
          ===================================================================== */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4">
        <div className="relative bg-[#0B0A09] border-y border-[#2E2924] py-4 shadow-[0_32px_80px_rgba(0,0,0,0.8)]">
          {/* TOP 35MM SPROCKET PERFORATIONS + FILM STOCK MARKINGS */}
          <div className="flex items-center justify-between px-6 pb-3">
            <span className="font-mono text-[9px] tracking-[0.22em] text-[#D28945]/75">
              {filmRoll.stockCode}
            </span>
            <div className="flex items-center gap-5 overflow-hidden">
              {Array.from({ length: 24 }).map((_, i) => (
                <span
                  key={i}
                  className="w-[18px] h-[12px] rounded-[2.5px] bg-[#211E1B] border border-[#332E28] shadow-[inset_0_1px_3px_rgba(0,0,0,0.9)] shrink-0"
                />
              ))}
            </div>
            <span className="font-mono text-[9px] tracking-[0.22em] text-[#D28945]/75">
              ◄ {currentFrame.frameCode}
            </span>
          </div>

          {/* 3-FRAME HORIZONTAL CELLULOID TRACK (Dimmed Prev | Illuminated Active Gate | Dimmed Next) */}
          <div className="relative grid grid-cols-[1fr_min(760px,62vw)_1fr] items-center gap-5 px-4">
            {/* LEFT PEEKING PREVIOUS FRAME */}
            <div className="relative h-[420px] xl:h-[460px] rounded-[3px] overflow-hidden bg-[#141210] border border-[#24201C] opacity-28 transition-all duration-700">
              {prevFrame ? (
                <button
                  type="button"
                  onClick={() => handleSelectFrame(activeIdx - 1)}
                  className="w-full h-full relative cursor-pointer group focus:outline-none"
                  aria-label="Kembali ke frame sebelumnya"
                >
                  <img
                    src={prevFrame.src}
                    alt={prevFrame.location}
                    className="w-full h-full object-cover grayscale-[0.3] contrast-[1.05] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09] via-[#0B0A09]/40 to-transparent" />
                </button>
              ) : (
                <div className="w-full h-full flex items-center justify-end pr-8 font-mono text-[10px] tracking-[0.22em] text-[#6B5B48]">
                  LEADER · 00
                </div>
              )}
            </div>

            {/* CENTER ILLUMINATED 35MM CINEMA PROJECTOR GATE */}
            <div className="relative h-[420px] xl:h-[460px] rounded-[4px] overflow-hidden bg-[#0E0D0C] ring-1 ring-[#D9B67E]/30 shadow-[0_0_55px_rgba(240,206,148,0.12)]">
              {!hasFinished ? (
                <>
                  {/* Active Live Video Clip OR Photograph with Smooth Ken Burns Motion */}
                  {currentFrame.videoSrc ? (
                    <video
                      key={currentFrame.id}
                      src={currentFrame.videoSrc}
                      poster={currentFrame.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover object-center filter contrast-[1.04] saturate-[0.95] sepia-[0.06]"
                    />
                  ) : (
                    <img
                      key={currentFrame.id}
                      src={currentFrame.src}
                      alt={currentFrame.subtitle}
                      className={`w-full h-full object-cover film-kenburns-${currentFrame.kenBurns} filter contrast-[1.04] saturate-[0.94] sepia-[0.08]`}
                    />
                  )}

                  {/* Authentic Warm Analog Film Grain + Subtle Edge Vignette */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse 84% 80% at 50% 48%, transparent 52%, rgba(10, 7, 4, 0.56) 100%)',
                    }}
                  />
                  {/* Subtle warm analog light leak on left edge */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-24 opacity-25 mix-blend-screen"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(232, 128, 62, 0.65) 0%, transparent 100%)',
                    }}
                  />

                  {/* Top-Left Frame Metadata & Top-Right REC/PLAY indicator */}
                  <div className="pointer-events-none absolute top-4 inset-x-5 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded bg-black/45 backdrop-blur-sm font-mono text-[9.5px] tracking-[0.18em] text-[#F2E5CF]">
                      FRAME {currentFrame.frameCode} · {currentFrame.location}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#F09A48] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                      {currentFrame.dateStamp}
                    </span>
                  </div>

                  {/* Cinema Subtitle Bar */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/82 via-black/45 to-transparent px-8 pt-14 pb-6 text-center">
                    <p
                      key={`sub-${currentFrame.id}`}
                      className="font-[var(--font-serif)] italic text-[20px] xl:text-[22px] text-[#FBF6EC] leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] animate-fadeIn"
                    >
                      “{currentFrame.subtitle}”
                    </p>
                  </div>

                  {/* Thin Progress Hairline at very bottom of gate */}
                  <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-white/15">
                    <div
                      className="h-full bg-[#E5B772] transition-[width] duration-75 ease-linear"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </>
              ) : (
                /* END OF FILM ROLL TITLE CARD -> Smooth invitation to the Letter */
                <div className="w-full h-full flex flex-col items-center justify-center px-10 text-center bg-[#110E0B] relative">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 45%, rgba(229, 183, 114, 0.28), transparent 68%)',
                    }}
                  />
                  <p className="font-mono text-[10px] tracking-[0.28em] text-[#D8AF72] uppercase">
                    ROLL 01 COMPLETE
                  </p>
                  <h3 className="font-[var(--font-display)] italic text-[38px] text-[#FAF3E3] mt-3">
                    {filmRoll.endTitle}
                  </h3>
                  <p className="font-[var(--font-serif)] italic text-[17px] text-[#D8CBB4] mt-2 max-w-[440px]">
                    {filmRoll.endSubtitle}
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D8AF72]/40 text-[#F2E5CF] font-mono text-[10.5px] tracking-[0.14em] hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      {filmRoll.replayLabel}
                    </button>
                    <button
                      type="button"
                      onClick={onContinueToLetter}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FAF3E3] text-[#1C1B19] font-mono text-[10.5px] font-semibold tracking-[0.14em] hover:bg-[#E5B772] transition-colors cursor-pointer shadow-lg"
                    >
                      <span>{filmRoll.skipToLetterLabel}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Mechanical Projector Shutter Flash on Frame Advance */}
              <div
                className={`pointer-events-none absolute inset-0 bg-[#0B0A09] transition-opacity duration-150 ${
                  shutterFlash ? 'opacity-85' : 'opacity-0'
                }`}
              />
            </div>

            {/* RIGHT PEEKING NEXT FRAME */}
            <div className="relative h-[420px] xl:h-[460px] rounded-[3px] overflow-hidden bg-[#141210] border border-[#24201C] opacity-28 transition-all duration-700">
              {nextFrame ? (
                <button
                  type="button"
                  onClick={() => handleSelectFrame(activeIdx + 1)}
                  className="w-full h-full relative cursor-pointer group focus:outline-none"
                  aria-label="Lanjut ke frame berikutnya"
                >
                  <img
                    src={nextFrame.src}
                    alt={nextFrame.location}
                    className="w-full h-full object-cover grayscale-[0.3] contrast-[1.05] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-[#0B0A09] via-[#0B0A09]/40 to-transparent" />
                </button>
              ) : (
                <div className="w-full h-full flex items-center justify-start pl-8 font-mono text-[10px] tracking-[0.22em] text-[#6B5B48]">
                  END · 06A →
                </div>
              )}
            </div>
          </div>

          {/* BOTTOM 35MM SPROCKET PERFORATIONS */}
          <div className="flex items-center justify-between px-6 pt-3">
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#D28945]/65">
              SAFETY FILM · 5063
            </span>
            <div className="flex items-center gap-5 overflow-hidden">
              {Array.from({ length: 24 }).map((_, i) => (
                <span
                  key={i}
                  className="w-[18px] h-[12px] rounded-[2.5px] bg-[#211E1B] border border-[#332E28] shadow-[inset_0_1px_3px_rgba(0,0,0,0.9)] shrink-0"
                />
              ))}
            </div>
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#D28945]/65">
              {activeIdx + 1} / {frames.length}
            </span>
          </div>
        </div>
      </div>

      {/* Film Transport Controls + Direct Transition to Letter */}
      <div className="relative z-10 mt-8 flex items-center gap-6 px-6">
        <button
          type="button"
          onClick={() => {
            if (hasFinished) {
              handleReplay();
            } else {
              soundEngine.playFilmShutter();
              setIsPlaying((p) => !p);
            }
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#24201B] border border-[#D8AF72]/35 text-[#F6EFE2] font-mono text-[10.5px] tracking-[0.14em] hover:border-[#D8AF72] transition-colors cursor-pointer"
        >
          {isPlaying && !hasFinished ? (
            <>
              <Pause className="w-3.5 h-3.5 text-[#E5B772]" /> JEDA FILM
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-[#E5B772]" />{' '}
              {hasFinished ? 'PUTAR ULANG' : 'PUTAR FILM'}
            </>
          )}
        </button>

        {/* Frame Selector Dots */}
        <div className="flex items-center gap-2">
          {frames.map((fr, idx) => (
            <button
              key={fr.id}
              type="button"
              onClick={() => handleSelectFrame(idx)}
              className={`px-2 py-1 rounded font-mono text-[9.5px] transition-all cursor-pointer ${
                idx === activeIdx && !hasFinished
                  ? 'bg-[#D8AF72] text-[#14110E] font-semibold'
                  : 'text-[#9B8E7A] hover:text-[#F6EFE2]'
              }`}
              aria-label={`Lihat frame ${fr.frameCode}`}
            >
              {fr.frameCode}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onContinueToLetter}
          className="inline-flex items-center gap-1.5 font-[var(--font-serif)] italic text-[14.5px] text-[#E6D6BC] hover:text-white transition-colors cursor-pointer"
        >
          <span>{filmRoll.skipToLetterLabel}</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
};
