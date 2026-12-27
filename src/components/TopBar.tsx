import React from 'react';
import { Feather, Volume2, VolumeX } from 'lucide-react';
import { SCRAPBOOK_DATA } from '../data/scrapbook';

interface TopBarProps {
  sectionLabel: string;
  soundEnabled: boolean;
  boxOpened: boolean;
  onToggleSound: () => void;
  onJumpTop: () => void;
  onJumpLetter: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  sectionLabel,
  soundEnabled,
  boxOpened,
  onToggleSound,
  onJumpTop,
  onJumpLetter,
}) => (
  <header className="fixed top-0 inset-x-0 z-50 pointer-events-none px-8 pt-5 flex items-center justify-between gap-2">
    <button
      type="button"
      onClick={onJumpTop}
      className="pointer-events-auto px-4 py-1.5 rounded-full bg-[#F9F9F5]/88 backdrop-blur-md border border-[#1C1B19]/12 text-[11px] font-medium tracking-[0.14em] text-[#2A2926] shadow-sm hover:bg-[#F9F9F5] transition-colors cursor-pointer"
    >
      {SCRAPBOOK_DATA.meta.brandPill}
    </button>

    <div className="pointer-events-auto flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#F9F9F5]/88 backdrop-blur-md border border-[#1C1B19]/12 text-[11px] font-medium tracking-[0.11em] text-[#2A2926] shadow-sm">
      <span className="text-[#5F5D57]">{sectionLabel}</span>

      {boxOpened && (
        <>
          <span className="text-[#D0CCC2]">|</span>
          <button
            type="button"
            onClick={onJumpLetter}
            className="flex items-center gap-1.5 text-[#5F5D57] hover:text-[#B84A39] transition-colors cursor-pointer"
            title="Langsung ke Surat Perasaan"
          >
            <Feather className="w-3.5 h-3.5" />
            <span>SURAT</span>
          </button>
        </>
      )}

      <span className="text-[#D0CCC2]">|</span>
      <button
        type="button"
        onClick={onToggleSound}
        className="flex items-center gap-1.5 text-[#1C1B19] hover:text-[#B84A39] transition-colors cursor-pointer"
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? 'Matikan suara kertas dan lagu' : 'Aktifkan suara kertas dan lagu'}
      >
        {soundEnabled ? (
          <Volume2 className="w-3.5 h-3.5 text-[#B84A39]" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#8E8B83]" />
        )}
        <span>SUARA: {soundEnabled ? 'AKTIF' : 'MATI'}</span>
      </button>
    </div>
  </header>
);
