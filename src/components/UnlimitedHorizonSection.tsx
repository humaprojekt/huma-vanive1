import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Compass,
  ExternalLink,
  Feather,
  Heart,
  Infinity as InfinityIcon,
  MapPin,
  RotateCcw,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import { KEEPSAKE_DATA } from '../data/keepsake';
import { soundEngine } from '../lib/soundEngine';
import { cldAtmosphere, cldCraft } from '../lib/cloudinary';

gsap.registerPlugin(ScrollTrigger);

interface UnlimitedHorizonSectionProps {
  isLooping: boolean;
  onTriggerTimeLoop: () => void;
  onEnterSection: (label: string) => void;
}

/**
 * ACT 3 & 4 — DREAMY HORIZON, HANDMADE COTTON ENVELOPE WITH REAL BOTANICAL WAX SEAL,
 * CLICKABLE PERSONAL FEELING LETTER & SEAMLESS TIME-LOOP PORTAL (Refs 6 & 7)
 */
export const UnlimitedHorizonSection: React.FC<UnlimitedHorizonSectionProps> = ({
  isLooping,
  onTriggerTimeLoop,
  onEnterSection,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const oceanLayerRef = useRef<HTMLDivElement | null>(null);
  const meadowLayerRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const loopSentinelRef = useRef<HTMLDivElement | null>(null);
  const autoLoopArmRef = useRef<boolean>(false);

  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [letterModalOpen, setLetterModalOpen] = useState(false);
  const [activeSheet, setActiveSheet] = useState<'letter' | 'dinner'>('letter');
  const [psRevealed, setPsRevealed] = useState(false);
  const [dateConfirmed, setDateConfirmed] = useState(false);
  const modalScrollRef = useRef<HTMLDivElement | null>(null);

  const isLoopingRef = useRef(isLooping);
  const letterModalOpenRef = useRef(letterModalOpen);
  isLoopingRef.current = isLooping;
  letterModalOpenRef.current = letterModalOpen;

  const { horizon, feelingLetter, dinnerInvitation, timeLoop } = KEEPSAKE_DATA;

  // Reset envelope cleanly whenever a new time-loop runs
  useEffect(() => {
    if (isLooping) {
      setLetterModalOpen(false);
      setEnvelopeOpened(false);
      setActiveSheet('letter');
      setPsRevealed(false);
      setDateConfirmed(false);
      if (flapRef.current) {
        gsap.set(flapRef.current, { rotateX: 0 });
      }
    }
  }, [isLooping]);

  // ScrollTrigger: Crossfade Meadow (Ref 6) -> Endless Ocean Horizon (Ref 7) + Auto-Loop Sentinel
  useEffect(() => {
    const section = sectionRef.current;
    const ocean = oceanLayerRef.current;
    const meadow = meadowLayerRef.current;
    const sentinel = loopSentinelRef.current;
    if (!section || !ocean || !meadow) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ocean,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 25%',
            end: 'bottom 85%',
            scrub: 0.6,
            onEnter: () => onEnterSection('HORIZON · SURAT & PERJALANAN'),
            onEnterBack: () => onEnterSection('HORIZON · SURAT & PERJALANAN'),
          },
        }
      );

      gsap.to(meadow, {
        scale: 1.08,
        yPercent: -3.5,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        ocean,
        { scale: 1.05, yPercent: 2.5 },
        {
          scale: 1.0,
          yPercent: -2.5,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top center',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.unwritten-card',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#unwritten-chapters-block',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
            onEnter: () => {
              onEnterSection('TIME LOOP · UNLIMITED JOURNEY');
              autoLoopArmRef.current = true;
            },
            onEnterBack: () => onEnterSection('TIME LOOP · UNLIMITED JOURNEY'),
          },
        }
      );

      if (sentinel) {
        ScrollTrigger.create({
          trigger: sentinel,
          start: 'bottom bottom',
          onEnter: () => {
            if (autoLoopArmRef.current && !isLoopingRef.current && !letterModalOpenRef.current) {
              autoLoopArmRef.current = false;
              onTriggerTimeLoop();
            }
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [onEnterSection, onTriggerTimeLoop]);

  const handleOpenFeelingLetter = () => {
    soundEngine.playWaxSealBreak();
    setActiveSheet('letter');
    if (!envelopeOpened) {
      setEnvelopeOpened(true);
      if (flapRef.current) {
        gsap.to(flapRef.current, {
          rotateX: 165,
          duration: 0.78,
          ease: 'power3.inOut',
        });
      }
      window.setTimeout(() => {
        setLetterModalOpen(true);
      }, 480);
    } else {
      setLetterModalOpen(true);
    }
  };

  const handleSwitchSheet = (sheet: 'letter' | 'dinner') => {
    if (sheet === activeSheet) return;
    soundEngine.playPageFlip(sheet === 'letter');
    setActiveSheet(sheet);
    modalScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmDate = () => {
    if (dateConfirmed) return;
    soundEngine.playBrassLatch();
    setDateConfirmed(true);
  };

  return (
    <section
      id="section-horizon"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      aria-label="Perjalanan Tanpa Batas dan Surat Perasaan"
    >
      {/* STICKY DUAL-ATMOSPHERE BACKDROP: Blurred Wildflower Meadow (Ref 6) -> Endless Ocean (Ref 7) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div
            ref={meadowLayerRef}
            className="absolute inset-0 bg-cover bg-center will-change-transform"
            style={{ backgroundImage: `url('${cldAtmosphere('meadow-blur', 1600)}')` }}
          />
          <div
            ref={oceanLayerRef}
            className="absolute inset-0 bg-cover bg-center opacity-0 will-change-transform"
            style={{ backgroundImage: `url('${cldAtmosphere('ocean-horizon', 1600)}')` }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(221,218,210,0.88) 0%, rgba(242,239,233,0.16) 13%, rgba(20,26,32,0.1) 55%, rgba(16,24,32,0.42) 100%)',
            }}
          />
        </div>
      </div>

      {/* =====================================================================
          ACT 3A: REAL COTTON ENVELOPE WITH PHOTOGRAPHED BOTANICAL WAX SEAL
          ===================================================================== */}
      <div className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-8 pt-28 pb-20">
        <div className="text-center max-w-[680px] mb-11">
          <p className="font-mono text-[10px] tracking-[0.25em] text-[#35322D] paper-cotton inline-block px-4 py-1.5 rounded-[3px] border border-[#DDD5C5] shadow-sm">
            {horizon.eyebrow}
          </p>
          <h2 className="font-[var(--font-display)] text-[36px] xl:text-[42px] leading-[1.2] text-[#1C1B19] mt-5 drop-shadow-[0_1px_14px_rgba(255,255,255,0.68)]">
            {horizon.headline}
          </h2>
          <p className="font-[var(--font-serif)] text-[16.5px] leading-[1.7] text-[#35332E] mt-3.5 max-w-[580px] mx-auto drop-shadow-[0_1px_10px_rgba(255,255,255,0.72)]">
            {horizon.subheadline}
          </p>
        </div>

        {/* FLOATING 300GSM COTTON RAG ENVELOPE + REAL PHOTOGRAPHED WAX SEAL (Refs 6 & 7) */}
        <div className="envelope-float relative" style={{ perspective: '1600px' }}>
          <div
            onClick={handleOpenFeelingLetter}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenFeelingLetter();
              }
            }}
            aria-label="Buka amplop surat perasaan"
            className="group relative w-[530px] xl:w-[570px] h-[342px] xl:h-[364px] rounded-[2px] paper-cotton cursor-pointer transition-transform duration-500 hover:scale-[1.018]"
            style={{
              boxShadow:
                '0 2px 5px rgba(22, 20, 16, 0.16), 0 18px 36px rgba(18, 22, 26, 0.24), 0 36px 76px rgba(14, 18, 22, 0.22)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Subtle warm cotton edge bevel highlight */}
            <div className="pointer-events-none absolute inset-0 border border-white/65 rounded-[2px]" />

            {/* Inner folded cotton letter sheet rising gently when opened */}
            <div
              className={`pointer-events-none absolute inset-x-7 top-5 h-[196px] paper-cotton border border-[#DDD4C2] rounded-[2px] p-5 shadow-papercraft transition-transform duration-700 ${
                envelopeOpened ? '-translate-y-12' : 'translate-y-4 opacity-0'
              }`}
            >
              <p className="font-[var(--font-display)] italic text-[20px] text-[#1C1B19]">
                {feelingLetter.title}
              </p>
              <p className="font-[var(--font-serif)] text-[13px] text-[#66625B] mt-2 line-clamp-3">
                {feelingLetter.paragraphs[0]}
              </p>
            </div>

            {/* Subtle Natural Paper-Fold Shading Creases (matte realistic light & shadow, no flat solid fill) */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(33deg, rgba(175, 164, 144, 0.18) 0%, transparent 45%, transparent 55%, rgba(162, 150, 130, 0.22) 100%)',
              }}
            />
            <svg
              viewBox="0 0 570 364"
              className="pointer-events-none absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
            >
              <line x1="0" y1="364" x2="285" y2="156" stroke="#C8BFA9" strokeOpacity="0.65" strokeWidth="1" />
              <line x1="570" y1="364" x2="285" y2="156" stroke="#C8BFA9" strokeOpacity="0.65" strokeWidth="1" />
              <line x1="0" y1="0" x2="230" y2="180" stroke="#D5CCB8" strokeOpacity="0.45" strokeWidth="1" />
              <line x1="570" y1="0" x2="340" y2="180" stroke="#D5CCB8" strokeOpacity="0.45" strokeWidth="1" />
            </svg>

            {/* Bottom Envelope Typography */}
            <div className="pointer-events-none absolute inset-x-0 bottom-7 z-10 text-center px-8">
              <p className="font-mono text-[9.5px] tracking-[0.22em] text-[#6E695F]">
                {horizon.envelope.bottomLine1}
              </p>
              <p className="font-[var(--font-serif)] italic text-[14px] text-[#4E4B44] mt-1.5">
                {horizon.envelope.bottomLine2}
              </p>
            </div>

            {/* 3D HINGED COTTON TOP FLAP + REAL PHOTOGRAPHED BOTANICAL WAX SEAL */}
            <div
              ref={flapRef}
              className="absolute inset-x-0 top-0 h-[222px] z-20"
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Cotton-Textured Triangular Flap Cut with Soft Realistic Cast Shadow */}
              <div
                className="w-full h-full"
                style={{
                  filter: 'drop-shadow(0 6px 10px rgba(34, 28, 18, 0.14))',
                }}
              >
                <div
                  className="w-full h-full paper-cotton"
                  style={{
                    clipPath: 'polygon(0% 0%, 100% 0%, 52.2% 94%, 50% 96.5%, 47.8% 94%)',
                    boxShadow: 'inset 0 -18px 26px rgba(185, 174, 154, 0.16)',
                  }}
                />
              </div>

              {/* Editorial Calligraphy Title on Cotton Flap (Ref 7!) */}
              <div className="pointer-events-none absolute inset-x-0 top-6 text-center px-10">
                <p className="font-[var(--font-signature)] text-[64px] leading-[0.82] text-[#1D2228]">
                  {horizon.envelope.topScript}
                </p>
                <p className="font-mono text-[8.5px] tracking-[0.22em] text-[#6E685D] mt-2">
                  {horizon.envelope.subTitle}
                </p>
              </div>

              {/* REAL PHOTOGRAPHED TERRACOTTA-BRONZE BOTANICAL WAX SEAL (Ref 6!) */}
              <div
                className={`absolute left-1/2 -bottom-[32px] -translate-x-1/2 w-[108px] h-[108px] flex items-center justify-center transition-all duration-500 ${
                  envelopeOpened
                    ? 'scale-75 opacity-0'
                    : 'group-hover:scale-[1.07]'
                }`}
              >
                <img
                  src={cldCraft('wax-seal', 360)}
                  alt="Segel lilin botani"
                  className="w-full h-full object-cover rounded-full mix-blend-multiply"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(circle, black 46%, rgba(0,0,0,0.85) 56%, transparent 70%)',
                    maskImage:
                      'radial-gradient(circle, black 46%, rgba(0,0,0,0.85) 56%, transparent 70%)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* DEDICATED CLICKABLE WORDS (Place to open your real feelings) */}
        <div className="mt-16 text-center">
          <p className="font-[var(--font-serif)] italic text-[16px] text-[#2A2926] drop-shadow-[0_1px_8px_rgba(255,255,255,0.8)]">
            {horizon.clickableWords.lead}
          </p>
          <button
            type="button"
            onClick={handleOpenFeelingLetter}
            className="group relative mt-3.5 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[4px] bg-[#1E1C1A]/92 backdrop-blur-md text-[#FAF6EE] border border-[#E5D7BF]/35 shadow-[0_14px_34px_rgba(16,18,22,0.28)] hover:bg-[#9E4936] hover:border-[#F5E6C8]/60 active:scale-[0.99] transition-all duration-300 cursor-pointer"
          >
            <Feather className="w-4 h-4 text-[#E6C996] group-hover:text-white transition-colors" />
            <span className="font-[var(--font-display)] italic text-[19px] tracking-wide">
              {envelopeOpened
                ? horizon.clickableWords.openedTriggerText
                : horizon.clickableWords.triggerText}
            </span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          ACT 3B + ACT 4: UNWRITTEN CHAPTERS & SEAMLESS TIME-LOOP PORTAL (Ref 7)
          ===================================================================== */}
      <div
        id="unwritten-chapters-block"
        className="relative z-10 min-h-[95vh] w-full flex flex-col items-center justify-between px-8 pt-20 pb-20"
      >
        {/* Unwritten Chapters · Volume 02 Cards */}
        <div className="w-full max-w-[980px] mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 font-mono text-[10px] tracking-[0.22em] text-white uppercase shadow-sm">
              <Compass className="w-3.5 h-3.5" /> {horizon.unwrittenTitle}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {horizon.promises.map((item) => (
              <div
                key={item.code}
                className="unwritten-card rounded-[4px] paper-cotton border border-[#DFD8C8] p-7 shadow-papercraft transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span className="font-mono text-[10.5px] tracking-[0.18em] text-[#9E4936] font-semibold">
                  CHAPTER {item.code}
                </span>
                <h3 className="font-[var(--font-display)] text-[24px] text-[#1C1B19] mt-2 leading-tight">
                  {item.title}
                </h3>
                <p className="font-[var(--font-serif)] text-[14.5px] leading-[1.68] text-[#514E48] mt-3">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ACT 4: POETIC TIME-LOOP PORTAL */}
        <div className="mt-24 text-center max-w-[660px] mx-auto">
          <p className="font-mono text-[10px] tracking-[0.26em] text-white/85 uppercase">
            {timeLoop.eyebrow}
          </p>
          <p className="font-[var(--font-display)] italic text-[28px] xl:text-[32px] leading-[1.35] text-white mt-4 drop-shadow-[0_2px_18px_rgba(12,24,36,0.45)]">
            {timeLoop.quote}
          </p>

          <div className="mt-9 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={onTriggerTimeLoop}
              disabled={isLooping}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-[4px] paper-cotton text-[#1C1B19] font-mono text-[11px] font-semibold tracking-[0.18em] shadow-[0_18px_42px_rgba(8,18,28,0.35)] hover:bg-[#1C1B19] hover:text-[#FAF8F2] transition-all duration-300 cursor-pointer disabled:opacity-60"
            >
              <RotateCcw className="w-4 h-4 transition-transform duration-500 group-hover:-rotate-180" />
              <span>{timeLoop.buttonLabel}</span>
            </button>

            <p className="font-[var(--font-serif)] italic text-[14px] text-white/82">
              {timeLoop.scrollHint}
            </p>
          </div>
        </div>

        {/* Auto-Loop Scroll Sentinel */}
        <div ref={loopSentinelRef} className="w-full h-[14vh]" aria-hidden="true" />
      </div>

      {/* =====================================================================
          2-SHEET ENVELOPE MODAL:
          SHEET 01: PRIVATE FEELING LETTER (300gsm Handmade Cotton Stationery)
          SHEET 02: YUME 夢 DINNER DATE INVITATION CARD (Warm Walnut & Lanterns)
          ===================================================================== */}
      {letterModalOpen && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-6 bg-[#120F0D]/78 backdrop-blur-md"
          onClick={() => setLetterModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={
            activeSheet === 'letter'
              ? 'Surat Perasaan'
              : 'Jadwal Dinner YUME Japanese Dining'
          }
        >
          <div
            ref={modalScrollRef}
            data-lenis-prevent
            className={`relative w-full max-h-[88vh] overflow-y-auto rounded-[6px] shadow-[0_32px_90px_rgba(0,0,0,0.68)] transition-all duration-500 ${
              activeSheet === 'letter'
                ? 'max-w-[700px] paper-cotton border border-[#D8CEBA]'
                : 'max-w-[880px] bg-[#1B1714] border border-[#E0C290]/25 text-[#F6EFE3]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Stationery Sheet Switcher + Close Bar */}
            <div
              className={`sticky top-0 z-30 flex items-center justify-between gap-4 px-7 py-3.5 border-b backdrop-blur-md transition-colors duration-300 ${
                activeSheet === 'letter'
                  ? 'bg-[#F6F1E6]/92 border-[#DCD2BF]'
                  : 'bg-[#191512]/90 border-[#E0C290]/18'
              }`}
            >
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSwitchSheet('letter')}
                  className={`px-3.5 py-1.5 rounded-[3px] font-mono text-[10px] tracking-[0.14em] uppercase transition-all cursor-pointer ${
                    activeSheet === 'letter'
                      ? 'bg-[#1E1C19] text-[#FAF6EC] shadow-sm'
                      : 'text-[#C8BAA5] hover:text-[#FAF6EC] hover:bg-white/5'
                  }`}
                >
                  01 · Surat Buat Ade
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchSheet('dinner')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[3px] font-mono text-[10px] tracking-[0.14em] uppercase transition-all cursor-pointer ${
                    activeSheet === 'dinner'
                      ? 'bg-[#E3C38F] text-[#1A1612] font-semibold shadow-sm'
                      : 'text-[#8C4535] bg-[#EED6D9]/45 hover:bg-[#EED6D9]/75 border border-[#D9B6BD]/60'
                  }`}
                >
                  <Utensils className="w-3 h-3" />
                  02 · Dinner · YUME 夢
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLetterModalOpen(false)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  activeSheet === 'letter'
                    ? 'bg-[#FAF6EC] border-[#D4C9B4] text-[#5F5D57] hover:text-[#1C1B19]'
                    : 'bg-[#26201B] border-[#E0C290]/25 text-[#DCD0BE] hover:text-white'
                }`}
              >
                <X className="w-3.5 h-3.5" /> Tutup
              </button>
            </div>

            {activeSheet === 'letter' ? (
              /* ===============================================================
                 SHEET 01: PRIVATE FEELING LETTER (HANDMADE COTTON PAPER)
                 =============================================================== */
              <div key="sheet-letter" className="px-11 py-10 animate-fadeIn">
                {/* Real Photographed Wax Seal Crest Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 shrink-0 flex items-center justify-center">
                    <img
                      src={cldCraft('wax-seal', 360)}
                      alt="Segel lilin"
                      className="w-full h-full object-cover rounded-full mix-blend-multiply"
                      style={{
                        WebkitMaskImage:
                          'radial-gradient(circle, black 46%, rgba(0,0,0,0.85) 56%, transparent 70%)',
                        maskImage:
                          'radial-gradient(circle, black 46%, rgba(0,0,0,0.85) 56%, transparent 70%)',
                      }}
                    />
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] tracking-[0.2em] text-[#9E4936]">
                      {feelingLetter.eyebrow}
                    </p>
                    <p className="font-mono text-[10px] text-[#7D786E] mt-0.5">
                      {feelingLetter.dateLabel}
                    </p>
                  </div>
                </div>

                <h3 className="font-[var(--font-display)] text-[34px] leading-[1.2] text-[#1C1B19]">
                  {feelingLetter.title}
                </h3>
                <div className="w-16 h-[1px] bg-[#CFC5B2] my-5" />

                <p className="font-[var(--font-display)] italic text-[21px] text-[#1C1B19] mb-4">
                  {feelingLetter.salutation}
                </p>
                <div className="space-y-4 font-[var(--font-serif)] text-[16.5px] leading-[1.82] text-[#3B3833]">
                  {feelingLetter.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Clickable Secret P.S. Reveal */}
                <div className="mt-7 pt-5 border-t border-dashed border-[#CFC5B2]">
                  {!psRevealed ? (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playPaperTap();
                        setPsRevealed(true);
                      }}
                      className="inline-flex items-center gap-2 font-[var(--font-script)] font-bold text-[20px] text-[#9E4936] hover:text-[#782E1F] transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span className="underline underline-offset-4 decoration-dotted">
                        {feelingLetter.secretPsPrompt}
                      </span>
                    </button>
                  ) : (
                    <p className="font-[var(--font-script)] font-bold text-[21px] leading-relaxed text-[#2A2926] bg-[#F2E5AE]/40 border border-[#DFCE87]/70 rounded-[4px] px-4 py-3">
                      {feelingLetter.secretPsText}
                    </p>
                  )}
                </div>

                <div className="mt-8 flex items-end justify-between gap-6">
                  <div>
                    <p className="font-[var(--font-serif)] italic text-[15px] text-[#5F5D57]">
                      {feelingLetter.signOff}
                    </p>
                    <span className="font-[var(--font-signature)] text-[58px] leading-none text-[#1C1B19] block mt-1">
                      {feelingLetter.signature}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.16em] text-[#858076]">
                      <InfinityIcon className="w-3.5 h-3.5 text-[#9E4936]" />
                      {feelingLetter.footerStamp}
                    </span>
                  </div>
                </div>

                {/* TUCKED-IN PHYSICAL YUME DINNER INSERT CARD (Inside the same envelope!) */}
                <div className="mt-9 pt-7 border-t border-[#D8CEBA]">
                  <button
                    type="button"
                    onClick={() => handleSwitchSheet('dinner')}
                    className="group relative w-full text-left rounded-[5px] overflow-hidden bg-[#1D1815] border border-[#E2C28E]/30 p-5 shadow-[0_14px_32px_rgba(24,18,12,0.24)] hover:-translate-y-0.5 hover:border-[#E2C28E]/60 transition-all duration-300 cursor-pointer"
                  >
                    {/* Subtle warm lantern raking glow */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-75"
                      style={{
                        background:
                          'radial-gradient(ellipse 65% 110% at 88% 15%, rgba(235, 189, 122, 0.16) 0%, transparent 65%)',
                      }}
                    />

                    <div className="relative z-10 flex items-center gap-5">
                      {/* Mini preview print of YUME warm lantern dining room */}
                      <div className="w-[126px] h-[88px] shrink-0 rounded-[3px] overflow-hidden border border-[#E2C28E]/30 shadow-md">
                        <img
                          src={dinnerInvitation.heroPhoto}
                          alt={dinnerInvitation.restaurantName}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-[9px] tracking-[0.2em] text-[#E4C28D] uppercase">
                          {dinnerInvitation.insertBadge}
                        </p>
                        <p className="font-[var(--font-display)] italic text-[20px] text-[#FAF3E6] mt-1 leading-snug">
                          {dinnerInvitation.insertTitle}
                        </p>
                        <p className="font-mono text-[10.5px] tracking-[0.12em] text-[#D7C6B0] mt-1.5">
                          {dinnerInvitation.insertLead}
                        </p>
                      </div>

                      <span className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] bg-[#FAF4E8] text-[#1C1815] font-mono text-[10px] font-semibold tracking-[0.12em] uppercase group-hover:bg-[#E4C28D] transition-colors">
                        {dinnerInvitation.insertCta}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            ) : (
              /* ===============================================================
                 SHEET 02: YUME 夢 DINNER DATE INVITATION CARD
                 Palette: Warm Walnut Wood + Charcoal Slate + Washi Lantern Glow
                 + Ivory White & Soft Blush Pink Dresscode Accents
                 =============================================================== */
              <div key="sheet-dinner" className="animate-fadeIn">
                {/* HERO INTERIOR BANNER OF YUME 夢 */}
                <div className="relative h-[270px] w-full overflow-hidden">
                  <img
                    src={dinnerInvitation.heroPhoto}
                    alt="Suasana interior hangat YUME Japanese Dining dengan lampu lentera washi"
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Natural warm evening vignette for crisp editorial typography */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(20,16,13,0.42) 0%, rgba(20,16,13,0.16) 38%, rgba(27,23,20,0.92) 92%, #1B1714 100%)',
                    }}
                  />

                  {/* Top metadata row */}
                  <div className="absolute top-5 inset-x-8 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-[3px] bg-[#16120F]/78 backdrop-blur-sm border border-[#E5C590]/35 font-mono text-[9.5px] tracking-[0.2em] text-[#F1D5A5] uppercase">
                      <Sparkles className="w-3 h-3 text-[#F0C4CE]" />
                      {dinnerInvitation.eyebrow}
                    </span>
                    <span className="px-3 py-1 rounded-[3px] bg-[#16120F]/70 backdrop-blur-sm border border-white/15 font-[var(--font-serif)] italic text-[13px] text-[#EFE5D5]">
                      {dinnerInvitation.meaningNote}
                    </span>
                  </div>

                  {/* Bottom Hero Title */}
                  <div className="absolute bottom-5 inset-x-8 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.26em] text-[#E4C28D] uppercase">
                        {dinnerInvitation.restaurantSubtitle}
                      </p>
                      <h3 className="font-[var(--font-display)] text-[40px] leading-[1.05] text-[#FBF5EA] mt-1 tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                        {dinnerInvitation.restaurantName}
                      </h3>
                    </div>
                    <div className="text-right pb-1">
                      <p className="font-mono text-[9.5px] tracking-[0.18em] text-[#D7C7B2] uppercase">
                        FOR TUADI & ADE
                      </p>
                      <p className="font-[var(--font-serif)] italic text-[15px] text-[#F2D3D9] mt-0.5">
                        {dinnerInvitation.dayDate} · {dinnerInvitation.time}
                      </p>
                    </div>
                  </div>
                </div>

                {/* MAIN EDITORIAL BODY */}
                <div className="px-8 pb-9 pt-4">
                  {/* Headline & Warm Intro */}
                  <div className="max-w-[680px]">
                    <h4 className="font-[var(--font-display)] italic text-[27px] leading-[1.25] text-[#FAF3E6]">
                      {dinnerInvitation.headline}
                    </h4>
                    <p className="font-[var(--font-serif)] text-[15.5px] leading-[1.76] text-[#D8CCBA] mt-2.5">
                      {dinnerInvitation.intro}
                    </p>
                  </div>

                  {/* 2-COLUMN DESKTOP LAYOUT: Cotton Reservation Card + Real YUME Photo Prints */}
                  <div className="mt-7 grid grid-cols-[1.25fr_0.95fr] gap-6 items-start">
                    {/* LEFT: HANDMADE COTTON TABLE RESERVATION CARD */}
                    <div className="paper-cotton rounded-[4px] border border-[#DDD2BE] p-6 text-[#1E1C19] shadow-[0_18px_40px_rgba(0,0,0,0.38)]">
                      <div className="flex items-center justify-between pb-3.5 border-b border-[#D8CEBB]">
                        <span className="font-mono text-[9px] tracking-[0.22em] text-[#8F4A3B] uppercase font-semibold">
                          TABLE FOR TWO · SCHEDULED
                        </span>
                        <span className="font-mono text-[9px] tracking-[0.16em] text-[#7D766A]">
                          DENPASAR, BALI
                        </span>
                      </div>

                      {/* Date & Time Row */}
                      <div className="grid grid-cols-2 gap-4 py-4 border-b border-dashed border-[#D3C8B5]">
                        <div>
                          <p className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.18em] text-[#7D766A] uppercase">
                            <Calendar className="w-3 h-3 text-[#9E4936]" /> Hari & Tanggal
                          </p>
                          <p className="font-[var(--font-display)] text-[20px] text-[#1C1B19] mt-1 leading-tight">
                            {dinnerInvitation.dayDate}
                          </p>
                        </div>
                        <div>
                          <p className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.18em] text-[#7D766A] uppercase">
                            <Clock className="w-3 h-3 text-[#9E4936]" /> Jam Dinner
                          </p>
                          <p className="font-[var(--font-display)] text-[20px] text-[#1C1B19] mt-1 leading-tight">
                            {dinnerInvitation.time}
                          </p>
                        </div>
                      </div>

                      {/* Restaurant Address + Direct Links */}
                      <div className="py-4 border-b border-dashed border-[#D3C8B5]">
                        <p className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.18em] text-[#7D766A] uppercase">
                          <MapPin className="w-3 h-3 text-[#9E4936]" /> Lokasi Resto
                        </p>
                        <p className="font-[var(--font-display)] text-[18px] text-[#1C1B19] mt-1">
                          {dinnerInvitation.restaurantName} l Japanese Dining
                        </p>
                        <p className="font-[var(--font-serif)] text-[14px] leading-relaxed text-[#524E47] mt-0.5">
                          {dinnerInvitation.address}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-2.5">
                          <a
                            href={dinnerInvitation.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-[#1E1B18] text-[#FAF5EB] font-mono text-[9.5px] tracking-[0.12em] uppercase hover:bg-[#9E4936] transition-colors"
                          >
                            Buka Google Maps <ExternalLink className="w-3 h-3" />
                          </a>
                          <a
                            href={dinnerInvitation.menuUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-[#ECE4D4] border border-[#CFC4AF] text-[#322E29] font-mono text-[9.5px] tracking-[0.12em] uppercase hover:bg-[#E2D7C3] transition-colors"
                          >
                            Intip Menu YUME <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>

                      {/* DRESSCODE BLOCK (Ivory White & Soft Blush Pink Swatches) */}
                      <div className="mt-4 rounded-[4px] bg-[#FBF2F4]/80 border border-[#E5C6CE] p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="font-mono text-[9px] tracking-[0.2em] text-[#9B5263] uppercase font-semibold">
                              DRESS CODE
                            </p>
                            <p className="font-[var(--font-display)] text-[20px] text-[#1E1C19] mt-0.5">
                              {dinnerInvitation.dressCodeTitle}
                            </p>
                          </div>

                          {/* Overlapped Tactile Fabric Color Swatches */}
                          <div className="flex items-center gap-2.5 shrink-0">
                            {dinnerInvitation.dressCodeSwatches.map((swatch) => (
                              <div
                                key={swatch.label}
                                className="flex flex-col items-center gap-1"
                              >
                                <span
                                  className="w-8 h-8 rounded-full border-2 border-white shadow-[0_2px_6px_rgba(30,20,24,0.18)]"
                                  style={{ backgroundColor: swatch.hex }}
                                  title={swatch.label}
                                />
                                <span className="font-mono text-[8px] tracking-[0.06em] text-[#6D5A5F]">
                                  {swatch.label.split(' ')[0]}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <p className="font-[var(--font-serif)] text-[13.5px] leading-[1.6] text-[#4C4245] mt-2.5">
                          {dinnerInvitation.dressCodeNote}
                        </p>
                      </div>

                      {/* Pickup Assurance Note */}
                      <p className="font-[var(--font-script)] font-bold text-[19px] leading-snug text-[#3B342D] mt-4">
                        “{dinnerInvitation.pickupNote}”
                      </p>
                    </div>

                    {/* RIGHT: TWO CURATED EDITORIAL PHOTO PRINTS FROM YUME 夢 */}
                    <div className="flex flex-col gap-5">
                      {dinnerInvitation.galleryPhotos.map((photo, idx) => (
                        <figure
                          key={photo.src}
                          className={`paper-cotton p-2.5 pb-4 rounded-[2px] border border-[#DDD4C2] shadow-[0_14px_30px_rgba(0,0,0,0.42)] transition-transform duration-300 hover:rotate-0 ${
                            idx === 0 ? '-rotate-[1.4deg]' : 'rotate-[1.2deg]'
                          }`}
                        >
                          <div className="w-full h-[186px] overflow-hidden bg-[#1E1A17]">
                            <img
                              src={photo.src}
                              alt={photo.caption}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <figcaption className="font-[var(--font-script)] text-[16px] text-[#3F3A34] mt-2.5 px-1 text-center leading-snug">
                            {photo.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>

                  {/* BOTTOM ACTION BAR: Back to Letter + Interactive Confirmation Stamp */}
                  <div className="mt-7 pt-5 border-t border-[#E0C290]/18 flex items-center justify-between gap-6">
                    <button
                      type="button"
                      onClick={() => handleSwitchSheet('letter')}
                      className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#CFC0AB] hover:text-[#FAF3E6] uppercase transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Baca Lagi Suratnya
                    </button>

                    {!dateConfirmed ? (
                      <button
                        type="button"
                        onClick={handleConfirmDate}
                        className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-[4px] bg-[#E8C894] text-[#1A1512] font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase shadow-[0_10px_28px_rgba(0,0,0,0.35)] hover:bg-[#F3D7A8] active:scale-[0.99] transition-all cursor-pointer"
                      >
                        <Heart className="w-3.5 h-3.5 fill-[#B55464] text-[#B55464] transition-transform duration-300 group-hover:scale-110" />
                        <span>{dinnerInvitation.confirmButtonLabel}</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-3.5 animate-fadeIn">
                        <span className="font-[var(--font-serif)] italic text-[14.5px] text-[#F1CFD6]">
                          Sampai ketemu Senin malam, De!
                        </span>
                        <div className="-rotate-[2deg] px-4 py-2 rounded-[3px] border border-[#E8C894]/70 bg-[#27201A] text-center shadow-md">
                          <p className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-semibold tracking-[0.18em] text-[#F0D19E]">
                            <Check className="w-3 h-3 text-[#F0C4CE]" />
                            {dinnerInvitation.confirmedStampTop}
                          </p>
                          <p className="font-mono text-[8.5px] tracking-[0.16em] text-[#D8C7B2] mt-0.5">
                            {dinnerInvitation.confirmedStampBottom}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
