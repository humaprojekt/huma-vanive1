import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Infinity as InfinityIcon, Monitor } from 'lucide-react';
import type Lenis from 'lenis';

import {
  SCRAPBOOK_DATA,
  type ArchiveFile,
  type ArchiveFolder,
  type PolaroidItem,
} from '../data/scrapbook';
import { KEEPSAKE_DATA } from '../data/keepsake';
import { AMBIENT_BGM } from '../data/song';
import type { MemoryPin } from '../data/memoryMap';
import { createUnifiedSmoothScroll } from '../lib/smoothScroll';
import { soundEngine } from '../lib/soundEngine';
import { cldThumb } from '../lib/cloudinary';

import { TopBar } from './TopBar';
import { KeepsakeBoxHero } from './KeepsakeBoxHero';
import { BinderChromeOverlay } from './BinderChrome';
import { BaliDeskMapProp } from './Keepsakes';
import {
  CoverFrontFace,
  InsideCoverBackFace,
  PrologueRightFace,
  Spread1LeftFace,
  Spread1RightFace,
  Spread2LeftFace,
  Spread2RightFace,
  Spread3LeftFace,
  Spread3RightFace,
  Spread4LeftFace,
  Spread4RightFace,
  type SpreadCallbacks,
} from './SpreadPages';
import { VinylLyricsSection } from './VinylLyricsSection';
import { MemoryFilmRollSection } from './MemoryFilmRollSection';
import { UnlimitedHorizonSection } from './UnlimitedHorizonSection';
import { DetailModals } from './DetailModals';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CHAPTER_LABELS = [
  'KOTAK KENANGAN · 00',
  'SAMPUL · BUKU KENANGAN',
  'PROLOG · DEDIKASI',
  'BAB 01 · AWAL CERITA',
  'BAB 02 · PETA KENANGAN',
  'BAB 03 · KEBIASAAN KECIL',
  'BAB 04 · ARSIP & PERJALANAN',
  'EPILOG · LAGU & LIRIK',
  'HORIZON · SURAT & PERJALANAN',
];

/** Scroll progress anchors for clicking physical chapter index tabs (01..04) */
const CHAPTER_PROGRESS_TARGETS: Record<number, number> = {
  0: 0.16,
  1: 0.36,
  2: 0.56,
  3: 0.76,
  4: 0.96,
};

