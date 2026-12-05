import React from 'react';
import { ChevronLeft, Map as MapIcon, Navigation } from 'lucide-react';
import { MEMORY_MAP_DATA, type MemoryPin } from '../data/memoryMap';

interface MemoryMapHalfProps {
  side: 'left' | 'right';
  viewMode: 'map' | 'grid';
  onChangeView: (mode: 'map' | 'grid') => void;
  onSelectPin: (pin: MemoryPin) => void;
}

const MapPinTile: React.FC<{ pin: MemoryPin; onClick: () => void; compact?: boolean }> = ({
  pin,
  onClick,
  compact = false,
}) => (
  <button
    type="button"
    onClick={onClick}
    className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
    aria-label={`Buka lokasi ${pin.label} (${pin.count} foto)`}
  >
    {/* Hover fan-out stacked mini-photos behind the pin */}
    {!compact && (
      <>
        <div className="absolute top-1.5 left-1.5 w-[82px] h-[82px] rounded-[10px] bg-white p-[3px] shadow-md transition-transform duration-300 ease-out group-hover:-translate-x-4 group-hover:-rotate-[9deg] opacity-0 group-hover:opacity-100 pointer-events-none">
          <img src={pin.previewStack[0]} alt="" className="w-full h-full object-cover rounded-[7px]" />
        </div>
        <div className="absolute top-1.5 left-1.5 w-[82px] h-[82px] rounded-[10px] bg-white p-[3px] shadow-md transition-transform duration-300 ease-out group-hover:translate-x-4 group-hover:rotate-[8deg] opacity-0 group-hover:opacity-100 pointer-events-none">
          <img src={pin.previewStack[1]} alt="" className="w-full h-full object-cover rounded-[7px]" />
        </div>
      </>
    )}

    {/* Main white Apple-Photos-inspired rounded square pin */}
    <div
      className={`relative z-10 bg-white rounded-[12px] p-[4px] shadow-[0_6px_16px_rgba(28,25,20,0.2)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.05] ${
        compact ? 'w-[76px] h-[76px]' : 'w-[88px] h-[88px] xl:w-[96px] xl:h-[96px]'
      }`}
    >
      <img
        src={pin.src}
        alt={pin.label}
        loading="lazy"
        className="w-full h-full object-cover rounded-[8px]"
      />
      {/* Vibrant Blue Counter Badge */}
      <span className="absolute -top-2.5 -right-2.5 min-w-[28px] h-[28px] px-1.5 rounded-full bg-[#1A82FF] text-white font-sans font-semibold text-[11px] flex items-center justify-center shadow-[0_3px_8px_rgba(26,130,255,0.4)]">
        {pin.count}
      </span>
      {/* Pointer Triangle Tail */}
      <span className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 rounded-[1px] shadow-sm -z-10" />
    </div>

    <span className="mt-2 font-[var(--font-script)] font-bold text-[13px] text-[#5F5D57] bg-[#FCFBF7]/85 px-1.5 rounded">
      {pin.label}
    </span>
  </button>
);

