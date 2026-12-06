import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface HeroHighlight {
  label: string;
  value: string;
}

interface SubpageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  backLink?: { label: string; to: string };
  highlights?: HeroHighlight[];
  tags?: string[];
  cta?: { label: string; to: string };
  controls?: React.ReactNode;
}

export const SubpageHero: React.FC<SubpageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  backLink,
  highlights,
  tags,
  cta,
  controls,
}) => {
  return (
    <section className="relative w-full overflow-hidden border-b border-forest-mid bg-forest px-4 py-14 text-ivory sm:px-8 md:px-12 lg:px-16 lg:py-20 xl:px-20">
      {/* Subtle architectural background glow + rotating meridian geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(200, 138, 43, 0.55) 0%, rgba(22, 59, 53, 0.2) 60%, transparent 80%)',
        }}
      />
      <svg
        viewBox="0 0 360 360"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-12 hidden h-[340px] w-[340px] opacity-20 lg:block"
      >
        <g className="animate-orbit-spin" style={{ transformOrigin: '180px 180px' }}>
          <circle
            cx="180"
            cy="180"
            r="150"
            stroke="#C88A2B"
            strokeWidth="1.2"
            strokeDasharray="6 10"
          />
          <circle cx="180" cy="30" r="4" fill="#C88A2B" />
        </g>
        <circle
          cx="180"
          cy="180"
          r="110"
          stroke="#F8F7F4"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
      </svg>

      <div className="relative z-10 animate-hero-in">
        {backLink && (
          <Link
            to={backLink.to}
            className="mb-5 inline-flex items-center gap-1.5 font-mono text-xs text-ivory/75 hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> {backLink.label}
          </Link>
        )}

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-forest-mid/80 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {eyebrow}
            </div>

            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.06] text-ivory sm:text-5xl lg:text-[3.35rem]">
              {title}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
              {subtitle}
            </p>

            {controls && <div className="mt-8">{controls}</div>}
          </div>

          {/* Right Architectural Highlight Panel */}
          {(highlights || tags || cta) && (
            <div className="rounded-3xl border border-ivory/15 bg-forest-mid/75 p-6 backdrop-blur-md sm:p-7 lg:col-span-5 xl:col-span-4">
              {highlights && highlights.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {highlights.map((h) => (
                    <div
                      key={h.label}
                      className="flex items-baseline justify-between gap-3 border-b border-ivory/12 pb-3 last:border-none last:pb-0"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ivory/65">
                        {h.label}
                      </span>
                      <span className="font-display text-lg font-semibold text-gold text-right">
                        {h.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {tags && tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-ivory/12 pt-4">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ivory/15 bg-forest/70 px-3 py-1 font-mono text-[10px] text-ivory/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {cta && (
                <Link
                  to={cta.to}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-xs font-semibold text-forest transition-opacity hover:opacity-95"
                >
                  {cta.label} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
