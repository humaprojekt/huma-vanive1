import React from 'react';
import type { PolaroidItem } from '../data/scrapbook';

/** Minimalist overhead porcelain latte cup on saucer with 135° directional contact shadow */
export const CoffeeCupProp: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 112,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 140 140"
    fill="none"
    className={`select-none pointer-events-none ${className}`}
    style={{
      filter:
        'drop-shadow(2px 4px 5px rgba(20,18,15,0.18)) drop-shadow(10px 16px 22px rgba(20,18,15,0.16))',
    }}
    aria-hidden="true"
  >
    {/* Saucer */}
    <circle cx="68" cy="68" r="56" fill="#F8F7F4" stroke="#E5E2DA" strokeWidth="1.2" />
    <circle cx="68" cy="68" r="35" fill="#EFEDE7" stroke="#E2DFD7" strokeWidth="1" />
    {/* Cup Handle */}
    <rect x="97" y="61" width="24" height="14" rx="7" fill="#F7F6F2" stroke="#DEDAD0" strokeWidth="1.2" />
    {/* Cup Rim */}
    <circle
      cx="68"
      cy="68"
      r="37"
      fill="#FCFBF8"
      stroke="#E4E1D9"
      strokeWidth="1.4"
      style={{ filter: 'drop-shadow(3px 5px 8px rgba(28,25,20,0.16))' }}
    />
    {/* Creamy Latte Crema */}
    <defs>
      <radialGradient id="latteCrema" cx="46%" cy="44%" r="55%">
        <stop offset="0%" stopColor="#E7CCB0" />
        <stop offset="72%" stopColor="#C49566" />
        <stop offset="100%" stopColor="#8E623B" />
      </radialGradient>
    </defs>
    <circle cx="68" cy="68" r="29" fill="url(#latteCrema)" />
    <circle cx="66" cy="66" r="12" fill="#F6EBDC" opacity="0.62" />
  </svg>
);

/** Vintage Bali Island Archival Mini-Map for Hero Desk Flatlay (replaces ticket prop) */
export const BaliDeskMapProp: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`relative w-[204px] h-[126px] rounded-[4px] bg-[#F4EBD6] border border-[#D6C8AC] overflow-hidden select-none ${className}`}
    style={{
      boxShadow: '4px 10px 20px rgba(28,25,20,0.18), 1px 2px 4px rgba(28,25,20,0.08)',
    }}
  >
    {/* Subtle cartography grid */}
    <div
      className="absolute inset-0 opacity-65"
      style={{
        backgroundImage:
          'linear-gradient(to right, #E4D9C1 1px, transparent 1px), linear-gradient(to bottom, #E4D9C1 1px, transparent 1px)',
        backgroundSize: '42px 42px',
      }}
    />
    <div className="absolute inset-[7px] border border-[#C6B697]/80 pointer-events-none" />
    <span className="absolute top-[11px] left-[13px] font-mono text-[7.5px] tracking-[0.14em] text-[#8A775A]">
      PULAU BALI · INDONESIA
    </span>

    {/* Bali Island Silhouette + Dashed Coastal Route */}
    <svg viewBox="0 0 180 96" className="absolute inset-0 w-full h-full">
      <path
        d="M16 52 C26 42, 42 34, 58 29 C74 24, 92 22, 110 28 C126 33, 140 40, 152 49 C160 55, 163 62, 154 68 C142 74, 130 73, 118 80 C110 85, 105 92, 99 95 C92 97, 85 95, 83 89 C81 80, 74 74, 62 69 C46 63, 28 59, 17 55 Z"
        transform="translate(2, -4) scale(0.78)"
        fill="#A9B596"
        stroke="#7E8B6C"
        strokeWidth="1.4"
      />
      <path
        d="M66 56 C74 48, 84 44, 94 49 C100 53, 92 66, 82 74"
        fill="none"
        stroke="#B84A39"
        strokeWidth="1.5"
        strokeDasharray="3 2.5"
      />
      <circle cx="66" cy="56" r="3" fill="#B84A39" />
      <circle cx="94" cy="49" r="3" fill="#B84A39" />
      <circle cx="82" cy="74" r="3" fill="#B84A39" />

      {/* Minimalist Compass Rose */}
      <g transform="translate(148, 28)">
        <circle cx="0" cy="0" r="13" fill="none" stroke="#9E8D70" strokeWidth="0.9" />
        <path d="M0 -10 L2.6 0 L0 10 L-2.6 0 Z" fill="#B84A39" />
        <path d="M-10 0 L0 -2 L10 0 L0 2 Z" fill="#9E8D70" />
        <text x="0" y="-15" textAnchor="middle" fontSize="6.5" fill="#7C6B50" fontFamily="monospace">
          U
        </text>
      </g>
    </svg>

    <span className="absolute bottom-[10px] left-[13px] font-mono text-[7.5px] tracking-[0.06em] text-[#8A775A]">
      8.4095° LS · 115.1889° BT
    </span>
  </div>
);