export const ScrapbookExperience: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pinnedStageRef = useRef<HTMLDivElement | null>(null);
  const binderWrapRef = useRef<HTMLDivElement | null>(null);
  const baseRightRef = useRef<HTMLDivElement | null>(null);
  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lenisRef = useRef<Lenis | null>(null);
  const mainTriggerRef = useRef<ScrollTrigger | null>(null);

  const lastFlippedCountRef = useRef<number>(0);
  const lastSpineVisibleRef = useRef<boolean>(false);
  const lastChapterRef = useRef<number>(0);
  const lastLabelRef = useRef<string>(CHAPTER_LABELS[0]);
  const loopingLockRef = useRef<boolean>(false);

  // Act 0 Keepsake Box & Time-Loop states
  const [boxOpened, setBoxOpened] = useState(false);
  const [loopCount, setLoopCount] = useState(0);
  const [isLooping, setIsLooping] = useState(false);

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [vinylPlaying, setVinylPlaying] = useState(false);
  const bgmAudioRef = useRef<HTMLAudioElement | null>(null);
  const bgmFadeTimerRef = useRef<number | null>(null);
  const bgmStartedOnceRef = useRef(false);
  const [sectionLabel, setSectionLabel] = useState(CHAPTER_LABELS[0]);
  const [activeChapter, setActiveChapter] = useState(0);
  const [spineVisible, setSpineVisible] = useState(false);
  const [mapViewMode, setMapViewMode] = useState<'map' | 'grid'>('map');

  // Interactive Modal States
  const [activePolaroid, setActivePolaroid] = useState<PolaroidItem | null>(null);
  const [activePin, setActivePin] = useState<MemoryPin | null>(null);
  const [activeFolder, setActiveFolder] = useState<ArchiveFolder | null>(null);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const handleEnableSound = useCallback(() => {
    setSoundEnabled(true);
    soundEngine.setEnabled(true);
  }, []);

  /** Act 0: Clicking the vintage wooden box unlocks audio + opens the lid + unlocks scrolling */
  const handleOpenBox = useCallback(() => {
    if (boxOpened) return;
    setSoundEnabled(true);
    soundEngine.setEnabled(true);
    if (bgmAudioRef.current && bgmAudioRef.current.paused) {
      if (!bgmStartedOnceRef.current && AMBIENT_BGM.startTimeSec > 0) {
        bgmAudioRef.current.currentTime = AMBIENT_BGM.startTimeSec;
        bgmStartedOnceRef.current = true;
      }
      bgmAudioRef.current.volume = 0;
      bgmAudioRef.current.play().catch(() => {});
    }
    soundEngine.playBrassLatch();
    window.setTimeout(() => {
      soundEngine.playWoodLidOpen();
    }, 240);
    setBoxOpened(true);
    setSectionLabel('KOTAK TERBUKA · PILIH KENANGAN');
  }, [boxOpened]);

  /** Smoothly transition from inside the Keepsake Box down to the 3D Scrapbook */
  const handleEnterBook = useCallback(() => {
    const targetEl = pinnedStageRef.current;
    if (!targetEl) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl, { duration: 1.5 });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  /** Quick jump straight to the Wax-Sealed Feeling Letter in Act 3 */
  const handleJumpToLetter = useCallback(() => {
    soundEngine.playPaperTap();
    const targetEl = document.getElementById('section-horizon');
    if (!targetEl) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl, { duration: 1.6 });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectPolaroid = useCallback((item: PolaroidItem) => {
    soundEngine.playPaperTap();
    setActivePolaroid(item);
  }, []);

  const handleSelectFile = useCallback((file: ArchiveFile) => {
    soundEngine.playPaperTap();
    setActivePolaroid({
      id: file.id,
      src: file.src,
      caption: file.filename,
      date: file.date,
      location: file.location,
      backNote: file.note,
      rotation: 0,
    });
  }, []);

  const handleSelectPin = useCallback((pin: MemoryPin) => {
    soundEngine.playPaperTap();
    setActivePin(pin);
  }, []);

  const handleSelectFolder = useCallback((folder: ArchiveFolder) => {
    soundEngine.playPaperTap();
    setActiveFolder(folder);
  }, []);

  const handleJumpChapter = useCallback((chapterIdx: number) => {
    soundEngine.playPageFlip();
    const st = mainTriggerRef.current;
    const progress = CHAPTER_PROGRESS_TARGETS[chapterIdx] ?? 0;
    if (st) {
      const targetY = st.start + (st.end - st.start) * progress;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, { duration: 1.25 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    }
  }, []);

  /**
   * ACT 4 — SEAMLESS TIME-LOOP CHOREOGRAPHY
   * Gently veils the horizon, plays the time-loop chime, resets scroll to Act 0,
   * then lifts the veil right as the wooden box lid folds shut and re-ties its ribbon!
   */
  const handleTriggerTimeLoop = useCallback(() => {
    if (loopingLockRef.current) return;
    loopingLockRef.current = true;
    setIsLooping(true);
    setActivePolaroid(null);
    setActivePin(null);
    setActiveFolder(null);
    soundEngine.playTimeLoopChime();

    // At peak veil opacity, teleport silently to Act 0 and increment loop count
    window.setTimeout(() => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
      ScrollTrigger.refresh();
      lastFlippedCountRef.current = 0;
      lastSpineVisibleRef.current = false;
      lastChapterRef.current = 0;
      lastLabelRef.current = CHAPTER_LABELS[0];
      setSectionLabel(CHAPTER_LABELS[0]);
      setActiveChapter(0);
      setSpineVisible(false);
      setLoopCount((c) => c + 1);
    }, 950);

    // Lift veil and smoothly close the wooden lid + re-tie the ribbon in front of her eyes!
    window.setTimeout(() => {
      setIsLooping(false);
      setBoxOpened(false);
      soundEngine.playWoodLidClose();
      window.setTimeout(() => {
        loopingLockRef.current = false;
      }, 900);
    }, 1250);
  }, []);

  // Smooth site-wide ambient BGM (romantic & upbeat) with auto-duck/pause whenever Vinyl plays
  useEffect(() => {
    const audio = bgmAudioRef.current;
    if (!audio) return;

    if (bgmFadeTimerRef.current !== null) {
      window.clearInterval(bgmFadeTimerRef.current);
      bgmFadeTimerRef.current = null;
    }

    const shouldPlayBgm = soundEnabled && boxOpened && !vinylPlaying;
    const targetVol = shouldPlayBgm ? AMBIENT_BGM.volume : 0;

    if (shouldPlayBgm && audio.paused) {
      if (!bgmStartedOnceRef.current && AMBIENT_BGM.startTimeSec > 0) {
        audio.currentTime = AMBIENT_BGM.startTimeSec;
        bgmStartedOnceRef.current = true;
      }
      audio.volume = 0;
      audio.play().catch(() => {});
    }

    const stepMs = 40;
    const durationMs = shouldPlayBgm ? 900 : 480;
    const steps = Math.max(1, Math.round(durationMs / stepMs));
    const startVol = audio.volume;
    let currentStep = 0;

    bgmFadeTimerRef.current = window.setInterval(() => {
      currentStep += 1;
      const ratio = Math.min(1, currentStep / steps);
      const nextVol = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * ratio));
      audio.volume = nextVol;

      if (ratio >= 1) {
        if (bgmFadeTimerRef.current !== null) {
          window.clearInterval(bgmFadeTimerRef.current);
          bgmFadeTimerRef.current = null;
        }
        if (!shouldPlayBgm) {
          audio.pause();
        }
      }
    }, stepMs);

    return () => {
      if (bgmFadeTimerRef.current !== null) {
        window.clearInterval(bgmFadeTimerRef.current);
        bgmFadeTimerRef.current = null;
      }
    };
  }, [soundEnabled, boxOpened, vinylPlaying]);

  // Initialize unified Lenis + GSAP ticker once
  useEffect(() => {
    const { lenis, destroy } = createUnifiedSmoothScroll();
    lenisRef.current = lenis;
    return () => {
      destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock page scroll while the Keepsake Box is still sealed (true surprise-box opening ritual!)
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!boxOpened) {
      lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenis?.start();
      // Refresh ScrollTrigger positions once scroll is unlocked
      window.setTimeout(() => ScrollTrigger.refresh(), 120);
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [boxOpened]);

  // Subtle mouse-move parallax depth on desk keepsakes (Desktop)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      const props = document.querySelectorAll<HTMLElement>('[data-parallax-depth]');
      props.forEach((el) => {
        const depth = Number(el.dataset.parallaxDepth || '18');
        gsap.to(el, {
          x: nx * depth,
          y: ny * depth,
          duration: 0.9,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Master GSAP ScrollTrigger Choreography (Desktop 3D Pinned Binder + Milestones + Vinyl)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const stage = pinnedStageRef.current;
        const binderWrap = binderWrapRef.current;
        if (!stage || !binderWrap) return;

        // Initial closed cover state: shifted left by -25% so the right half (Cover) sits dead-center on desk!
        gsap.set(binderWrap, { xPercent: -25, scale: 0.94 });

        const leaves = leafRefs.current.filter(Boolean) as HTMLDivElement[];
        const N = leaves.length; // 5 leaves: 0=Cover, 1=Prologue/Sp1L, 2=Sp1R/Sp2L, 3=Sp2R/Sp3L, 4=Sp3R/Sp4L

        const updateLeafStacking = (angles: number[]) => {
          let flippedCount = 0;
          let topLeftIdx = -1;
          let topRightIdx = N;
          let anyActivelyTurning = false;

          angles.forEach((deg, i) => {
            if (deg <= -90) {
              flippedCount++;
              topLeftIdx = i;
            } else if (topRightIdx === N) {
              topRightIdx = i;
            }
            if (deg < -10 && deg > -170) {
              anyActivelyTurning = true;
            }
          });

          angles.forEach((deg, i) => {
            const leaf = leaves[i];
            if (!leaf) return;
            const pastHalf = deg <= -90;
            const isActivelyTurning = deg < -10 && deg > -170;
            const baseZ = pastHalf ? i + 1 : N - i;
            leaf.style.zIndex = String(isActivelyTurning ? baseZ + 20 : baseZ);

            // Micro 3D Z-separation eliminates Chrome/Safari preserve-3d hit-test Z-fighting
            const zDepth = (isActivelyTurning ? baseZ + 12 : baseZ) * 0.6;
            gsap.set(leaf, { z: zDepth });

            // Strict pointer-events isolation
            const frontFace = leaf.querySelector<HTMLElement>('.page-face--front');
            const backFace = leaf.querySelector<HTMLElement>('.page-face--back');
            if (frontFace) {
              frontFace.style.pointerEvents =
                !anyActivelyTurning && i === topRightIdx ? 'auto' : 'none';
            }
            if (backFace) {
              backFace.style.pointerEvents =
                !anyActivelyTurning && i === topLeftIdx ? 'auto' : 'none';
            }
          });

          if (baseRightRef.current) {
            const baseActive = !anyActivelyTurning && topRightIdx === N;
            baseRightRef.current.style.pointerEvents = baseActive ? 'auto' : 'none';
            baseRightRef.current.style.zIndex = baseActive ? '10' : '0';
          }

          if (flippedCount !== lastFlippedCountRef.current) {
            const isReverse = flippedCount < lastFlippedCountRef.current;
            soundEngine.playPageFlip(isReverse);
            lastFlippedCountRef.current = flippedCount;
          }

          const nextSpine = angles[0] < -45;
          if (nextSpine !== lastSpineVisibleRef.current) {
            lastSpineVisibleRef.current = nextSpine;
            setSpineVisible(nextSpine);
          }

          const nextChapter = flippedCount === 0 ? 0 : Math.max(0, flippedCount - 1);
          if (nextChapter !== lastChapterRef.current) {
            lastChapterRef.current = nextChapter;
            setActiveChapter(nextChapter);
          }

          const nextLabel =
            flippedCount === 0
              ? CHAPTER_LABELS[1]
              : CHAPTER_LABELS[Math.min(6, flippedCount + 1)];
          if (nextLabel !== lastLabelRef.current) {
            lastLabelRef.current = nextLabel;
            setSectionLabel(nextLabel);
          }
        };

        updateLeafStacking([0, 0, 0, 0, 0]);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: '+=5200',
            pin: true,
            scrub: 0.95,
            onEnter: () => setSectionLabel(CHAPTER_LABELS[1]),
            onUpdate: () => {
              const angles = leaves.map((el) => Number(gsap.getProperty(el, 'rotateY')) || 0);
              updateLeafStacking(angles);
            },
          },
        });
        mainTriggerRef.current = tl.scrollTrigger ?? null;

        // 0.00 -> 0.17: Closed Cover -> Open Prologue
        tl.to('.hero-desk-prop-left', { x: -130, opacity: 0.12, ease: 'power2.inOut', duration: 0.14 }, 0)
          .to('.hero-desk-prop-right', { x: 130, opacity: 0.12, ease: 'power2.inOut', duration: 0.14 }, 0)
          .to('.hero-scroll-cue', { opacity: 0, y: 14, duration: 0.08 }, 0)
          .to(binderWrap, { xPercent: 0, scale: 1, ease: 'power2.inOut', duration: 0.15 }, 0)
          .to(leaves[0], { rotateY: -180, ease: 'power2.inOut', duration: 0.16 }, 0.01)
          .fromTo(
            '.prologue-reveal',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.025, duration: 0.07, ease: 'power2.out' },
            0.12
          )
          .fromTo(
            '.prologue-stamp',
            { scale: 1.09, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.06, ease: 'back.out(1.4)' },
            0.14
          );

        // 0.21 -> 0.36: Flip Leaf 1 -> Spread 01 (Bab 01 Awal Cerita)
        tl.to(leaves[1], { rotateY: -180, ease: 'power1.inOut', duration: 0.16 }, 0.21);

        // 0.41 -> 0.56: Flip Leaf 2 -> Spread 02 (Bab 02 Peta Kenangan)
        tl.to(leaves[2], { rotateY: -180, ease: 'power1.inOut', duration: 0.16 }, 0.41);

        // 0.61 -> 0.76: Flip Leaf 3 -> Spread 03 (Bab 03 Kebiasaan Kecil)
        tl.to(leaves[3], { rotateY: -180, ease: 'power1.inOut', duration: 0.16 }, 0.61);

        // 0.81 -> 0.96: Flip Leaf 4 -> Spread 04 (Bab 04 Arsip & Pulau Bali)
        tl.to(leaves[4], { rotateY: -180, ease: 'power1.inOut', duration: 0.16 }, 0.81);

        // Breathing room dwell
        tl.to({}, { duration: 0.05 }, 0.96);

        // Act 2 (Vinyl Player): Polaroid fan-out & Vinyl Card rise
        gsap.fromTo(
          '.scattered-polaroid',
          { scale: 0.82, opacity: 0, y: 50 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#section-bridging-2',
              start: 'top 76%',
              end: 'top 25%',
              scrub: 0.8,
              onEnter: () => setSectionLabel(CHAPTER_LABELS[7]),
              onEnterBack: () => setSectionLabel(CHAPTER_LABELS[7]),
            },
          }
        );

        gsap.fromTo(
          '.vinyl-player-card',
          { y: 36, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#section-bridging-2',
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const spreadCbs: SpreadCallbacks = {
    onSelectPolaroid: handleSelectPolaroid,
    onSelectPin: handleSelectPin,
    onSelectFolder: handleSelectFolder,
    mapViewMode,
    onChangeMapView: (mode) => {
      soundEngine.playPaperTap();
      setMapViewMode(mode);
    },
  };

  return (
    <div ref={rootRef} className="relative min-h-screen w-full text-[#1C1B19]">
      {/* Narrow-viewport desktop-recommended notice */}
      <div className="lg:hidden fixed inset-0 z-[100] flex items-center justify-center p-8 bg-[#1E1610] text-[#F5ECD9] text-center">
        <div className="max-w-sm rounded-[12px] border border-[#C9A86B]/30 bg-[#2A1E15] p-8 shadow-2xl">
          <Monitor className="w-9 h-9 text-[#E5C992] mx-auto mb-4" />
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#D4B67F] uppercase">
            DESKTOP EXPERIENCE
          </p>
          <h1 className="font-display text-[24px] mt-2 leading-snug">
            Buka Kotak Kenangan Ini di Layar Desktop
          </h1>
          <p className="font-serif text-[14.5px] leading-relaxed text-[#D8CBB4] mt-3">
            Halaman ini dirangkai khusus dengan animasi kotak kayu 3D, lembaran binder interaktif, dan surat perasaan layar penuh untuk dinikmati di laptop atau komputer.
          </p>
        </div>
      </div>

      {/* Desktop 5-Act Experience */}
      <div className="hidden lg:block">
        {/* Site-wide Romantic Upbeat Background Music (auto-pauses cleanly while Vinyl plays) */}
        <audio ref={bgmAudioRef} src={AMBIENT_BGM.audioUrl} loop preload="auto" />

        {/* Fixed Editorial Floating TopBar */}
        <TopBar
          sectionLabel={sectionLabel}
          soundEnabled={soundEnabled}
          boxOpened={boxOpened}
          onToggleSound={handleToggleSound}
          onJumpTop={() => {
            if (boxOpened) {
              handleTriggerTimeLoop();
            } else {
              soundEngine.playPaperTap();
            }
          }}
          onJumpLetter={handleJumpToLetter}
        />

        {/* Ambient Floating Warm Dust Motes */}
        <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
          {[
            'top-[18%] left-[22%] w-1.5 h-1.5',
            'top-[42%] left-[78%] w-2 h-2 [animation-delay:2.1s]',
            'top-[68%] left-[15%] w-1.5 h-1.5 [animation-delay:4.2s]',
            'top-[28%] left-[64%] w-1 h-1 [animation-delay:1.4s]',
            'top-[76%] left-[82%] w-1.5 h-1.5 [animation-delay:3.3s]',
          ].map((cls, i) => (
            <span
              key={i}
              className={`dust-mote absolute rounded-full bg-[#FFFDF7] blur-[0.5px] ${cls}`}
            />
          ))}
        </div>

        {/* ===================================================================
            ACT 0 — VINTAGE WOODEN KEEPSAKE TREASURE BOX (Refs 1, 2, 4, 5)
            =================================================================== */}
        <KeepsakeBoxHero
          isOpen={boxOpened}
          loopCount={loopCount}
          onOpenBox={handleOpenBox}
          onEnterBook={handleEnterBook}
        />

        {/* Seamless Walnut-Desk to Linen-Desk Visual Transition */}
        <div
          aria-hidden="true"
          className="w-full h-24"
          style={{
            background:
              'linear-gradient(180deg, #1C140E 0%, #4A3D31 32%, #ADA699 72%, #DDDAD2 100%)',
          }}
        />

        {/* ===================================================================
            ACT 1 — SEAMLESS PINNED 3D SCRAPBOOK STAGE (Cover -> Spreads 01-04)
            =================================================================== */}
        <section
          id="section-scrapbook"
          ref={pinnedStageRef}
          className="relative h-screen w-full flex items-center justify-center overflow-hidden"
          aria-label="Buku Kenangan Interaktif 3D"
        >
          {/* Surrounding Papercraft Desk Keepsakes with Subtle Parallax (Clean, caption-free prints) */}
          <div
            data-parallax-depth="16"
            className="hero-desk-prop-left absolute top-[16%] left-[6%] z-10 -rotate-[8deg] pointer-events-none"
          >
            <div className="paper-cotton p-2 pb-5 rounded-[2px] shadow-papercraft w-[142px] border border-[#DDD5C5]">
              <img
                src={cldThumb('animals/fluffy-dog-nap', 480)}
                alt="Anjing kesayangan tidur pulas"
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>
          <div
            data-parallax-depth="22"
            className="hero-desk-prop-left absolute bottom-[15%] left-[6%] z-10 -rotate-[7deg]"
          >
            <BaliDeskMapProp />
          </div>
          <div
            data-parallax-depth="18"
            className="hero-desk-prop-right absolute top-[18%] right-[6%] z-10 rotate-[7deg] pointer-events-none"
          >
            <div className="paper-cotton p-2 pb-5 rounded-[2px] shadow-papercraft w-[146px] border border-[#DDD5C5]">
              <img
                src={cldThumb('couple/ade-night-lights', 480)}
                alt="Ade di bawah lampu malam"
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>

          {/* 3D Binder Stage Container */}
          <div className="binder-perspective relative z-20 flex items-center justify-center">
            <div
              ref={binderWrapRef}
              className="binder-3d relative w-[min(84vw,1160px)] aspect-[1160/740]"
            >
              {/* Outer Hardcover Shell Frame */}
              <div
                className={`absolute -inset-[12px] rounded-[14px] bg-[#242322] border border-[#1A1918] shadow-binder transition-opacity duration-500 ${
                  spineVisible ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="absolute inset-y-[12px] left-[10px] right-[10px] rounded-[6px] bg-[#DFDCD3]" />
                <div className="absolute inset-y-[12px] left-[14px] right-[14px] rounded-[6px] bg-[#ECE9E0]" />
              </div>

              {/* Static Right Base Page (Spread 04 Right Meta-UI) */}
              <div
                ref={baseRightRef}
                className="absolute top-0 left-1/2 w-1/2 h-full z-0 pointer-events-none"
              >
                <Spread4RightFace
                  onSelectFile={handleSelectFile}
                  onSelectFolder={handleSelectFolder}
                />
              </div>

              {/* LEAF 0: Front Cover / Inside Cover Pocket */}
              <div ref={(el) => { leafRefs.current[0] = el; }} className="page-leaf">
                <div className="page-face page-face--front shadow-binder rounded-r-[14px]">
                  <CoverFrontFace />
                </div>
                <div className="page-face page-face--back">
                  <InsideCoverBackFace />
                </div>
              </div>

              {/* LEAF 1: Prologue Right / Spread 01 Left */}
              <div ref={(el) => { leafRefs.current[1] = el; }} className="page-leaf">
                <div className="page-face page-face--front">
                  <PrologueRightFace />
                </div>
                <div className="page-face page-face--back">
                  <Spread1LeftFace onSelectPolaroid={handleSelectPolaroid} />
                </div>
              </div>

              {/* LEAF 2: Spread 01 Right / Spread 02 Left (Memory Map) */}
              <div ref={(el) => { leafRefs.current[2] = el; }} className="page-leaf">
                <div className="page-face page-face--front">
                  <Spread1RightFace onSelectPolaroid={handleSelectPolaroid} />
                </div>
                <div className="page-face page-face--back">
                  <Spread2LeftFace {...spreadCbs} />
                </div>
              </div>

              {/* LEAF 3: Spread 02 Right (Memory Map) / Spread 03 Left (Everyday Rituals) */}
              <div ref={(el) => { leafRefs.current[3] = el; }} className="page-leaf">
                <div className="page-face page-face--front">
                  <Spread2RightFace {...spreadCbs} />
                </div>
                <div className="page-face page-face--back">
                  <Spread3LeftFace onSelectPolaroid={handleSelectPolaroid} />
                </div>
              </div>

              {/* LEAF 4: Spread 03 Right / Spread 04 Left (Warm Kraft + Bali Map) */}
              <div ref={(el) => { leafRefs.current[4] = el; }} className="page-leaf">
                <div className="page-face page-face--front">
                  <Spread3RightFace />
                </div>
                <div className="page-face page-face--back">
                  <Spread4LeftFace />
                </div>
              </div>

              {/* Brushed Chrome 3-Ring Spine Overlay + Edge Clips + Clickable Chapter Tabs */}
              <BinderChromeOverlay
                activeChapter={activeChapter}
                onSelectChapter={handleJumpChapter}
                showSpineRings={spineVisible}
              />
            </div>
          </div>

          {/* Handwritten Scroll Cue */}
          <p className="hero-scroll-cue absolute bottom-7 inset-x-0 text-center font-serif italic text-[15px] text-[#4E4C47] pointer-events-none">
            {SCRAPBOOK_DATA.hero.scrollCue}
          </p>
        </section>

        {/* ===================================================================
            ACT 2 — VINYL ANIMATED SONG PLAYER & SYNCED LYRICS
            =================================================================== */}
        <VinylLyricsSection
          soundEnabled={soundEnabled}
          onEnableSound={handleEnableSound}
          onSelectPolaroid={handleSelectPolaroid}
          onPlayingChange={setVinylPlaying}
        />

        {/* ===================================================================
            ACT 2.5 — WATCHABLE 35MM ANALOG MEMORY FILM ROLL (Before the Letter)
            =================================================================== */}
        <MemoryFilmRollSection
          onContinueToLetter={handleJumpToLetter}
          onEnterSection={setSectionLabel}
        />

        {/* ===================================================================
            ACT 3 & 4 — UNLIMITED HORIZON, WAX-SEALED FEELING LETTER & TIME-LOOP
            =================================================================== */}
        <UnlimitedHorizonSection
          isLooping={isLooping}
          onTriggerTimeLoop={handleTriggerTimeLoop}
          onEnterSection={setSectionLabel}
        />

        {/* Interactive Detail Modals (Polaroid Back Note, Map Location Sheet, Folder Preview) */}
        <DetailModals
          polaroid={activePolaroid}
          pin={activePin}
          folder={activeFolder}
          onClose={() => {
            setActivePolaroid(null);
            setActivePin(null);
            setActiveFolder(null);
          }}
        />

        {/* ===================================================================
            SEAMLESS TIME-LOOP TRANSITION VEIL
            =================================================================== */}
        <div
          aria-hidden={!isLooping}
          className={`fixed inset-0 z-[95] flex flex-col items-center justify-center transition-opacity duration-700 ${
            isLooping ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          style={{
            background:
              'radial-gradient(ellipse 75% 70% at 50% 45%, #3B291C 0%, #1C130C 68%, #100B07 100%)',
          }}
        >
          <div className="relative flex items-center justify-center w-24 h-24">
            <div className="animate-slow-orbit absolute inset-0 rounded-full border border-dashed border-[#E5C992]/55" />
            <div className="w-16 h-16 rounded-full border border-[#E5C992]/35 flex items-center justify-center bg-[#2A1D14]/80">
              <InfinityIcon className="w-7 h-7 text-[#F2DAA5]" />
            </div>
          </div>
          <p className="mt-6 font-display italic text-[24px] text-[#FAF3E3]">
            {KEEPSAKE_DATA.timeLoop.rewindingLabel}
          </p>
          <p className="mt-2 font-mono text-[10px] tracking-[0.24em] text-[#D4B67F]/80 uppercase">
            TIME LOOP · VOLUME 01 → ∞
          </p>
        </div>
      </div>
    </div>
  );
};
