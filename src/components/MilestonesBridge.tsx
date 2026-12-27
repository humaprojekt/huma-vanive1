import React, { useMemo } from 'react';
import { KEEPSAKE_DATA, getDaysTogether } from '../data/keepsake';

/**
 * ACT 1 BRIDGE — "How Far We've Been"
 * Warm transitional ribbon connecting the vintage wooden Keepsake Box into
 * the editorial linen desk & 3D Scrapbook Binder.
 */
export const MilestonesBridge: React.FC = () => {
  const daysTogether = useMemo(() => getDaysTogether(), []);
  const m = KEEPSAKE_DATA.milestones;

  return (
    <section
      id="section-milestones"
      className="relative w-full py-28 px-8 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #1E1610 0%, #31251B 14%, #8E8375 48%, #D6D2C9 82%, #DDDAD2 100%)',
      }}
      aria-label="Sejauh Ini Bersama"
    >
      <div className="relative z-10 max-w-[1060px] mx-auto">
        {/* Archival Handmade Cotton Card Floating over the Wood-to-Linen Transition */}
        <div
          className="milestone-card relative rounded-[4px] paper-cotton border border-[#DDD5C5] px-10 py-11 shadow-papercraft"
        >
          {/* Decorative masking tape corners */}
          <div className="washi-tape absolute -top-3 left-14 w-[82px] h-[20px] -rotate-[4deg] pointer-events-none" />
          <div className="washi-tape absolute -top-3 right-14 w-[82px] h-[20px] rotate-[5deg] pointer-events-none" />

          <div className="text-center max-w-[700px] mx-auto">
            <p className="font-mono text-[10.5px] tracking-[0.22em] text-[#B84A39] uppercase">
              {m.eyebrow}
            </p>
            <h2 className="font-[var(--font-display)] text-[32px] xl:text-[36px] leading-[1.24] text-[#1C1B19] mt-3">
              {m.headline}
            </h2>
          </div>

          {/* 4 Editorial Counter Metrics */}
          <div className="mt-9 grid grid-cols-4 gap-5 border-y border-[#E4DEC8] py-7">
            {m.stats.map((stat) => {
              const displayValue =
                stat.key === 'days'
                  ? daysTogether.toLocaleString('id-ID')
                  : (stat.value ?? stat.fallbackValue);
              return (
                <div key={stat.key} className="text-center">
                  <p className="font-[var(--font-display)] text-[38px] xl:text-[44px] leading-none text-[#1C1B19] tracking-tight">
                    {displayValue}
                  </p>
                  <p className="font-mono text-[9.5px] tracking-[0.16em] text-[#8E8B83] mt-2.5">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Horizontal Journey Timeline Ribbon ("Past -> Today -> Unlimited") */}
          <div className="relative mt-9 pt-2">
            {/* Dashed connecting route line */}
            <div className="pointer-events-none absolute top-[21px] left-[8%] right-[8%] h-[1.5px] border-t-2 border-dashed border-[#CBBBA0]" />

            <div className="grid grid-cols-5 gap-4 relative z-10">
              {m.timeline.map((node, idx) => (
                <div key={idx} className="milestone-node flex flex-col items-center text-center">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border-2 shadow-sm ${
                      node.accent
                        ? 'bg-[#B84A39] border-[#F9F7F1] ring-4 ring-[#B84A39]/15'
                        : 'bg-[#F9F7F1] border-[#8E7B5E]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        node.accent ? 'bg-[#F9F7F1]' : 'bg-[#8E7B5E]'
                      }`}
                    />
                  </div>
                  <span
                    className={`font-mono text-[10px] tracking-[0.14em] mt-3 ${
                      node.accent ? 'text-[#B84A39] font-semibold' : 'text-[#8E8B83]'
                    }`}
                  >
                    {node.year}
                  </span>
                  <p className="font-[var(--font-display)] text-[17px] text-[#1C1B19] mt-1">
                    {node.label}
                  </p>
                  <p className="font-[var(--font-serif)] italic text-[13px] text-[#6A6760] mt-0.5 leading-snug max-w-[165px]">
                    {node.sublabel}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