/** Spread 04 Left: Detailed Vintage Archival Bali Island Map Keepsake */
export const BaliSpreadMapCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative ${className}`}>
    {/* Translucent Washi Tape holding top edge */}
    <div className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-[78px] h-[20px] -rotate-[7deg] z-10" />
    <div
      className="relative w-full rounded-[6px] bg-[#F4EBD6] border border-[#D5C6AA] overflow-hidden rotate-[1.6deg] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1"
      style={{
        boxShadow: '3px 8px 18px rgba(36,27,14,0.22)',
      }}
    >
      {/* Cartography Grid */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E6DBC4 1px, transparent 1px), linear-gradient(to bottom, #E6DBC4 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute inset-[8px] border border-[#C6B697]/80 pointer-events-none" />

      <div className="relative grid grid-cols-[1.65fr_1fr] items-center px-3 py-2.5 min-h-[148px]">
        {/* Left: Bali Silhouette & Route */}
        <svg viewBox="0 0 245 140" className="w-full h-[132px]">
          <path
            d="M12 50 C22 39, 42 30, 62 22 C84 14, 110 8, 138 16 C162 23, 184 32, 208 44 C224 52, 232 64, 220 74 C204 82, 184 80, 168 90 C156 98, 148 110, 142 122 C134 128, 122 128, 118 118 C116 106, 108 96, 92 88 C70 78, 40 72, 18 62 C8 57, 6 53, 12 50 Z"
            fill="#A8B594"
            stroke="#7A8968"
            strokeWidth="1.6"
          />
          {/* Subtle Mt. Agung / Kintamani peaks */}
          <path
            d="M128 60 L140 46 L152 60 M146 58 L156 49 L166 59"
            fill="none"
            stroke="#687656"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Dashed roadtrip route */}
          <path
            d="M108 102 C116 88, 128 80, 140 75 C154 70, 166 64, 178 62 M140 75 C138 94, 132 108, 126 121"
            fill="none"
            stroke="#B84A39"
            strokeWidth="1.7"
            strokeDasharray="4 3"
          />
          {/* Pins + Handwritten Bali stops */}
          {[
            { cx: 108, cy: 102, label: 'Hayam Wuruk', lx: 46, ly: 108 },
            { cx: 140, cy: 75, label: 'Marine Park', lx: 147, ly: 76 },
            { cx: 178, cy: 62, label: 'Sungai', lx: 184, ly: 58 },
            { cx: 126, cy: 121, label: 'Primakara', lx: 135, ly: 124 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.cx} cy={pt.cy} r="3.6" fill="#B84A39" stroke="#F4EBD6" strokeWidth="1.3" />
              <text
                x={pt.lx}
                y={pt.ly}
                fontSize="11"
                fill="#4F422D"
                style={{ fontFamily: 'var(--font-script)', fontWeight: 700 }}
              >
                {pt.label}
              </text>
            </g>
          ))}
        </svg>

        {/* Right: Vintage Compass Rose + Coordinates */}
        <div className="border-l border-[#D5C6AA] pl-3 pr-1 py-1 flex flex-col items-center text-center">
          <svg viewBox="0 0 54 54" className="w-10 h-10 mb-1">
            <text x="27" y="9" textAnchor="middle" fontSize="8" fill="#6B5A42" fontFamily="monospace">
              U
            </text>
            <circle cx="27" cy="30" r="18" fill="none" stroke="#A08E70" strokeWidth="1" />
            <path d="M27 15 L30.5 30 L27 45 L23.5 30 Z" fill="#B84A39" />
            <path d="M12 30 L27 27.5 L42 30 L27 32.5 Z" fill="#A08E70" />
          </svg>
          <p className="font-display text-[12px] text-[#1C1B19] tracking-wide leading-tight">
            PETA PULAU BALI
          </p>
          <p className="font-mono text-[8.5px] text-[#8A775A] leading-snug mt-1">
            8.4095° LS
            <br />
            115.1889° BT
          </p>
        </div>
      </div>
    </div>
  </div>
);

/** Dried pressed botanical sprig for Hero desk */
export const DriedFlowerProp: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="112"
    height="168"
    viewBox="0 0 112 168"
    fill="none"
    className={`select-none pointer-events-none ${className}`}
    style={{ filter: 'drop-shadow(3px 6px 8px rgba(28,25,20,0.16))' }}
    aria-hidden="true"
  >
    <path
      d="M42 158 C46 112, 58 68, 72 16 M52 110 C28 96, 18 80, 12 68 M57 84 C78 72, 92 56, 102 42 M63 56 C46 46, 38 32, 34 18"
      stroke="#7C6E58"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <ellipse cx="12" cy="64" rx="5.5" ry="7.5" transform="rotate(-24 12 64)" fill="#EDE0CC" />
    <ellipse cx="102" cy="39" rx="5.5" ry="7.5" transform="rotate(28 102 39)" fill="#EDE0CC" />
    <ellipse cx="34" cy="15" rx="5" ry="7" transform="rotate(-14 34 15)" fill="#F0E4D2" />
    <ellipse cx="73" cy="14" rx="5.5" ry="7.5" transform="rotate(14 73 14)" fill="#E8D8C2" />
  </svg>
);

/** Minimalist brushed brass pen prop */
export const BrassPenProp: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`w-[200px] h-[12px] rounded-full bg-gradient-to-b from-[#DFC592] via-[#C5A875] to-[#9E8252] relative select-none pointer-events-none ${className}`}
    style={{ boxShadow: '4px 9px 14px rgba(28,25,20,0.22)' }}
    aria-hidden="true"
  >
    <div className="absolute left-4 top-[3px] w-12 h-[3.5px] rounded-full bg-[#EFE0BE]/85" />
    <div className="absolute right-0 top-[2px] w-3 h-2 rounded-r-full bg-[#3A352E]" />
  </div>
);

