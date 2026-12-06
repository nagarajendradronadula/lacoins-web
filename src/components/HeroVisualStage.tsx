import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe2, Cpu, Layers, Sparkles, ArrowUpRight } from 'lucide-react';
import { HeroConsole } from './HeroConsole';

export const HeroVisualStage: React.FC = () => {
  const [view, setView] = useState<'visual' | 'console'>('visual');

  return (
    <div className="relative w-full">
      {/* Subtle mode switcher pill */}
      <div className="mb-3 flex justify-end">
        <div className="inline-flex rounded-full border border-border-warm bg-paper/90 p-1 shadow-xs backdrop-blur">
          <button
            type="button"
            onClick={() => setView('visual')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
              view === 'visual' ? 'bg-forest text-ivory' : 'text-slate-muted hover:text-forest'
            }`}
          >
            <Sparkles className="h-3 w-3 text-gold" /> Studio Visual
          </button>
          <button
            type="button"
            onClick={() => setView('console')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
              view === 'console' ? 'bg-forest text-ivory' : 'text-slate-muted hover:text-forest'
            }`}
          >
            <Layers className="h-3 w-3 text-gold" /> Live Workspace
          </button>
        </div>
      </div>

      {view === 'console' ? (
        <HeroConsole />
      ) : (
        <div className="relative mx-auto w-full">
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-[3rem] opacity-70 blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 60% 40%, rgba(200, 138, 43, 0.22), rgba(14, 41, 37, 0.14) 55%, transparent 75%)',
            }}
          />

          {/* Main Visual Frame */}
          <div className="relative overflow-hidden rounded-[2rem] border border-border-warm bg-paper shadow-2xl">
            {/* Animated dashed orbital ring connecting both service categories */}
            <svg
              viewBox="0 0 600 480"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-45"
            >
              <circle
                cx="300"
                cy="240"
                r="195"
                stroke="#C88A2B"
                strokeWidth="1.2"
                strokeDasharray="6 10"
                className="animate-dash-flow"
              />
              <g className="animate-orbit-spin" style={{ transformOrigin: '300px 240px' }}>
                <circle
                  cx="300"
                  cy="240"
                  r="225"
                  stroke="#0E2925"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  strokeDasharray="2 12"
                />
                <circle cx="300" cy="15" r="4" fill="#C88A2B" />
                <circle cx="525" cy="240" r="3.5" fill="#0E2925" />
              </g>
            </svg>

            <img
              src="/images/hero-editorial.jpg"
              alt="Architectural sculpture representing Lacoins IT & Cloud and Immigration & Visa categories"
              className="aspect-[4/3] w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.03]"
            />

            {/* Floating Service Category Card 1 — IT & Cloud Solutions */}
            <Link
              to="/services"
              className="animate-float-slow group absolute left-4 top-4 z-20 hidden items-center gap-3 rounded-2xl border border-white/70 bg-paper/90 px-4 py-3 shadow-lg backdrop-blur-md transition-colors hover:border-forest sm:flex"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-gold">
                <Cpu className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-forest">
                  <span>IT &amp; Cloud Solutions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="font-mono text-[10px] text-slate-muted">
                  Azure · M365 · 24/7 SOC · Consulting
                </div>
              </div>
            </Link>

            {/* Floating Service Category Card 2 — Immigration & Visa */}
            <Link
              to="/immigration-visa"
              className="animate-float-reverse group absolute bottom-4 right-4 z-20 flex items-center gap-3 rounded-2xl border border-white/70 bg-paper/92 px-4 py-3 shadow-lg backdrop-blur-md transition-colors hover:border-forest"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-soft text-gold">
                <Globe2 className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-forest">
                  <span>Immigration &amp; Visa</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="font-mono text-[10px] text-slate-muted">
                  Student · Work · Permanent Residency
                </div>
              </div>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
