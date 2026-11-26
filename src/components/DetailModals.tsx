import React, { useState } from 'react';
import { X, RotateCw, MapPin, Calendar, FolderOpen } from 'lucide-react';
import type { ArchiveFolder, PolaroidItem } from '../data/scrapbook';
import type { MemoryPin } from '../data/memoryMap';

interface DetailModalsProps {
  polaroid: PolaroidItem | null;
  pin: MemoryPin | null;
  folder: ArchiveFolder | null;
  onClose: () => void;
}

export const DetailModals: React.FC<DetailModalsProps> = ({
  polaroid,
  pin,
  folder,
  onClose,
}) => {
  const [flipped, setFlipped] = useState(false);

  if (!polaroid && !pin && !folder) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#1C1B19]/55 backdrop-blur-sm animate-fadeIn"
      onClick={() => {
        setFlipped(false);
        onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      {/* 1. Polaroid Lightbox with Flip-to-Back Note */}
      {polaroid && (
        <div
          className="relative w-full max-w-[400px]"
          style={{ perspective: '1200px' }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => {
              setFlipped(false);
              onClose();
            }}
            className="absolute -top-11 right-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F9F9F5] text-[#1C1B19] text-xs font-medium shadow-md hover:bg-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" /> Tutup
          </button>

          <div
            className="relative w-full transition-transform duration-700"
            style={{
              transformStyle: 'preserve-3d',
              transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* Front of Polaroid */}
            <div
              className="bg-[#FDFCFA] rounded-[6px] p-4 pb-6 shadow-2xl border border-[#EAE6DC]"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div className="aspect-square w-full overflow-hidden rounded-[2px] bg-[#E8E4DA]">
                <img src={polaroid.src} alt={polaroid.caption} className="w-full h-full object-cover" />
              </div>
              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-[var(--font-script)] text-[24px] text-[#1C1B19] leading-none">
                    {polaroid.caption}
                  </p>
                  <p className="font-mono text-[10px] text-[#8E8B83] mt-1.5">
                    {polaroid.date} · {polaroid.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1C1B19] text-[#F9F9F5] text-[11px] font-medium hover:bg-[#B84A39] transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3 h-3" /> Balik Foto
                </button>
              </div>
            </div>

            {/* Back of Polaroid (Handwritten Memory Note) */}
            <div
              className="absolute inset-0 bg-[#F8F6F1] stock-ruled rounded-[6px] p-7 shadow-2xl border border-[#E2DDD1] flex flex-col justify-between"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#B84A39] uppercase">
                  CATATAN DI BALIK FOTO
                </p>
                <p className="font-[var(--font-display)] text-[22px] text-[#1C1B19] mt-2">
                  {polaroid.location}
                </p>
                <p className="font-mono text-[11px] text-[#8E8B83] mt-0.5">{polaroid.date}</p>
                <div className="w-12 h-[1px] bg-[#D6D1C5] my-5" />
                <p className="font-[var(--font-script)] text-[24px] leading-relaxed text-[#2A2926]">
                  “{polaroid.backNote}”
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                className="self-end inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C1B19] text-[#F9F9F5] text-[11px] font-medium hover:bg-[#B84A39] transition-colors cursor-pointer"
              >
                <RotateCw className="w-3 h-3" /> Lihat Depan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Memory Map Location Drawer */}
      {pin && (
        <div
          className="relative w-full max-w-[520px] bg-[#FCFBF7] stock-grid rounded-[16px] border border-[#E2DDD1] shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1A82FF]/10 text-[#1A82FF] font-mono text-[10px] font-semibold">
                  <MapPin className="w-3 h-3" /> {pin.count} FOTO TERSEMAT
                </span>
                <h3 className="font-[var(--font-display)] text-[28px] text-[#1C1B19] mt-2 leading-tight">
                  {pin.label}
                </h3>
                <p className="font-mono text-[10px] text-[#8E8B83] mt-1 flex items-center gap-2">
                  <Calendar className="w-3 h-3" /> {pin.date} · {pin.coords}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-white border border-[#E5E2D9] text-[#5F5D57] hover:text-[#1C1B19] cursor-pointer"
                aria-label="Tutup detail lokasi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mt-5">
              {[pin.src, ...pin.previewStack].map((imgSrc, idx) => (
                <div
                  key={idx}
                  className="bg-white p-1.5 rounded-[6px] shadow-sm border border-[#EAE6DC]"
                >
                  <img
                    src={imgSrc}
                    alt={`${pin.label} ${idx + 1}`}
                    className="w-full aspect-square object-cover rounded-[4px]"
                  />
                </div>
              ))}
            </div>

            <p className="font-[var(--font-serif)] text-[15px] leading-relaxed text-[#5F5D57] mt-5 bg-[#F9F9F5]/90 p-4 rounded-[10px] border border-[#EAE6DC]">
              {pin.story}
            </p>
          </div>
        </div>
      )}

      {/* 3. Meta-UI Archive Folder Preview Modal */}
      {folder && (
        <div
          className="relative w-full max-w-[540px] bg-[#F9F9F5] rounded-[14px] border border-[#DDD8CC] shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist macOS-inspired archive window bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#EFECE4] border-b border-[#E0DBD0]">
            <div className="flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-[#55A8F0]" />
              <span className="font-mono text-[11px] font-medium text-[#1C1B19]">
                /{folder.label} · {folder.count} berkas
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-full hover:bg-black/5 text-[#5F5D57] cursor-pointer"
              aria-label="Tutup folder"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6">
            <p className="font-[var(--font-serif)] text-[15px] text-[#5F5D57] leading-relaxed">
              {folder.summary}
            </p>
            <div className="grid grid-cols-3 gap-3 mt-5">
              {folder.photos.map((ph, i) => (
                <div key={i} className="bg-white p-2 pb-3 rounded-[4px] shadow-sm border border-[#E8E4DA]">
                  <img
                    src={ph.src}
                    alt={ph.caption}
                    className="w-full aspect-square object-cover rounded-[2px]"
                  />
                  <p className="font-[var(--font-script)] text-[14px] text-[#2A2926] mt-1.5 leading-tight">
                    {ph.caption}
                  </p>
                  <p className="font-mono text-[9px] text-[#8E8B83] mt-0.5">{ph.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
