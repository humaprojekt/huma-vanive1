import React from 'react';
import { SCRAPBOOK_DATA, type ArchiveFile, type ArchiveFolder, type PolaroidItem } from '../data/scrapbook';
import type { MemoryPin } from '../data/memoryMap';
import {
  BaliSpreadMapCard,
  CoffeeCupProp,
  PolaroidCard,
  SilverPaperclip,
} from './Keepsakes';
import { MemoryMapHalf } from './MemoryMapSpread';

export interface SpreadCallbacks {
  onSelectPolaroid: (item: PolaroidItem) => void;
  onSelectPin: (pin: MemoryPin) => void;
  onSelectFolder: (folder: ArchiveFolder) => void;
  mapViewMode: 'map' | 'grid';
  onChangeMapView: (mode: 'map' | 'grid') => void;
}

/** Leaf 0 Front — Closed Matte Charcoal Hardcover Binder Cover */
export const CoverFrontFace: React.FC = () => {
  const { meta, hero } = SCRAPBOOK_DATA;
  return (
    <div className="relative w-full h-full bg-[#242322] rounded-r-[14px] rounded-l-[4px] border border-[#353330] flex flex-col items-center justify-between py-9 px-8 select-none overflow-hidden">
      {/* Subtle vertical bookcloth spine crease */}
      <div className="absolute inset-y-0 left-[32px] w-[2px] bg-[#141312]" />
      <div className="absolute inset-y-0 left-[34px] w-[1px] bg-[#3A3835]" />

      {/* Pasted Ivory Archival Cover Label */}
      <div
        className="relative z-10 w-full max-w-[356px] bg-[#F8F6F1] rounded-[3px] p-2.5 mt-4"
        style={{ boxShadow: '2px 6px 14px rgba(0,0,0,0.34)' }}
      >
        <div className="border border-[#D8D3C8] px-4 py-5 text-center">
          <p className="font-mono text-[9.5px] tracking-[0.16em] text-[#8E8B83]">
            {meta.editionLabel}
          </p>
          <h1 className="font-[var(--font-display)] text-[23px] xl:text-[26px] text-[#1C1B19] mt-2 leading-tight">
            {hero.coverTitle}
          </h1>
          <p className="font-sans text-[9.5px] font-medium tracking-[0.14em] text-[#5F5D57] mt-2.5">
            {meta.coupleNames} · {meta.subtitle}
          </p>
        </div>
      </div>

      {/* Mini Torn-Paper Portrait Keepsake + Masking Tape */}
      <div className="relative z-10 my-auto flex flex-col items-center">
        <div className="relative">
          <div className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-[78px] h-[20px] -rotate-[7deg] z-20" />
          <div className="torn-paper-shadow">
            <div className="torn-paper-card -rotate-[2deg] w-[238px] xl:w-[258px]">
              <img
                src={hero.coverPhoto}
                alt={hero.coverTitle}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
        <p className="font-[var(--font-script)] text-[19px] text-[#B9B4AA] mt-5 text-center">
          {hero.coverQuote}
        </p>
      </div>

      <div className="h-2" />
    </div>
  );
};

