import React from 'react';
import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from './ScrollReveal';

const FRICTION_POINTS = [
  {
    title: 'Unclear visa rules',
    desc: 'Generic agents skip deep financial and SOP audits—causing avoidable delays.',
  },
  {
    title: 'Workday IT downtime',
    desc: 'Mid-week email cutovers lock teams out of mail and files during active projects.',
  },
  {
    title: 'Unpatched endpoints',
    desc: 'Delayed updates and missing EDR expose teams to ransomware.',
  },
  {
    title: 'Slow ticket queues',
    desc: 'Staff lose hours chasing disconnected vendors and multi-day support tickets.',
  },
];

const LACOINS_PILLARS = [
  {
    num: '01',
    title: 'Diagnostic Audit First',
    desc: 'Free eligibility review or IT security audit before you commit.',
  },
  {
    num: '02',
    title: 'Zero-Gap Execution',
    desc: 'Compliant visa dossiers and weekend cloud cutovers with zero data loss.',
  },
  {
    num: '03',
    title: '24/7 Dedicated Care',
    desc: 'One case manager, < 2-minute help desk pickup, and post-arrival support.',
  },
];

export const StatusQuoSection: React.FC = () => {
  return (
    <section className="w-full border-b border-border-warm bg-paper px-4 py-20 sm:px-8 md:px-12 lg:px-16 lg:py-28 xl:px-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        {/* Left */}
        <ScrollReveal className="lg:col-span-6">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
            The Status Quo
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.06] text-forest sm:text-4xl lg:text-5xl">
            Stop losing weeks to fragmented advice.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-muted">
            Most visa journeys and IT upgrades stall because nobody owns the outcome end to end.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {FRICTION_POINTS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border-warm bg-ivory p-6"
              >
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gold-soft text-gold">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-forest">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Right */}
        <ScrollReveal delay={120} className="rounded-3xl bg-forest p-8 text-ivory sm:p-12 lg:col-span-6">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
            The Lacoins Way
          </span>
          <h3 className="mt-3 font-display text-3xl font-semibold leading-[1.08] text-ivory sm:text-4xl">
            Audit. Execute. Support.
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/75">
            One accountable advisory framework across visas, cloud migration, and cybersecurity.
          </p>

          <div className="mt-8 space-y-4">
            {LACOINS_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="flex gap-4 rounded-2xl border border-ivory/15 bg-forest-mid/75 p-5"
              >
                <div className="font-mono text-sm font-semibold text-gold">{pillar.num}</div>
                <div>
                  <div className="flex items-center gap-2 text-base font-semibold text-ivory">
                    {pillar.title}
                    <CheckCircle2 className="h-4 w-4 text-gold" />
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ivory/75">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 pt-6">
            <span className="font-mono text-xs text-ivory/75">France · India · Global</span>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-forest hover:opacity-95"
            >
              Start Free Audit <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
