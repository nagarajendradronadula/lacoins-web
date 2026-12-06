import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const OFFERS = [
  {
    tag: 'Diagnostic',
    name: 'Initial Audit & Check',
    price: 'Free',
    cadence: 'No obligation',
    featured: false,
    summary: 'Eligibility evaluation or IT vulnerability scan before you start.',
    features: ['Visa & PR profile check', 'Security posture audit', 'Written quote & timeline'],
    cta: 'Book Free Audit',
    href: '/contact',
  },
  {
    tag: 'Popular · IT Fleet',
    name: 'Computer Maintenance',
    price: '€29.90',
    cadence: '/ workstation / mo',
    featured: true,
    summary: 'Proactive patching, cloud backups, and 24/7 remote & on-site care.',
    features: [
      '24/7 server & device monitoring',
      'Malware defense & secure VPN',
      'Dedicated case manager',
    ],
    cta: 'Protect Your Fleet',
    href: '/services/computer-maintenance',
  },
  {
    tag: 'Fixed-Scope',
    name: 'M365 & Azure Migration',
    price: 'Custom',
    cadence: 'Weekend cutover',
    featured: false,
    summary: 'Zero-data-loss transfer from Exchange, OVH, Zimbra, or Google.',
    features: [
      '6-step controlled rollout',
      'Teams & SharePoint training',
      'Optional < 2 min Help Desk SLA',
    ],
    cta: 'Plan Migration',
    href: '/services/office-365-migration',
  },
  {
    tag: 'Global Mobility',
    name: 'Visa & PR Advisory',
    price: 'Milestone',
    cadence: 'Transparent fees',
    featured: false,
    summary: 'Dedicated immigration specialist from application to settlement.',
    features: [
      'Student, Work & PR pathways',
      'Mock embassy interviews',
      'Arrival & housing guidance',
    ],
    cta: 'Start Visa Case',
    href: '/services/pr-visa',
  },
];

export const PricingPackagesStrip: React.FC = () => {
  return (
    <section className="w-full border-y border-border-warm bg-sand/55 px-4 py-20 sm:px-8 md:px-12 lg:px-16 lg:py-28 xl:px-20">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
            Packages &amp; Pricing
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
            Clear pricing. Zero hidden fees.
          </h2>
        </div>
        <p className="max-w-md text-base text-slate-muted">
          Predictable per-workstation IT care, fixed-scope cloud migrations, or milestone-based visa guidance.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {OFFERS.map((offer, idx) => (
          <ScrollReveal key={offer.name} delay={idx * 80} className="flex">
          <div
            className={`flex w-full flex-col justify-between rounded-3xl border p-8 transition-all ${
              offer.featured
                ? 'border-forest bg-forest text-ivory shadow-xl'
                : 'border-border-warm bg-paper text-ink shadow-xs'
            }`}
          >
            <div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase ${
                  offer.featured
                    ? 'bg-gold text-forest'
                    : 'bg-ivory text-forest border border-border-warm'
                }`}
              >
                {offer.featured && <Sparkles className="h-3 w-3" />}
                {offer.tag}
              </span>

              <h3
                className={`mt-5 font-display text-2xl font-semibold ${
                  offer.featured ? 'text-ivory' : 'text-forest'
                }`}
              >
                {offer.name}
              </h3>

              <div className="mt-4 flex items-baseline gap-2">
                <span
                  className={`font-display text-4xl font-semibold ${
                    offer.featured ? 'text-gold' : 'text-forest'
                  }`}
                >
                  {offer.price}
                </span>
                <span
                  className={`font-mono text-xs ${
                    offer.featured ? 'text-ivory/75' : 'text-slate-muted'
                  }`}
                >
                  {offer.cadence}
                </span>
              </div>

              <p
                className={`mt-3 text-sm leading-relaxed ${
                  offer.featured ? 'text-ivory/80' : 'text-slate-muted'
                }`}
              >
                {offer.summary}
              </p>

              <ul
                className={`mt-6 space-y-3 border-t pt-5 ${
                  offer.featured ? 'border-ivory/15' : 'border-border-warm'
                }`}
              >
                {offer.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        offer.featured ? 'text-gold' : 'text-forest'
                      }`}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to={offer.href}
              className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold transition-colors ${
                offer.featured
                  ? 'bg-gold text-forest hover:opacity-95'
                  : 'bg-forest text-ivory hover:bg-forest-mid'
              }`}
            >
              {offer.cta} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};