/** Realistic metallic paperclip SVG */
export const SilverPaperclip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="28"
    height="52"
    viewBox="0 0 28 52"
    fill="none"
    className={`select-none pointer-events-none ${className}`}
    style={{ filter: 'drop-shadow(1px 2px 3px rgba(28,25,20,0.28))' }}
    aria-hidden="true"
  >
    <path
      d="M10 6 L10 40 C10 47, 22 47, 22 40 L22 10 C22 3, 6 3, 6 10 L6 34 C6 39, 16 39, 16 34 L16 14"
      stroke="#8A8E94"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

/** Interactive Polaroid Card with stationary hitbox + smooth inner visual lift */
export const PolaroidCard: React.FC<{
  item: PolaroidItem;
  onSelect?: (item: PolaroidItem) => void;
  showTape?: boolean;
  className?: string;
  compact?: boolean;
  hideCaption?: boolean;
}> = ({ item, onSelect, showTape = true, className = '', compact = false, hideCaption = false }) => (
  <button
    type="button"
    onClick={() => onSelect?.(item)}
    style={{ transform: `rotate(${item.rotation}deg)` }}
    className={`group relative block w-full text-left focus:outline-none cursor-pointer hover:z-40 focus-visible:z-40 ${className}`}
    aria-label={`Buka foto ${item.caption}`}
  >
    <div
      className={`relative bg-[#FDFCFA] rounded-[3px] shadow-polaroid shadow-polaroid-lift transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03] group-focus-visible:ring-2 group-focus-visible:ring-[#B84A39] ${
        hideCaption
          ? compact
            ? 'p-1.5 pb-4'
            : 'p-2 pb-5'
          : compact
            ? 'p-1.5 pb-6'
            : 'p-2 pb-8'
      }`}
    >
      {showTape && (
        <div
          className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-[58px] h-[16px] pointer-events-none"
          style={{ transform: `translateX(-50%) rotate(${item.tapeRotation ?? 12}deg)` }}
        />
      )}
      <div className="w-full aspect-square overflow-hidden bg-[#E7E3D9] rounded-[1.5px]">
        <img
          src={item.src}
          alt={item.caption}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      {!hideCaption && (
        <p
          className={`font-script text-[#2A2926] leading-tight truncate mt-1.5 px-0.5 ${
            compact ? 'text-[13px]' : 'text-[15px]'
          }`}
        >
          {item.caption}
        </p>
      )}
    </div>
  </button>
);
