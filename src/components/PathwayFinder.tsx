import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Compass, Clock } from 'lucide-react';
import { SERVICES } from '../data/lacoinsData';
import { ScrollReveal } from './ScrollReveal';

interface PathwayPreset {
  id: string;
  label: string;
  audience: string;
  serviceSlug: string;
  timeline: string;
  checklist: string[];
}

const PRESETS: PathwayPreset[] = [
  {
    id: 'student',
    label: 'Study Abroad (Student Visa)',
    audience: 'Students',
    serviceSlug: 'student-visa',
    timeline: '24h eligibility check',
    checklist: [
      'University & country match (US, UK, CA, AU, FR, DE)',
      'SOP & financial sponsorship audit',
      'Portal filing + 1-on-1 mock embassy interview',
    ],
  },
  {
    id: 'work',
    label: 'Work Visa & Sponsorship',
    audience: 'Professionals',
    serviceSlug: 'work-visa',
    timeline: '48h skills audit',
    checklist: [
      'Occupation & visa category mapping',
      'Employer sponsorship compliance',
      'Work permit to PR transition plan',
    ],
  },
  {
    id: 'pr',
    label: 'Permanent Residency (PR)',
    audience: 'Families',
    serviceSlug: 'pr-visa',
    timeline: 'Dedicated Manager',
    checklist: [
      'Express Entry & PNP points audit',
      'Verified dossier & portal lodgment',
      'Arrival, housing & job support',
    ],
  },
  {
    id: 'm365',
    label: 'Microsoft 365 & Azure',
    audience: 'Businesses',
    serviceSlug: 'office-365-migration',
    timeline: 'Weekend cutover',
    checklist: [
      'Exchange, OVH, Zimbra & Google audit',
      'Entra ID SSO, MFA & zero-loss sync',
      'Outlook, Teams & SharePoint training',
    ],
  },
  {
    id: 'security',
    label: '24/7 SOC & Managed IT',
    audience: 'SMEs & Enterprise',
    serviceSlug: 'cybersecurity',
    timeline: '< 2 min SLA',
    checklist: [
      'Free initial security audit & NGFW',
      'Managed EDR/XDR & GDPR/ISO/DORA',
      'Fleet care from €29.90/ws/mo',
    ],
  },
];

export const PathwayFinder: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('student');
  const active = PRESETS.find((p) => p.id === selectedId) ?? PRESETS[0];
  const service = SERVICES.find((s) => s.slug === active.serviceSlug);

  return (
    <section className="w-full px-4 py-20 sm:px-8 md:px-12 lg:px-16 lg:py-28 xl:px-20">
      <ScrollReveal>
      <div className="rounded-3xl border border-border-warm bg-paper p-7 shadow-sm sm:p-12">
        <div className="flex flex-col justify-between gap-4 border-b border-border-warm pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-soft px-3 py-1 font-mono text-xs font-medium text-forest">
              <Compass className="h-3.5 w-3.5 text-gold" />
              Pathway Finder
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Scope your roadmap in 30 seconds
            </h2>
          </div>
          <p className="max-w-md text-base text-slate-muted">
            Pick a goal to preview exact deliverables and timeline.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {PRESETS.map((preset) => {
              const isSelected = preset.id === active.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedId(preset.id)}
                  className={`w-full cursor-pointer rounded-2xl border px-5 py-4 text-left transition-all ${
                    isSelected
                      ? 'border-forest bg-forest text-ivory shadow-md'
                      : 'border-border-warm bg-ivory/70 text-ink hover:border-forest/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold sm:text-base">{preset.label}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                        isSelected
                          ? 'bg-gold text-forest font-semibold'
                          : 'bg-paper text-slate-muted'
                      }`}
                    >
                      {preset.audience}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border-warm bg-ivory p-7 sm:p-9 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
                  {service?.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1 font-mono text-[11px] font-medium text-forest">
                  <Clock className="h-3.5 w-3.5" />
                  {active.timeline}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-forest sm:text-3xl">
                {service?.shortTitle}
              </h3>
              <p className="mt-2 text-base text-slate-muted">{service?.tagline}</p>

              <div className="mt-7 space-y-3.5">
                {active.checklist.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-border-warm pt-6">
              <Link
                to={`/services/${active.serviceSlug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/30 bg-paper px-5 py-2.5 text-xs font-semibold text-forest hover:bg-sand transition-colors"
              >
                Full Scope
              </Link>
              <Link
                to={`/contact?service=${active.serviceSlug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-forest-mid transition-colors"
              >
                Request Free Audit <ArrowRight className="h-3.5 w-3.5 text-gold" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
};