/** Leaf 0 Back — Inside Front Cover with Kraft Diagonal Pocket & Archive Index Card */
export const InsideCoverBackFace: React.FC = () => {
  const { prologue } = SCRAPBOOK_DATA;
  return (
    <div className="relative w-full h-full bg-[#343230] rounded-l-[8px] overflow-hidden select-none p-7 flex flex-col justify-between">
      <p className="font-mono text-[9.5px] tracking-[0.15em] text-[#8E8B83]">
        {prologue.insideLabel}
      </p>

      {/* Tucked Library Archive Index Card */}
      <div className="relative z-10 mx-auto w-[84%] -rotate-[3deg] bg-[#F8F6F1] stock-ruled rounded-[4px] p-5 shadow-[3px_8px_18px_rgba(0,0,0,0.34)] mb-12">
        <SilverPaperclip className="absolute -top-5 left-8 -rotate-[12deg]" />
        <p className="font-mono text-[9.5px] tracking-[0.12em] text-[#B84A39] mb-3">
          {prologue.cardHeader}
        </p>
        <div className="space-y-1.5 font-[var(--font-script)] font-bold text-[17px] leading-[26px] text-[#2A2926]">
          {prologue.cardLines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>

      {/* Diagonal Warm Kraft Inside Pocket */}
      <div
        className="absolute inset-x-0 bottom-0 h-[44%] stock-kraft shadow-[0_-6px_18px_rgba(0,0,0,0.3)] flex items-end p-6"
        style={{ clipPath: 'polygon(0 14%, 100% 0%, 100% 100%, 0% 100%)' }}
      >
        <p className="font-mono text-[9.5px] tracking-[0.16em] text-[#6B5A42]">
          {prologue.pocketStamp}
        </p>
      </div>

      <div className="gutter-shadow-left pointer-events-none absolute inset-y-0 right-0 w-14" />
    </div>
  );
};

/** Leaf 1 Front — Prologue Dedication + Torn-Paper Couple Cutout Stamp */
export const PrologueRightFace: React.FC = () => {
  const { prologue } = SCRAPBOOK_DATA;
  return (
    <div className="relative w-full h-full stock-editorial paper-grain rounded-r-[8px] p-7 xl:p-10 pl-10 xl:pl-12 flex flex-col justify-between">
      <div className="gutter-shadow-right pointer-events-none absolute inset-y-0 left-0 w-14" />

      <div className="relative z-10">
        <p className="font-sans text-[10px] font-semibold tracking-[0.18em] text-[#8E8B83]">
          {prologue.eyebrow}
        </p>
        <h2 className="prologue-reveal font-[var(--font-display)] text-[26px] xl:text-[32px] leading-[1.2] text-[#1C1B19] mt-3">
          {prologue.headline}
        </h2>
        <p className="prologue-reveal font-[var(--font-serif)] text-[14px] xl:text-[15px] leading-[1.65] text-[#5F5D57] mt-4 max-w-[410px]">
          {prologue.body}
        </p>
      </div>

      {/* Torn-Paper Couple Stamp + Hand-drawn Marker Callouts (Ref 1) */}
      <div className="prologue-stamp relative z-10 my-auto pt-4 flex flex-col items-center">
        <div className="w-full max-w-[345px] flex justify-between px-2 mb-1">
          <div className="flex flex-col items-center">
            <span className="font-[var(--font-script)] font-bold text-[15px] text-[#1C1B19]">
              {prologue.partnerLeftNote}
            </span>
            <svg width="26" height="30" viewBox="0 0 26 30" fill="none" className="-mt-0.5">
              <path
                d="M10 2 C14 10, 16 18, 13 26 M6 20 L13 27 L20 20"
                stroke="#1C1B19"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-[var(--font-script)] font-bold text-[15px] text-[#1C1B19]">
              {prologue.partnerRightNote}
            </span>
            <svg width="26" height="30" viewBox="0 0 26 30" fill="none" className="-mt-0.5">
              <path
                d="M18 2 C13 10, 9 18, 8 26 M2 20 L8 27 L16 21"
                stroke="#1C1B19"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="torn-paper-shadow">
          <div className="torn-paper-card -rotate-[2deg] w-[290px] xl:w-[330px]">
            <img
              src={prologue.cutoutPhoto}
              alt="Potret berdua di kafe"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </div>

      <p className="relative z-10 text-right font-[var(--font-script)] font-bold text-[16px] text-[#8E8B83]">
        {prologue.turnHint}
      </p>
    </div>
  );
};

/** Leaf 1 Back — Spread 01 Left: How We Met Narrative (Ruled Paper) */
export const Spread1LeftFace: React.FC<{ onSelectPolaroid: (p: PolaroidItem) => void }> = ({
  onSelectPolaroid,
}) => {
  const ch = SCRAPBOOK_DATA.chapter1;
  return (
    <div className="relative w-full h-full stock-ruled paper-grain rounded-l-[8px] p-7 xl:p-10 pr-10 xl:pr-12 flex flex-col justify-between">
      <div className="gutter-shadow-left pointer-events-none absolute inset-y-0 right-0 w-14" />

      <div className="relative z-10">
        <p className="font-sans text-[10px] font-semibold tracking-[0.16em] text-[#8E8B83]">
          {ch.eyebrow}
        </p>
        <h2 className="font-[var(--font-display)] text-[28px] xl:text-[34px] leading-[1.18] text-[#1C1B19] mt-3">
          {ch.headline}
        </h2>
        <div className="mt-4 space-y-3.5 font-[var(--font-serif)] text-[14px] xl:text-[15px] leading-[1.72] text-[#5F5D57]">
          {ch.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>

      {/* Bottom Zone: Clipped Torn-Edge Paper Scrap + Mini Polaroid */}
      <div className="relative z-10 flex items-end justify-between gap-4 pt-3">
        <div className="relative w-[56%]">
          <SilverPaperclip className="absolute -top-5 left-5 -rotate-[10deg] z-20" />
          <div className="torn-paper-shadow">
            <div className="torn-paper-card !bg-[#EFEDE7] -rotate-[2.4deg] !p-4">
              <p className="font-[var(--font-script)] font-bold text-[17px] leading-snug text-[#2A2926]">
                {ch.tornQuote}
              </p>
              <p className="font-[var(--font-script)] text-[14px] text-[#6A6760] mt-1">
                {ch.tornSource}
              </p>
            </div>
          </div>
        </div>

        <PolaroidCard
          item={ch.miniPolaroid}
          onSelect={onSelectPolaroid}
          compact
          className="w-[132px] xl:w-[144px] shrink-0"
        />
      </div>
    </div>
  );
};

/** Leaf 2 Front — Spread 01 Right: Asymmetric Taped Polaroid Collage + Curved SVG Arrows */
export const Spread1RightFace: React.FC<{ onSelectPolaroid: (p: PolaroidItem) => void }> = ({
  onSelectPolaroid,
}) => {
  const ch = SCRAPBOOK_DATA.chapter1;
  return (
    <div className="relative w-full h-full stock-editorial paper-grain rounded-r-[8px] p-6 xl:p-8 pl-10 xl:pl-12 flex flex-col">
      <div className="gutter-shadow-right pointer-events-none absolute inset-y-0 left-0 w-14" />

      <p className="relative z-10 font-sans text-[9.5px] font-medium tracking-[0.14em] text-[#8E8B83]">
        {ch.rightEyebrow}
      </p>

      <div className="relative z-10 flex-1 mt-3">
        {/* Polaroid 1 (Top Left) */}
        <div className="absolute top-1 left-1 w-[45%] max-w-[214px] z-10 hover:z-40 focus-within:z-40">
          <PolaroidCard item={ch.polaroids[0]} onSelect={onSelectPolaroid} />
        </div>

        {/* Margin Note + Curved Arrow (Top Right) */}
        <div className="absolute top-2 right-2 text-right max-w-[165px] pointer-events-none">
          <p className="font-[var(--font-script)] font-bold text-[16px] leading-tight text-[#2A2926] whitespace-pre-line">
            {ch.marginNotes.top}
          </p>
          <svg width="48" height="36" viewBox="0 0 48 36" fill="none" className="ml-auto mr-6 mt-1">
            <path
              d="M42 2 C32 22, 16 28, 3 26 M11 19 L3 26 L12 33"
              stroke="#1C1B19"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Polaroid 2 (Center Right) */}
        <div className="absolute top-[28%] right-2 w-[43%] max-w-[202px] z-20 hover:z-40 focus-within:z-40">
          <PolaroidCard item={ch.polaroids[1]} onSelect={onSelectPolaroid} />
        </div>

        {/* Polaroid 3 (Bottom Left) */}
        <div className="absolute bottom-2 left-[10%] w-[42%] max-w-[196px] z-30 hover:z-40 focus-within:z-40">
          <PolaroidCard item={ch.polaroids[2]} onSelect={onSelectPolaroid} />
        </div>

        {/* Bottom-Right Handwritten Note + Upward Curved Arrow */}
        <div className="absolute bottom-5 right-2 max-w-[165px]">
          <svg width="34" height="28" viewBox="0 0 34 28" fill="none" className="mb-1">
            <path
              d="M28 24 C12 20, 6 11, 6 2 M0 9 L6 2 L13 9"
              stroke="#1C1B19"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="font-[var(--font-script)] font-bold text-[15px] leading-tight text-[#2A2926] whitespace-pre-line">
            {ch.marginNotes.bottom}
          </p>
        </div>
      </div>
    </div>
  );
};

/** Leaf 2 Back & Leaf 3 Front — Spread 02 Memory Map */
export const Spread2LeftFace: React.FC<SpreadCallbacks> = ({
  mapViewMode,
  onChangeMapView,
  onSelectPin,
}) => (
  <div className="relative w-full h-full rounded-l-[8px] overflow-hidden">
    <MemoryMapHalf
      side="left"
      viewMode={mapViewMode}
      onChangeView={onChangeMapView}
      onSelectPin={onSelectPin}
    />
    <div className="gutter-shadow-left pointer-events-none absolute inset-y-0 right-0 w-14" />
  </div>
);

export const Spread2RightFace: React.FC<SpreadCallbacks> = ({
  mapViewMode,
  onChangeMapView,
  onSelectPin,
}) => (
  <div className="relative w-full h-full rounded-r-[8px] overflow-hidden">
    <MemoryMapHalf
      side="right"
      viewMode={mapViewMode}
      onChangeView={onChangeMapView}
      onSelectPin={onSelectPin}
    />
    <div className="gutter-shadow-right pointer-events-none absolute inset-y-0 left-0 w-14" />
  </div>
);

/** Leaf 3 Back — Spread 03 Left: Mixed-Media Studio Diary (Grid Margins + Ruled Column + Coffee + Matcha Sticky) */
export const Spread3LeftFace: React.FC<{ onSelectPolaroid: (p: PolaroidItem) => void }> = ({
  onSelectPolaroid,
}) => {
  const ch = SCRAPBOOK_DATA.chapter3;
  return (
    <div className="relative w-full h-full stock-grid paper-grain rounded-l-[8px] overflow-hidden">
      {/* Centered Ruled Editorial Diary Column (Ref 5 signature!) */}
      <div className="absolute inset-y-0 left-[14%] right-[10%] stock-ruled border-x border-[#8E8B83]/45 px-5 py-5 flex flex-col justify-between">
        {/* Running Header */}
        <div>
          <div className="flex items-center justify-between font-sans text-[9.5px] font-semibold tracking-[0.12em] text-[#1C1B19] pb-3 border-b border-[#E4E0D6]">
            <span>{ch.runningHeader[0]}</span>
            <span>{ch.runningHeader[1]}</span>
            <span>{ch.runningHeader[2]}</span>
          </div>
          <p className="font-[var(--font-script)] font-bold text-[18px] leading-[26px] text-[#2A2926] mt-4">
            {ch.introHandwriting}
          </p>
        </div>

        {/* Lower overlapping candid prints held by frosted tape */}
        <div className="relative h-[225px] mt-auto">
          <button
            type="button"
            onClick={() => onSelectPolaroid(ch.leftPhotos[0])}
            className="group absolute bottom-4 left-0 w-[48%] -rotate-[4deg] z-10 hover:z-30 focus-within:z-30 cursor-pointer focus:outline-none"
          >
            <div className="bg-white p-1.5 shadow-polaroid shadow-polaroid-lift transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
              <img
                src={ch.leftPhotos[0].src}
                alt={ch.leftPhotos[0].caption}
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
          </button>
          <button
            type="button"
            onClick={() => onSelectPolaroid(ch.leftPhotos[1])}
            className="group absolute bottom-1 right-1 w-[51%] rotate-[2.5deg] z-20 hover:z-30 focus-within:z-30 cursor-pointer focus:outline-none"
          >
            <div className="bg-white p-1.5 shadow-polaroid shadow-polaroid-lift transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
              <img
                src={ch.leftPhotos[1].src}
                alt={ch.leftPhotos[1].caption}
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
          </button>
          <div className="frosted-tape absolute bottom-6 left-4 w-[108px] h-[22px] rotate-[9deg] z-25 pointer-events-none" />
        </div>
      </div>

      {/* Top-Down Porcelain Coffee Cup bridging the grid & ruled column */}
      <CoffeeCupProp size={98} className="absolute left-3 top-[27%] z-20" />

      {/* Tilted Matcha Sticky Note (Ref 5!) */}
      <div
        className="absolute right-6 top-[27%] z-20 w-[178px] xl:w-[192px] bg-[#CBE07A] p-4 rounded-[2px] rotate-[4deg] shadow-[3px_8px_16px_rgba(28,25,20,0.18)]"
      >
        <p className="font-[var(--font-script)] font-bold text-[15px] text-[#222911] mb-1.5">
          {ch.stickyTitle}
        </p>
        <ul className="space-y-1 font-[var(--font-script)] font-bold text-[14.5px] leading-snug text-[#222911]">
          {ch.stickyItems.map((it) => (
            <li key={it}>- {it}</li>
          ))}
        </ul>
      </div>

      <div className="gutter-shadow-left pointer-events-none absolute inset-y-0 right-0 w-14 z-30" />
    </div>
  );
};

/** Leaf 4 Front — Spread 03 Right: Clipped Sunday Market List + Pull Quote */
export const Spread3RightFace: React.FC = () => {
  const ch = SCRAPBOOK_DATA.chapter3;
  return (
    <div className="relative w-full h-full stock-editorial paper-grain rounded-r-[8px] p-7 xl:p-10 pl-10 xl:pl-12 flex flex-col justify-between">
      <div className="gutter-shadow-right pointer-events-none absolute inset-y-0 left-0 w-14" />

      {/* Clipped Ruled Market List Scrap with Silver Paperclip (Ref 0) */}
      <div className="relative z-10 bg-[#FBF9F4] stock-ruled border border-[#E6E2D8] rounded-[2px] p-5 pl-9 shadow-[2px_6px_14px_rgba(28,25,20,0.1)]">
        <SilverPaperclip className="absolute -top-4 left-4 rotate-[2deg]" />
        <p className="font-sans text-[10px] font-medium tracking-[0.12em] text-[#1C1B19]">
          {ch.clippedHeader}
        </p>
        <p className="font-[var(--font-script)] font-bold text-[17px] text-[#2A2926] mt-3">
          {ch.clippedSubtitle}
        </p>
        <ul className="mt-1.5 space-y-1 font-[var(--font-script)] font-bold text-[17px] leading-[26px] text-[#2A2926]">
          {ch.clippedItems.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      </div>

      {/* Editorial Pull Quote & Reflection */}
      <div className="relative z-10 my-auto pt-6">
        <blockquote className="font-[var(--font-display)] italic text-[24px] xl:text-[28px] leading-[1.34] text-[#1C1B19]">
          {ch.pullQuote}
        </blockquote>
        <p className="font-[var(--font-serif)] text-[14.5px] leading-[1.7] text-[#5F5D57] mt-5">
          {ch.body}
        </p>
      </div>

      <p className="relative z-10 font-[var(--font-script)] font-bold text-[18px] text-[#8E8B83]">
        {ch.closingHandwriting}
      </p>
    </div>
  );
};

/** Leaf 4 Back — Spread 04 Left: Warm Kraft Stock + Torn Travel Cutout + Vintage Bali Map Keepsake */
export const Spread4LeftFace: React.FC = () => {
  const ch = SCRAPBOOK_DATA.chapter4;
  return (
    <div className="relative w-full h-full stock-kraft paper-grain rounded-l-[8px] p-7 xl:p-9 pr-10 xl:pr-12 flex flex-col justify-between">
      <div className="gutter-shadow-left pointer-events-none absolute inset-y-0 right-0 w-14" />

      <p className="relative z-10 font-mono text-[9.5px] tracking-[0.14em] text-[#5A4A33]">
        {ch.eyebrow}
      </p>

      {/* Hero Torn-Paper Cutout + Charcoal Marker Annotation */}
      <div className="relative z-10 flex flex-col items-center my-2">
        <div className="self-start ml-3 flex items-end gap-1 mb-0.5">
          <span className="font-[var(--font-script)] font-bold text-[20px] text-[#1C1B19]">
            {ch.cutoutNote}
          </span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="-mb-2">
            <path
              d="M3 2 C8 10, 12 15, 16 21 M8 17 L16 22 L20 13"
              stroke="#1C1B19"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="torn-paper-shadow w-[92%]">
          <div className="torn-paper-card -rotate-[1.5deg]">
            <img
              src={ch.cutoutPhoto}
              alt="Potret perjalanan"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </div>

      {/* Vintage Archival Pulau Bali Map Keepsake (Replaced Boarding Pass per review!) */}
      <div className="relative z-10 pt-2">
        <BaliSpreadMapCard />
      </div>
    </div>
  );
};

/** Static Base Right (Under Leaf 4) — Spread 04 Right: Meta-UI Digital Archive (Ref 4) */
export const Spread4RightFace: React.FC<{
  onSelectFile: (file: ArchiveFile) => void;
  onSelectFolder: (folder: ArchiveFolder) => void;
}> = ({ onSelectFile, onSelectFolder }) => {
  const ch = SCRAPBOOK_DATA.chapter4;

  const FolderIcon: React.FC<{ folder: ArchiveFolder; className?: string }> = ({
    folder,
    className = '',
  }) => (
    <button
      type="button"
      onClick={() => onSelectFolder(folder)}
      className={`group flex flex-col items-center cursor-pointer focus:outline-none ${className}`}
      aria-label={`Buka folder ${folder.label}`}
    >
      <div className="relative w-[64px] h-[48px] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
        <div className="w-[26px] h-[11px] rounded-t-[4px] bg-[#6AB6F4]" />
        <div className="w-full h-[40px] -mt-[3px] rounded-[5px] bg-[#7FC4FA] shadow-[0_3px_8px_rgba(28,25,20,0.14)]" />
      </div>
      <span className="mt-1.5 font-sans font-light text-[10px] tracking-[0.06em] text-[#8E8B83] group-hover:text-[#1C1B19]">
        {folder.label}
      </span>
    </button>
  );

  const FileThumb: React.FC<{ file: ArchiveFile; className?: string; aspect?: string }> = ({
    file,
    className = '',
    aspect = 'aspect-square',
  }) => (
    <button
      type="button"
      onClick={() => onSelectFile(file)}
      className={`group flex flex-col items-center cursor-pointer focus:outline-none ${className}`}
      aria-label={`Lihat berkas ${file.filename}`}
    >
      <div className={`w-full ${aspect} overflow-hidden shadow-sm transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-md`}>
        <img
          src={file.src}
          alt={file.filename}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
      <span className="mt-1.5 font-sans font-light text-[11px] text-[#8E8B83] group-hover:text-[#1C1B19]">
        {file.filename}
      </span>
    </button>
  );

  return (
    <div className="relative w-full h-full stock-editorial paper-grain rounded-r-[8px] p-6 xl:p-8 pl-10 xl:pl-12 select-none">
      <div className="gutter-shadow-right pointer-events-none absolute inset-y-0 left-0 w-14" />

      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {/* Top Row: .jpg + Folder + .jpg */}
        <div className="flex items-start justify-between gap-3">
          <FileThumb file={ch.files[0]} className="w-[30%] max-w-[138px]" aspect="aspect-[5/4]" />
          <FolderIcon folder={ch.folders[0]} className="mt-6" />
          <FileThumb file={ch.files[1]} className="w-[26%] max-w-[122px]" aspect="aspect-[4/5]" />
        </div>

        {/* Centerpiece Meta-UI Display Headline + Interactive Vector Bounding Box + Cursor */}
        <div className="relative my-auto py-2 pl-6">
          <p className="font-sans text-[40px] xl:text-[48px] font-normal leading-none text-[#1C1B19] tracking-tight">
            {ch.metaTitleTop}
          </p>
          <div className="relative inline-block mt-1 ml-6 px-3 py-1 border-[1.5px] border-[#1F1E1C] group">
            <span className="font-sans text-[38px] xl:text-[44px] font-normal leading-none text-[#1C1B19] tracking-tight">
              {ch.metaTitleBox}
            </span>
            {/* 8 Vector Resize Handles */}
            {[
              '-top-1 -left-1',
              '-top-1 left-1/2 -translate-x-1/2',
              '-top-1 -right-1',
              'top-1/2 -translate-y-1/2 -left-1',
              'top-1/2 -translate-y-1/2 -right-1',
              '-bottom-1 -left-1',
              '-bottom-1 left-1/2 -translate-x-1/2',
              '-bottom-1 -right-1',
            ].map((pos, idx) => (
              <span
                key={idx}
                className={`absolute ${pos} w-[7px] h-[7px] bg-white border border-[#1F1E1C]`}
              />
            ))}
            {/* Black Pointer Cursor at Bottom-Right */}
            <svg
              width="18"
              height="24"
              viewBox="0 0 18 24"
              fill="none"
              className="absolute -bottom-5 -right-4 pointer-events-none"
            >
              <path
                d="M1 1 L1 20 L6 15 L10 23 L13 21 L9 13 L16 13 Z"
                fill="#1C1B19"
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
            </svg>
          </div>
        </div>

        {/* Bottom Row: Folder + 2 .jpg thumbnails */}
        <div className="flex items-end justify-between gap-3">
          <FolderIcon folder={ch.folders[1]} className="mb-14" />
          <FileThumb file={ch.files[2]} className="w-[28%] max-w-[126px]" aspect="aspect-square" />
          <FileThumb file={ch.files[3]} className="w-[30%] max-w-[138px] mb-4" aspect="aspect-[5/4]" />
        </div>
      </div>
    </div>
  );
};
