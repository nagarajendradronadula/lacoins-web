import React from 'react';

interface BrandMarkProps {
  inverted?: boolean;
  showCaption?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  inverted = false,
  showCaption = true,
}) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl p-1.5 ${
          inverted
            ? 'bg-paper shadow-xs'
            : 'border border-border-warm bg-paper shadow-2xs'
        }`}
      >
        <img
          src="/images/lacoins-mark.png"
          alt="Lacoins Logo"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Equal-width stacked lockup: larger company name + smaller justified caption */}
      <div className="inline-flex w-fit flex-col">
        <span
          className={`font-sans text-[26px] leading-none font-extrabold tracking-[0.22em] uppercase ${
            inverted ? 'text-ivory' : 'text-forest'
          }`}
        >
          Lacoins
        </span>
        {showCaption && (
          <span
            className={`mt-1 flex w-full justify-between font-mono text-[6.8px] leading-none font-semibold uppercase tracking-normal whitespace-nowrap ${
              inverted ? 'text-gold/95' : 'text-slate-muted'
            }`}
          >
            <span>Your</span>
            <span>Pathway</span>
            <span>to</span>
            <span>Global</span>
            <span>Mobility</span>
          </span>
        )}
      </div>
    </div>
  );
};
