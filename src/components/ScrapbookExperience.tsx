import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type Lenis from 'lenis';

import { SCRAPBOOK_DATA, type ArchiveFile, type ArchiveFolder, type PolaroidItem } from '../data/scrapbook';
import type { MemoryPin } from '../data/memoryMap';
import { createUnifiedSmoothScroll } from '../lib/smoothScroll';
import { soundEngine } from '../lib/soundEngine';

import { TopBar } from './TopBar';
import { BinderChromeOverlay } from './BinderChrome';
import {
  BaliDeskMapProp,
  BrassPenProp,
  CoffeeCupProp,
  DriedFlowerProp,
} from './Keepsakes';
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
import { PostcardFooter } from './PostcardFooter';
import { DetailModals } from './DetailModals';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CHAPTER_LABELS = [
  'SAMPUL · 00 / 04',
  'PROLOG · DEDIKASI',
  'BAB 01 · AWAL CERITA',
  'BAB 02 · PETA KENANGAN',
  'BAB 03 · KEBIASAAN KECIL',
  'BAB 04 · ARSIP & PERJALANAN',
  'EPILOG · LAGU & LIRIK',
  'PENUTUP · KARTU POS',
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

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [sectionLabel, setSectionLabel] = useState(CHAPTER_LABELS[0]);
  const [activeChapter, setActiveChapter] = useState(0);
  const [spineVisible, setSpineVisible] = useState(false);
  const [mapViewMode, setMapViewMode] = useState<'map' | 'grid'>('map');

  // Mobile Single-Page Left-Spine Deck state
  const [mobilePageIdx, setMobilePageIdx] = useState(0);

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

  const handleRewindToTop = useCallback(() => {
    soundEngine.playRewindFlutter();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 2.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Initialize unified Lenis + GSAP ticker once
  useEffect(() => {
    const { lenis, destroy } = createUnifiedSmoothScroll();
    lenisRef.current = lenis;
    return () => {
      destroy();
      lenisRef.current = null;
    };
  }, []);

  // Subtle mouse-move parallax depth on Hero desk keepsakes (Desktop)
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

  // Master GSAP ScrollTrigger Choreography (Desktop 3D Pinned Binder + Bridging 2 Fan-out + Postcard)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // DESKTOP (>= 1024px): Full 3D Center-Hinged 2-Page Scrapbook Spreads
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
              topLeftIdx = i; // Highest flipped index sits on top of left pile
            } else if (topRightIdx === N) {
              topRightIdx = i; // Lowest unflipped index sits on top of right pile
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

            // Strict pointer-events isolation: ONLY top visible left back face & top visible right front face accept hits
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

          // Static base right page (Spread 04 Right Meta-UI) only receives hits when all 5 leaves are turned
          if (baseRightRef.current) {
            const baseActive = !anyActivelyTurning && topRightIdx === N;
            baseRightRef.current.style.pointerEvents = baseActive ? 'auto' : 'none';
            baseRightRef.current.style.zIndex = baseActive ? '10' : '0';
          }

          // Trigger tactile Web Audio paper rustle when crossing any page's 90° midpoint
          if (flippedCount !== lastFlippedCountRef.current) {
            const isReverse = flippedCount < lastFlippedCountRef.current;
            soundEngine.playPageFlip(isReverse);
            lastFlippedCountRef.current = flippedCount;
          }

          // Guard React state updates with refs to avoid redundant re-renders during scroll inertia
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
              ? CHAPTER_LABELS[0]
              : CHAPTER_LABELS[Math.min(5, flippedCount)];
          if (nextLabel !== lastLabelRef.current) {
            lastLabelRef.current = nextLabel;
            setSectionLabel(nextLabel);
          }
        };

        // Initialize starting z-index pile
        updateLeafStacking([0, 0, 0, 0, 0]);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: '+=5200',
            pin: true,
            scrub: 0.95,
            // Note: NO anticipatePin with Lenis to avoid unpin jump!
            onUpdate: () => {
              const angles = leaves.map((el) => Number(gsap.getProperty(el, 'rotateY')) || 0);
              updateLeafStacking(angles);
            },
          },
        });
        mainTriggerRef.current = tl.scrollTrigger ?? null;

        // 0.00 -> 0.17: Hero -> Bridging 1 (Desk props drift gently outward, binder centers, Cover opens -180°)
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

        // Breathing room dwell (0.96 -> 1.00)
        tl.to({}, { duration: 0.05 }, 0.96);

        // Section 4 (Bridging 2): Polaroid fan-out & Vinyl Player rise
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
              onEnter: () => setSectionLabel(CHAPTER_LABELS[6]),
              onEnterBack: () => setSectionLabel(CHAPTER_LABELS[6]),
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

        // Section 5 (Postcard Footer)
        gsap.fromTo(
          '.postcard-card',
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#section-footer',
              start: 'top 72%',
              toggleActions: 'play none none reverse',
              onEnter: () => setSectionLabel(CHAPTER_LABELS[7]),
              onEnterBack: () => setSectionLabel(CHAPTER_LABELS[7]),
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

  // Mobile Single-Page Left-Spine Deck pages (each desktop spread splits cleanly into readable single pages!)
  const mobilePages = [
    { label: 'Sampul', render: () => <CoverFrontFace /> },
    { label: 'Prolog', render: () => <PrologueRightFace /> },
    { label: 'Bab 01 · Cerita', render: () => <Spread1LeftFace onSelectPolaroid={handleSelectPolaroid} /> },
    { label: 'Bab 01 · Foto', render: () => <Spread1RightFace onSelectPolaroid={handleSelectPolaroid} /> },
    { label: 'Bab 02 · Peta 1', render: () => <Spread2LeftFace {...spreadCbs} /> },
    { label: 'Bab 02 · Peta 2', render: () => <Spread2RightFace {...spreadCbs} /> },
    { label: 'Bab 03 · Diari', render: () => <Spread3LeftFace onSelectPolaroid={handleSelectPolaroid} /> },
    { label: 'Bab 03 · Catatan', render: () => <Spread3RightFace /> },
    { label: 'Bab 04 · Bali', render: () => <Spread4LeftFace /> },
    { label: 'Bab 04 · Arsip', render: () => <Spread4RightFace onSelectFile={handleSelectFile} onSelectFolder={handleSelectFolder} /> },
  ];

  const turnMobilePage = (delta: -1 | 1) => {
    const next = Math.max(0, Math.min(mobilePages.length - 1, mobilePageIdx + delta));
    if (next !== mobilePageIdx) {
      soundEngine.playPageFlip(delta < 0);
      setMobilePageIdx(next);
    }
  };

  return (
    <div ref={rootRef} className="relative min-h-screen w-full text-[#1C1B19]">
      {/* Fixed Editorial Floating TopBar */}
      <TopBar
        sectionLabel={sectionLabel}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onJumpTop={handleRewindToTop}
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
          <span key={i} className={`dust-mote absolute rounded-full bg-[#FFFDF7] blur-[0.5px] ${cls}`} />
        ))}
      </div>

      {/* =====================================================================
          DESKTOP EXPERIENCE (>= 1024px): SEAMLESS PINNED 3D SCRAPBOOK STAGE
          Sections 1 (Hero Flatlay) -> 2 (Cover Open/Prologue) -> 3 (Spreads 01-04)
          ===================================================================== */}
      <section
        ref={pinnedStageRef}
        className="hidden lg:flex relative h-screen w-full items-center justify-center overflow-hidden"
        aria-label="Buku Kenangan Interaktif 3D"
      >
        {/* Surrounding Hero Desk Flatlay Keepsakes with Mouse Parallax */}
        <div
          data-parallax-depth="18"
          className="hero-desk-prop-left absolute top-[13%] left-[7%] z-10"
        >
          <CoffeeCupProp size={126} />
        </div>
        <div
          data-parallax-depth="24"
          className="hero-desk-prop-left absolute bottom-[14%] left-[6%] z-10 -rotate-[9deg]"
        >
          <BaliDeskMapProp />
        </div>
        <div
          data-parallax-depth="16"
          className="hero-desk-prop-right absolute top-[14%] right-[8%] z-10"
        >
          <DriedFlowerProp />
        </div>
        <div
          data-parallax-depth="20"
          className="hero-desk-prop-right absolute bottom-[18%] right-[7%] z-10 -rotate-[26deg]"
        >
          <BrassPenProp />
        </div>

        {/* 3D Binder Stage Container (Scaled proportionally to fit any desktop viewport!) */}
        <div className="binder-perspective relative z-20 flex items-center justify-center">
          <div
            ref={binderWrapRef}
            className="binder-3d relative w-[min(84vw,1160px)] aspect-[1160/740]"
          >
            {/* Outer Hardcover Shell Frame (visible when binder opens) */}
            <div
              className={`absolute -inset-[12px] rounded-[14px] bg-[#242322] border border-[#1A1918] shadow-binder transition-opacity duration-500 ${
                spineVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {/* Stacked paper thickness edges peeking along outer borders */}
              <div className="absolute inset-y-[12px] left-[10px] right-[10px] rounded-[6px] bg-[#DFDCD3]" />
              <div className="absolute inset-y-[12px] left-[14px] right-[14px] rounded-[6px] bg-[#ECE9E0]" />
            </div>

            {/* Static Right Base Page (Revealed when Leaf 4 finishes turning: Spread 04 Right Meta-UI) */}
            <div ref={baseRightRef} className="absolute top-0 left-1/2 w-1/2 h-full z-0 pointer-events-none">
              <Spread4RightFace
                onSelectFile={handleSelectFile}
                onSelectFolder={handleSelectFolder}
              />
            </div>

            {/* 5 Turnable Double-Sided 3D Leaves */}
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

        {/* Hero Handwritten Scroll Cue */}
        <p className="hero-scroll-cue absolute bottom-7 inset-x-0 text-center font-[var(--font-serif)] italic text-[15px] text-[#4E4C47] pointer-events-none">
          {SCRAPBOOK_DATA.hero.scrollCue}
        </p>
      </section>

      {/* =====================================================================
          MOBILE ADAPTATION (< 1024px): SINGLE-PAGE LEFT-SPINE FLIP DECK
          ===================================================================== */}
      <section className="lg:hidden relative min-h-screen w-full pt-20 pb-12 px-4 flex flex-col items-center justify-center">
        {/* Mobile Page Indicator Pills */}
        <div className="w-full max-w-[420px] flex items-center justify-between mb-3 px-1">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#5F5D57] uppercase">
            {mobilePages[mobilePageIdx].label}
          </span>
          <span className="font-mono text-[10px] text-[#8E8B83]">
            HALAMAN {mobilePageIdx + 1} / {mobilePages.length}
          </span>
        </div>

        {/* Single-Page Left-Spine Binder Card */}
        <div className="relative w-full max-w-[420px] h-[640px] rounded-r-[14px] rounded-l-[6px] bg-[#242322] p-2.5 pl-4 shadow-binder">
          {/* Pinned Left 3-Ring Chrome Hardware */}
          {mobilePageIdx > 0 && (
            <div className="pointer-events-none absolute inset-y-0 -left-1.5 z-30 flex flex-col justify-between py-[20%]">
              {[0, 1, 2].map((r) => (
                <div
                  key={r}
                  className="w-[34px] h-[8px] rounded-full"
                  style={{
                    background:
                      'linear-gradient(180deg, #7E8288 0%, #F4F6F8 36%, #A6ABB2 72%, #5A5E64 100%)',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.4)',
                  }}
                />
              ))}
            </div>
          )}

          <div className="w-full h-full rounded-[8px] overflow-hidden">
            {mobilePages[mobilePageIdx].render()}
          </div>
        </div>

        {/* Tactile Prev / Next Page Flip Controls */}
        <div className="mt-5 w-full max-w-[420px] flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={mobilePageIdx === 0}
            onClick={() => turnMobilePage(-1)}
            className="flex-1 py-2.5 px-4 rounded-full bg-[#F9F9F5] border border-[#1C1B19]/10 font-sans text-xs font-medium text-[#1C1B19] inline-flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Sebelumnya
          </button>
          <button
            type="button"
            disabled={mobilePageIdx === mobilePages.length - 1}
            onClick={() => turnMobilePage(1)}
            className="flex-1 py-2.5 px-4 rounded-full bg-[#1C1B19] font-sans text-xs font-medium text-[#F9F9F5] inline-flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer"
          >
            Balik Halaman <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 — BRIDGING 2: VINYL ANIMATED SONG PLAYER & SYNCED LYRICS
          ===================================================================== */}
      <VinylLyricsSection
        soundEnabled={soundEnabled}
        onEnableSound={handleEnableSound}
        onSelectPolaroid={handleSelectPolaroid}
      />

      {/* =====================================================================
          SECTION 5 — FOOTER: VINTAGE POSTCARD COLOPHON
          ===================================================================== */}
      <PostcardFooter onRewind={handleRewindToTop} />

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
    </div>
  );
};