export const MemoryMapHalf: React.FC<MemoryMapHalfProps> = ({
  side,
  viewMode,
  onChangeView,
  onSelectPin,
}) => {
  const sidePins = MEMORY_MAP_DATA.pins.filter((p) => p.side === side);

  return (
    <div className="relative w-full h-full stock-grid paper-grain p-6 xl:p-8 flex flex-col select-none">
      {/* Subtle dashed map route connecting pins across the spine */}
      {viewMode === 'map' && (
        <svg
          viewBox="0 0 500 660"
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
        >
          {side === 'left' ? (
            <path
              d="M70 430 C160 350, 230 230, 320 265 C395 295, 455 190, 500 165"
              fill="none"
              stroke="#1A82FF"
              strokeOpacity="0.24"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          ) : (
            <path
              d="M0 165 C100 120, 200 220, 285 315 C355 390, 410 470, 445 505"
              fill="none"
              stroke="#1A82FF"
              strokeOpacity="0.24"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          )}
        </svg>
      )}

      {/* Top Controls Bar */}
      {side === 'left' ? (
        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-0.5 text-[13px] font-medium text-[#1A82FF]">
            <ChevronLeft className="w-4 h-4" />
            {MEMORY_MAP_DATA.backLabel}
          </span>
          <span className="text-[10px] font-semibold tracking-[0.16em] text-[#8E8B83]">
            {MEMORY_MAP_DATA.headerTitle}
          </span>
        </div>
      ) : (
        <div className="relative z-10 flex items-start justify-between">
          {/* Segmented Pill Toggle [ Peta | Kisi ] */}
          <div className="inline-flex p-[3px] rounded-[10px] bg-[#EBE9E2] shadow-inner">
            <button
              type="button"
              onClick={() => onChangeView('map')}
              className={`px-4 py-1 rounded-[7px] text-[11px] font-semibold transition-all cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-white text-[#1C1B19] shadow-sm'
                  : 'text-[#6E6C66] hover:text-[#1C1B19]'
              }`}
            >
              Peta
            </button>
            <button
              type="button"
              onClick={() => onChangeView('grid')}
              className={`px-4 py-1 rounded-[7px] text-[11px] font-semibold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-[#1C1B19] shadow-sm'
                  : 'text-[#6E6C66] hover:text-[#1C1B19]'
              }`}
            >
              Kisi
            </button>
          </div>

          {/* Floating Map Utility Pill */}
          <div className="flex flex-col items-center bg-white rounded-[10px] shadow-[0_4px_12px_rgba(28,25,20,0.12)] border border-[#EAE7DF] overflow-hidden">
            <button
              type="button"
              onClick={() => onChangeView(viewMode === 'map' ? 'grid' : 'map')}
              title="Ubah tampilan Peta / Kisi"
              className="p-2 text-[#1A82FF] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
            >
              <MapIcon className="w-3.5 h-3.5" />
            </button>
            <div className="w-5 h-[1px] bg-[#EAE7DF]" />
            <button
              type="button"
              onClick={() => onSelectPin(MEMORY_MAP_DATA.pins[0])}
              title="Lihat lokasi pertama"
              className="p-2 text-[#1A82FF] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Map Canvas OR Tidy Chronological Grid */}
      {viewMode === 'map' ? (
        <div className="relative flex-1 mt-2">
          {sidePins.map((pin) => (
            <div
              key={pin.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 map-pin-item z-10 hover:z-30 focus-within:z-30"
              style={{ left: `${pin.xPct}%`, top: `${pin.yPct}%` }}
            >
              <MapPinTile pin={pin} onClick={() => onSelectPin(pin)} />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative z-10 flex-1 grid grid-cols-2 gap-4 content-start mt-6 px-2">
          {sidePins.map((pin) => (
            <button
              key={pin.id}
              type="button"
              onClick={() => onSelectPin(pin)}
              className="group block text-left focus:outline-none cursor-pointer"
            >
              <div className="bg-white rounded-[12px] p-2.5 shadow-sm border border-[#EAE6DC] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                <div className="relative aspect-[4/3] rounded-[8px] overflow-hidden mb-2">
                  <img
                    src={pin.src}
                    alt={pin.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-[#1A82FF] text-white text-[10px] font-semibold">
                    {pin.count}
                  </span>
                </div>
                <p className="font-[var(--font-script)] font-bold text-[15px] text-[#1C1B19] leading-tight">
                  {pin.label}
                </p>
                <p className="font-mono text-[9px] text-[#8E8B83] mt-0.5">{pin.date}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Bottom Legend Card on Left Page */}
      {side === 'left' && (
        <div className="relative z-10 mt-auto max-w-[260px] rounded-[8px] bg-[#F9F9F5]/92 border border-[#E5E2D9] px-3.5 py-2.5 shadow-sm">
          <p className="font-mono text-[9.5px] font-medium text-[#1A82FF] tracking-wide">
            {MEMORY_MAP_DATA.totalLabel}
          </p>
          <p className="text-[11px] text-[#5F5D57] mt-0.5">{MEMORY_MAP_DATA.hintLabel}</p>
        </div>
      )}
    </div>
  );
};
