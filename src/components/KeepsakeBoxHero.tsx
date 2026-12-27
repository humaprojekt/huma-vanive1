import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BookOpen, KeyRound, Mail, Sparkles, X } from 'lucide-react';
import { KEEPSAKE_DATA } from '../data/keepsake';
import { SCRAPBOOK_DATA } from '../data/scrapbook';
import { soundEngine } from '../lib/soundEngine';
import { cldAtmosphere, cldCraft, cldThumb } from '../lib/cloudinary';

interface KeepsakeBoxHeroProps {
  isOpen: boolean;
  loopCount: number;
  onOpenBox: () => void;
  onEnterBook: () => void;
  onJumpToLetter: () => void;
}

/**
 * ACT 0 — PHOTOGRAPHIC PAPERCRAFT & VINTAGE WALNUT KEEPSAKE BOX
 * Built from real photographed wood/linen textures, physical directional window light,
 * deckled cotton paper tags, and real pressed botanicals + vintage tickets inside the lid.
 */
export const KeepsakeBoxHero: React.FC<KeepsakeBoxHeroProps> = ({
  isOpen,
  loopCount,
  onOpenBox,
  onEnterBook,
  onJumpToLetter,
}) => {
  const lidRef = useRef<HTMLDivElement | null>(null);
  const lidShadeRef = useRef<HTMLDivElement | null>(null);
  const chamberShadowRef = useRef<HTMLDivElement | null>(null);
  const treasuresRef = useRef<HTMLDivElement | null>(null);
  const openHintRef = useRef<HTMLDivElement | null>(null);

  const [showBoxNote, setShowBoxNote] = useState(false);
  const [showKeyTip, setShowKeyTip] = useState(false);
  const hasAnimatedOpenRef = useRef(false);

  const box = KEEPSAKE_DATA.box;

  // Choreographed physical 3D wooden lid hinge + realistic cast shadow shift
  useEffect(() => {
    const lid = lidRef.current;
    const lidShade = lidShadeRef.current;
    const chamberShadow = chamberShadowRef.current;
    const treasures = treasuresRef.current;
    const hint = openHintRef.current;
    if (!lid || !lidShade || !chamberShadow || !treasures || !hint) return;

    if (isOpen && !hasAnimatedOpenRef.current) {
      hasAnimatedOpenRef.current = true;
      const tl = gsap.timeline();

      // 1. Physical weighted lid hinge open on top brass hinges
      tl.to(lid, {
        rotateX: 114,
        duration: 1.45,
        ease: 'power3.inOut',
      })
        // 2. Interior shadow lifts naturally as afternoon window light enters the box
        .to(
          chamberShadow,
          {
            opacity: 0,
            duration: 1.05,
            ease: 'power2.out',
          },
          0.32
        )
        // 3. Subtle raking light highlight across open lid surface
        .to(
          lidShade,
          {
            opacity: 0.14,
            duration: 1.1,
            ease: 'power2.out',
          },
          0.45
        )
        // 4. Tactile paper objects inside gently settle into focus
        .fromTo(
          treasures.querySelectorAll('.treasure-item'),
          { y: 12, opacity: 0.45, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.12,
            duration: 0.8,
            ease: 'power3.out',
          },
          0.62
        )
        .fromTo(
          hint,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
          1.15
        );
    } else if (!isOpen && hasAnimatedOpenRef.current) {
      // Seamless physical lid close for Time-Loop reset
      hasAnimatedOpenRef.current = false;
      setShowBoxNote(false);
      const tl = gsap.timeline();
      tl.to(hint, { opacity: 0, y: 8, duration: 0.28 })
        .to(chamberShadow, { opacity: 0.72, duration: 0.85, ease: 'power2.in' }, 0.15)
        .to(lid, { rotateX: 0, duration: 1.15, ease: 'power3.inOut' }, 0.08)
        .to(lidShade, { opacity: 0, duration: 0.6 }, 0.3);
    }
  }, [isOpen]);

  return (
    <section
      id="section-keepsake-box"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden select-none"
      aria-label="Kotak Kenangan Interaktif"
    >
      {/* Real Overhead Vintage Walnut Wood Desk Photograph */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-[1.01]"
        style={{ backgroundImage: `url('${cldAtmosphere('wood-desk', 1600)}')` }}
      />

      {/* Grounded Natural Directional Window Light Falloff (Top-Right -> Soft Dark Vignette Bottom-Left) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 64% at 76% 18%, rgba(255, 236, 198, 0.18) 0%, rgba(28, 19, 12, 0.12) 48%, rgba(12, 8, 5, 0.62) 100%)',
        }}
      />

      {/* Subtle Dappled Afternoon Curtain Sunlight Rays Drifting Slowly Across the Wood Table */}
      <div className="window-sunlight-rays pointer-events-none absolute -inset-16 z-[5]" />

      {/* Top Archival Whisper / Loop 2+ Banner */}
      <div className="relative z-20 text-center mb-5 px-6">
        {loopCount > 0 ? (
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1C140E]/78 border border-[#DFC79C]/30 backdrop-blur-md text-[#F4E9D6] font-mono text-[10px] tracking-[0.14em] shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#DFC79C]" />
            <span>{box.loopWhisper.replace('{n}', String(loopCount + 1))}</span>
          </div>
        ) : (
          <p className="font-mono text-[10px] tracking-[0.28em] text-[#EDE0CA]/85 uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
            {box.eyebrow}
          </p>
        )}
      </div>

      {/* =====================================================================
          3D PHOTOGRAPHIC WALNUT & LINEN KEEPSAKE BOX
          ===================================================================== */}
      <div
        className="relative z-20 flex flex-col items-center"
        style={{ perspective: '2200px' }}
      >
        <div
          className={`relative w-[690px] xl:w-[750px] aspect-[16/10] transition-transform duration-1000 ease-out ${
            isOpen ? 'translate-y-[96px]' : 'translate-y-0'
          }`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Grounded Contact Shadow Directly Under the Physical Wooden Chest */}
          <div
            className="pointer-events-none absolute -inset-x-3 -bottom-6 h-12 rounded-[24px] blur-xl opacity-75"
            style={{ background: 'rgba(8, 4, 2, 0.85)' }}
          />

          {/* BOX INTERIOR BASE (Real Photographed Walnut Walls + Raw Linen Lining + Dried Lavender!) */}
          <div className="shadow-physical-box relative w-full h-full rounded-[6px] overflow-hidden bg-[#2D1E14]">
            <img
              src={cldCraft('box-interior', 1400)}
              alt="Bagian dalam kotak kenangan kayu walnut"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover"
            />

            {/* Realistic Interior Ambient Occlusion Shadow (lifts smoothly as the wooden lid swings up) */}
            <div
              ref={chamberShadowRef}
              className="pointer-events-none absolute inset-0 bg-[#120B06] opacity-72 z-30"
            />

            {/* INTERACTIVE PAPERCRAFT TREASURES NESTLED INSIDE THE TWO LINEN COMPARTMENTS */}
            <div
              ref={treasuresRef}
              className="relative z-20 w-full h-full grid grid-cols-2 px-[7.5%] py-[8%] gap-[5%]"
            >
              {/* LEFT COMPARTMENT: Hardcover Scrapbook Binder resting beside the real dried lavender */}
              <div className="treasure-item relative flex flex-col items-center justify-center pl-4">
                {/* Underlying fanned matte vintage print peeking underneath */}
                <div className="pointer-events-none absolute top-2 right-4 w-[112px] h-[84px] paper-cotton p-1.5 rotate-[7deg] shadow-papercraft rounded-[1.5px]">
                  <img
                    src={cldThumb('couple/all-white-couple', 480)}
                    alt=""
                    className="w-full h-full object-cover sepia-[0.14] contrast-[0.96]"
                  />
                </div>

                {/* Clickable Hardcover Journal Binder */}
                <button
                  type="button"
                  disabled={!isOpen}
                  onClick={() => {
                    soundEngine.playPageFlip();
                    onEnterBook();
                  }}
                  className="group relative z-10 w-[212px] xl:w-[228px] aspect-[3/3.65] rounded-r-[7px] rounded-l-[2px] bg-[#242220] border border-[#3B3833] p-3.5 flex flex-col items-center justify-between shadow-[6px_14px_24px_rgba(12,8,4,0.52)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[10px_22px_34px_rgba(12,8,4,0.62)] cursor-pointer focus:outline-none"
                >
                  {/* Bookcloth spine crease */}
                  <div className="absolute inset-y-0 left-3.5 w-[2px] bg-[#141312]" />
                  <div className="absolute inset-y-0 left-[16px] w-[1px] bg-[#3E3B36]" />

                  {/* Pasted Handmade Cotton Cover Label */}
                  <div className="w-full paper-cotton rounded-[1.5px] p-1.5 shadow-sm mt-0.5">
                    <div className="border border-[#CFC7B7] px-2 py-2 text-center">
                      <p className="font-mono text-[7px] tracking-[0.15em] text-[#7D7970]">
                        {SCRAPBOOK_DATA.meta.editionLabel}
                      </p>
                      <p className="font-[var(--font-display)] text-[14px] text-[#1C1B19] mt-0.5 leading-tight">
                        {SCRAPBOOK_DATA.hero.coverTitle}
                      </p>
                    </div>
                  </div>

                  {/* Mini Taped Archival Photo */}
                  <div className="relative my-auto">
                    <div className="washi-tape absolute -top-2 left-1/2 -translate-x-1/2 w-[44px] h-[11px] -rotate-[5deg] z-10" />
                    <div className="paper-cotton p-1.5 shadow-md -rotate-[1.8deg] w-[126px]">
                      <img
                        src={SCRAPBOOK_DATA.hero.coverPhoto}
                        alt={SCRAPBOOK_DATA.hero.coverTitle}
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </div>
                  </div>

                  {/* Tactile Paper Bookmark Tag */}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] bg-[#F4EFE4]/92 text-[#1C1B19] font-mono text-[8.5px] font-medium tracking-[0.12em] uppercase shadow-sm group-hover:bg-[#B84A39] group-hover:text-[#FAF6EE] transition-colors">
                    <BookOpen className="w-3 h-3" /> {box.openBookCta}
                  </span>
                </button>

                {/* Antique Brass Key Tag tucked bottom-left */}
                <div
                  className="absolute bottom-0 left-2 z-20"
                  onMouseEnter={() => setShowKeyTip(true)}
                  onMouseLeave={() => setShowKeyTip(false)}
                >
                  <button
                    type="button"
                    disabled={!isOpen}
                    onClick={() => {
                      soundEngine.playBrassLatch();
                      onJumpToLetter();
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] paper-cotton border border-[#C9BEA8] text-[#3A2E22] shadow-papercraft hover:bg-[#1C1B19] hover:text-[#FAF6EE] hover:border-[#1C1B19] transition-colors cursor-pointer"
                    title={box.keyTooltip}
                  >
                    <KeyRound className="w-3 h-3 -rotate-45 text-[#9C763A]" />
                    <span className="font-mono text-[8.5px] tracking-[0.12em] uppercase">
                      Kunci Surat
                    </span>
                  </button>
                  {showKeyTip && isOpen && (
                    <div className="absolute -top-9 left-0 whitespace-nowrap px-2.5 py-1 rounded bg-[#1C1713] text-[#F4E8D1] font-mono text-[9px] shadow-xl">
                      {box.keyTooltip}
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT COMPARTMENT: Handmade Cotton Rag Paper Note Bundle */}
              <div className="treasure-item relative flex flex-col items-center justify-center">
                <button
                  type="button"
                  disabled={!isOpen}
                  onClick={() => {
                    soundEngine.playPaperTap();
                    setShowBoxNote(true);
                  }}
                  className="group relative w-[214px] xl:w-[230px] h-[256px] xl:h-[272px] paper-cotton rounded-[2px] p-5 text-left rotate-[1.4deg] shadow-papercraft border border-[#DCD4C3] transition-all duration-400 hover:rotate-0 hover:-translate-y-2 cursor-pointer focus:outline-none"
                >
                  {/* Layered second cotton sheet peeking beneath */}
                  <div className="pointer-events-none absolute -inset-1 -z-10 rounded-[2px] bg-[#E3DAC8] -rotate-[3.2deg] shadow-md" />

                  {/* Delicate masking tape tab holding top edge */}
                  <div className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-[56px] h-[15px] -rotate-[2deg]" />

                  <p className="font-mono text-[8px] tracking-[0.15em] text-[#9E4936]">
                    {box.boxNote.badge}
                  </p>
                  <p className="font-[var(--font-display)] italic text-[17px] text-[#1C1B19] mt-2 leading-snug">
                    {box.boxNote.title}
                  </p>
                  <div className="w-8 h-[1px] bg-[#CFC5B2] my-2.5" />
                  <p className="font-[var(--font-serif)] text-[12.5px] leading-[1.6] text-[#4E4A42] line-clamp-4">
                    {box.boxNote.body[0]}
                  </p>

                  <span className="absolute bottom-3.5 inset-x-4 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-[3px] bg-[#24211E] text-[#F8F4EC] font-mono text-[8.5px] tracking-[0.13em] uppercase group-hover:bg-[#9E4936] transition-colors">
                    <Mail className="w-3 h-3" /> Baca Catatan Awal
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* =================================================================
              3D HINGED PHOTOGRAPHIC WOODEN & LINEN LID (Closed Front + Real Inside Keepsakes)
              ================================================================= */}
          <div
            ref={lidRef}
            className="absolute inset-0 z-30 rounded-[6px]"
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* OUTER CLOSED LID — Real Photograph of Walnut + Woven Linen + Real Cream Silk Bow! */}
            <div
              onClick={() => {
                if (!isOpen) onOpenBox();
              }}
              role={!isOpen ? 'button' : undefined}
              tabIndex={!isOpen ? 0 : -1}
              onKeyDown={(e) => {
                if (!isOpen && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onOpenBox();
                }
              }}
              className={`absolute inset-0 rounded-[6px] overflow-hidden shadow-physical-box ${
                !isOpen ? 'cursor-pointer group' : 'pointer-events-none'
              }`}
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <img
                src={cldCraft('box-lid-closed', 1400)}
                alt="Kotak kenangan kayu walnut dan linen tertutup pita satin"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.012]"
              />

              {/* Subtle Letterpress Handmade Cotton Title Label tucked neatly above the satin bow */}
              <div className="pointer-events-none absolute top-[13%] left-1/2 -translate-x-1/2 w-[300px] paper-cotton rounded-[2px] p-1.5 shadow-[0_6px_16px_rgba(20,14,8,0.28)] border border-[#D8CFC0]/90">
                <div className="border border-[#CFC6B5] px-4 py-2.5 text-center">
                  <p className="font-mono text-[8px] tracking-[0.2em] text-[#7A746A]">
                    {box.plaqueSubtitle}
                  </p>
                  <h1 className="font-[var(--font-display)] text-[22px] xl:text-[24px] text-[#1C1B19] mt-0.5 leading-tight">
                    {box.plaqueTitle}
                  </h1>
                </div>
              </div>

              {/* Whispered Handmade Paper Tag below the Satin Bow inviting click */}
              {!isOpen && (
                <div className="pointer-events-none absolute bottom-[12%] left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-2 px-5 py-2 rounded-[3px] paper-cotton border border-[#CFC5B2] text-[#2A2621] font-[var(--font-serif)] italic text-[14.5px] shadow-[0_6px_18px_rgba(14,10,6,0.34)] group-hover:bg-[#1C1B19] group-hover:text-[#FAF6EE] group-hover:border-[#1C1B19] transition-colors">
                    {box.closedPrompt}
                  </span>
                </div>
              )}
            </div>

            {/* INSIDE LID FACE — Real Photograph of Pressed Indigo Flower + Taped Vintage Tickets! */}
            <div
              className="absolute inset-0 rounded-[6px] overflow-hidden border-[12px] border-[#523621] shadow-[0_-12px_32px_rgba(8,5,2,0.45)]"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateX(180deg)',
              }}
            >
              <img
                src={cldCraft('box-lid-inside', 1400)}
                alt="Bunga kering dan tiket kenangan tertempel di balik tutup kotak"
                className="w-full h-full object-cover"
              />
              {/* Subtle natural directional light falloff across angled open lid */}
              <div
                ref={lidShadeRef}
                className="pointer-events-none absolute inset-0 opacity-0"
                style={{
                  background:
                    'linear-gradient(155deg, rgba(255, 240, 210, 0.35) 0%, transparent 45%, rgba(12, 7, 3, 0.42) 100%)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Prompt once opened */}
        <div
          ref={openHintRef}
          className={`relative z-20 mt-[124px] flex flex-col items-center gap-2 opacity-0 ${
            isOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <p className="font-[var(--font-serif)] italic text-[15px] text-[#F2E6D3]/92 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
            {box.openHint}
          </p>
        </div>

        {/* Quiet audio hint when closed */}
        {!isOpen && (
          <p className="relative z-20 mt-9 font-mono text-[10px] tracking-[0.15em] text-[#E4D5BC]/75 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
            {box.closedSubPrompt}
          </p>
        )}
      </div>

      {/* Natural bottom vignette transition into MilestonesBridge */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-10"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, rgba(28, 20, 14, 0.8) 100%)',
        }}
      />

      {/* Handmade Cotton Paper Modal for Opening Box Note */}
      {showBoxNote && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-6 bg-[#140E09]/72 backdrop-blur-sm"
          onClick={() => setShowBoxNote(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-[520px] paper-cotton stock-ruled rounded-[4px] p-10 shadow-[0_28px_64px_rgba(0,0,0,0.58)] border border-[#D8CEBA]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowBoxNote(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#FAF6EE]/90 border border-[#D8CEBA] text-[#5F5D57] hover:text-[#1C1B19] cursor-pointer"
              aria-label="Tutup catatan kotak"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="font-mono text-[9.5px] tracking-[0.2em] text-[#9E4936]">
              {box.boxNote.badge}
            </p>
            <h3 className="font-[var(--font-display)] italic text-[28px] text-[#1C1B19] mt-2 leading-tight">
              {box.boxNote.title}
            </h3>
            <p className="font-mono text-[10px] text-[#858076] mt-1">{box.boxNote.date}</p>
            <div className="w-12 h-[1px] bg-[#CFC5B2] my-5" />
            <div className="space-y-4 font-[var(--font-serif)] text-[16px] leading-[1.78] text-[#403D37]">
              {box.boxNote.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <p className="font-[var(--font-script)] font-bold text-[23px] text-[#1C1B19] mt-7 text-right">
              {box.boxNote.signature}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
