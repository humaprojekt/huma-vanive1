import React from 'react';

interface BinderChromeProps {
  activeChapter: number; // 0 = Prologue, 1..4 = Chapters 01..04
  onSelectChapter: (chapterIndex: number) => void;
  showSpineRings?: boolean;
}

const TABS = [
  { id: 1, label: '01', title: 'Awal Cerita', bg: '#E8DFCE' },
  { id: 2, label: '02', title: 'Peta Kenangan', bg: '#D4E4F7' },
  { id: 3, label: '03', title: 'Kebiasaan Kecil', bg: '#DCE8B4' },
  { id: 4, label: '04', title: 'Arsip & Bali', bg: '#D8C6AB' },
];

/** Center 3-ring brushed chrome spine hardware, matte edge clips & clickable chapter index tabs */
export const BinderChromeOverlay: React.FC<BinderChromeProps> = ({
  activeChapter,
  onSelectChapter,
  showSpineRings = true,
}) => (
  <>
    {/* Right-Edge Physical Index Tabs */}
    <div
      className="hidden lg:flex flex-col gap-3 absolute -right-[26px] top-[12%] z-20"
      aria-label="Navigasi bab buku"
    >
      {TABS.map((tab) => {
        const isActive = activeChapter === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            title={`Buka Bab ${tab.label}: ${tab.title}`}
            onClick={() => onSelectChapter(tab.id)}
            style={{ backgroundColor: tab.bg }}
            className={`group flex items-center justify-center rounded-r-[6px] border border-l-0 border-[#1C1914]/15 font-mono text-[11px] font-medium text-[#1C1B19] shadow-sm transition-all duration-300 cursor-pointer ${
              isActive
                ? 'w-[34px] h-[54px] translate-x-[5px] shadow-md font-semibold'
                : 'w-[26px] h-[50px] hover:w-[32px] hover:translate-x-[3px] opacity-90'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>

    {/* Matte Black Edge Binder Clips (Ref 0 signature) */}
    {showSpineRings && (
      <div className="pointer-events-none hidden lg:block">
        {[
          'left-[5px] top-[9%]',
          'left-[5px] bottom-[9%]',
          'right-[5px] top-[9%]',
          'right-[5px] bottom-[9%]',
        ].map((pos, idx) => (
          <div
            key={idx}
            className={`absolute ${pos} z-40 w-[26px] h-[16px] rounded-[3px] bg-[#1D1D1C] border border-[#3B3A38] shadow-[1px_3px_5px_rgba(0,0,0,0.38)]`}
          />
        ))}
      </div>
    )}

    {/* Center Brushed Chrome Spine Plate + 3 Metal Rings */}
    {showSpineRings && (
      <div className="pointer-events-none absolute inset-y-[10px] left-1/2 -translate-x-1/2 z-40 flex flex-col justify-between items-center py-[18%]">
        {/* Vertical Metal Spine Plate */}
        <div
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[14px] rounded-[2px]"
          style={{
            background:
              'linear-gradient(90deg, #8F949A 0%, #ECEEF0 45%, #B4B9BF 70%, #6D7177 100%)',
          }}
        />
        {/* 3 Metallic Rings + Punched Binder Holes */}
        {[0, 1, 2].map((ring) => (
          <div key={ring} className="relative flex items-center justify-center w-[76px] h-[16px]">
            {/* Left & Right Punched Holes */}
            <div className="absolute left-0 w-[13px] h-[13px] rounded-full bg-[#3A3835] shadow-inner" />
            <div className="absolute right-0 w-[13px] h-[13px] rounded-full bg-[#3A3835] shadow-inner" />
            {/* Chrome Arch Clasp */}
            <div
              className="relative z-10 w-[68px] h-[9px] rounded-full"
              style={{
                background:
                  'linear-gradient(180deg, #7E8288 0%, #F4F6F8 36%, #A6ABB2 72%, #5A5E64 100%)',
                boxShadow: '0 4px 6px rgba(20,18,15,0.34)',
              }}
            />
          </div>
        ))}
      </div>
    )}
  </>
);
