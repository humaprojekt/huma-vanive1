import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SCRAPBOOK_DATA } from '../data/scrapbook';

interface PostcardFooterProps {
  onRewind: () => void;
}

export const PostcardFooter: React.FC<PostcardFooterProps> = ({ onRewind }) => {
  const [showStampTip, setShowStampTip] = useState(false);
  const pc = SCRAPBOOK_DATA.postcard;

  return (
    <footer
      id="section-footer"
      className="relative min-h-screen w-full py-24 px-4 sm:px-8 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Subtle porcelain coffee cup resting top-right on desk */}
      <div className="hidden lg:block absolute top-16 right-14 opacity-95 pointer-events-none">
        <svg width="112" height="112" viewBox="0 0 140 140" fill="none">
          <circle cx="68" cy="68" r="54" fill="#F8F7F4" stroke="#E5E2DA" strokeWidth="1.2" />
          <circle cx="68" cy="68" r="34" fill="#EFEDE7" stroke="#E2DFD7" strokeWidth="1" />
          <rect x="96" y="61" width="22" height="13" rx="6.5" fill="#F7F6F2" stroke="#DEDAD0" strokeWidth="1.2" />
          <circle cx="68" cy="68" r="36" fill="#FCFBF8" stroke="#E4E1D9" strokeWidth="1.4" />
          <circle cx="68" cy="68" r="28" fill="#C49566" />
          <circle cx="66" cy="66" r="11" fill="#F6EBDC" opacity="0.65" />
        </svg>
      </div>

      {/* Centered Vintage Postcard */}
      <div
        className="postcard-card relative w-full max-w-[820px] rounded-[6px] bg-[#F8F5EE] border border-[#E2DDD1] p-4 sm:p-5 md:-rotate-[1.2deg] transition-transform duration-500 hover:rotate-0"
        style={{
          boxShadow: '6px 18px 38px rgba(28,25,20,0.18), 1px 3px 6px rgba(28,25,20,0.08)',
        }}
      >
        {/* Hairline Vintage Airmail Inner Frame */}
        <div className="border border-[#DDD7C9] px-5 py-6 sm:px-9 sm:py-8">
          <p className="font-mono text-[10px] tracking-[0.32em] text-[#8E8B83] text-center mb-6">
            {pc.header}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {/* LEFT HALF: Personal Sign-off Letter + Animated Signature */}
            <div className="flex flex-col justify-between md:border-r md:border-[#D8D2C5] md:pr-9">
              <div>
                <h2 className="font-[var(--font-display)] italic text-[28px] text-[#1C1B19]">
                  {pc.greeting}
                </h2>
                <div className="mt-4 space-y-4 font-[var(--font-serif)] text-[15.5px] leading-[1.7] text-[#5F5D57]">
                  {pc.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <p className="font-[var(--font-serif)] italic text-[15px] text-[#5F5D57]">
                  {pc.signOff}
                </p>
                {/* Animated SVG Calligraphic Signature */}
                <div className="mt-1">
                  <span className="font-[var(--font-signature)] text-[52px] leading-none text-[#1C1B19] block">
                    {pc.signature}
                  </span>
                </div>
                <p className="font-mono text-[9px] tracking-[0.14em] text-[#8E8B83] mt-3">
                  {pc.editionFooter}
                </p>
              </div>
            </div>

            {/* RIGHT HALF: Postmark Seal, Perforated Stamp, Address Lines & Rewind CTA */}
            <div className="flex flex-col justify-between">
              {/* Top Row: Postmark & Stamp */}
              <div className="flex items-start justify-end gap-3 relative">
                {/* Terracotta Circular Postmark + Wavy Cancellation Lines */}
                <div className="flex items-center mt-4 opacity-75 select-none pointer-events-none">
                  <svg width="42" height="32" viewBox="0 0 42 32" fill="none" className="-mr-2">
                    <path d="M0 6 Q10 2 20 6 T40 6" stroke="#B84A39" strokeWidth="1.1" />
                    <path d="M0 16 Q10 12 20 16 T40 16" stroke="#B84A39" strokeWidth="1.1" />
                    <path d="M0 26 Q10 22 20 26 T40 26" stroke="#B84A39" strokeWidth="1.1" />
                  </svg>
                  <div className="w-[74px] h-[74px] rounded-full border-[1.4px] border-[#B84A39]/70 flex items-center justify-center p-1.5">
                    <div className="w-full h-full rounded-full border border-[#B84A39]/45 flex flex-col items-center justify-center font-mono text-[9px] leading-tight text-[#B84A39]">
                      <span>{pc.postmarkTop}</span>
                      <span>{pc.postmarkBottom}</span>
                    </div>
                  </div>
                </div>

                {/* Perforated Keepsake Stamp */}
                <div
                  className="relative"
                  onMouseEnter={() => setShowStampTip(true)}
                  onMouseLeave={() => setShowStampTip(false)}
                >
                  <div className="w-[106px] bg-white p-2 border-2 border-dashed border-[#D6D0C2] shadow-sm cursor-help">
                    <img
                      src={pc.stampPhoto}
                      alt={pc.stampCaption}
                      className="w-full aspect-square object-cover"
                    />
                    <p className="font-mono text-[8.5px] text-center text-[#B84A39] mt-1.5 tracking-wider">
                      {pc.stampCaption}
                    </p>
                  </div>
                  {showStampTip && (
                    <div className="absolute -top-9 right-0 whitespace-nowrap px-2.5 py-1 rounded bg-[#1C1B19] text-[#F8F6F1] font-mono text-[9.5px] shadow-md">
                      {pc.stampTooltip}
                    </div>
                  )}
                </div>
              </div>

              {/* Address Lines */}
              <div className="my-7 space-y-4">
                {pc.addressFields.map((field) => (
                  <div
                    key={field.label}
                    className="flex items-baseline gap-3 pb-1.5 border-b border-[#DDD7C9]"
                  >
                    <span className="font-mono text-[10px] text-[#8E8B83] w-[62px] shrink-0">
                      {field.label}
                    </span>
                    <span className="font-[var(--font-script)] font-bold text-[19px] text-[#2A2926] leading-none">
                      {field.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Interactive "Kembali ke Halaman Awal" Rewind CTA */}
              <button
                type="button"
                onClick={onRewind}
                className="w-full py-3.5 px-6 rounded-full bg-[#1C1B19] text-[#F8F6F1] font-sans text-[11px] font-medium tracking-[0.16em] inline-flex items-center justify-center gap-2.5 shadow-md hover:bg-[#B84A39] active:scale-[0.99] transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{pc.rewindLabel}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-10 font-[var(--font-serif)] italic text-[14px] text-[#6E6C66] text-center">
        {pc.colophonCredit}
      </p>
    </footer>
  );
};
