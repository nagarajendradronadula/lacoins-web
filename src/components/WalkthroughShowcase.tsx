import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2, Server } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface StageItem {
  step: string;
  title: string;
  shortDesc: string;
  previewTitle: string;
  previewBadge: string;
  metrics: { label: string; value: string }[];
  bullets: string[];
  link: string;
}

const TRACKS: Record<'immigration' | 'it', StageItem[]> = {
  immigration: [
    {
      step: '01',
      title: 'Profile & Eligibility Audit',
      shortDesc: 'Score academics, work history, and target country rules.',
      previewTitle: 'Eligibility Scorecard',
      previewBadge: 'FREE AUDIT',
      metrics: [
        { label: 'Destinations', value: 'US · UK · CA · AU · FR · DE' },
        { label: 'Turnaround', value: '24–48 Hours' },
      ],
      bullets: [
        'Match university, work permit, or PR streams to your profile',
        'Spot documentation or funding gaps before filing',
        'Clear milestone pricing with zero hidden fees',
      ],
      link: '/services/pr-visa',
    },
    {
      step: '02',
      title: 'SOP & Dossier Preparation',
      shortDesc: 'Craft compliant SOPs, sponsor files, and financial proofs.',
      previewTitle: 'Verified Documentation Vault',
      previewBadge: 'ZERO-GAP CHECK',
      metrics: [
        { label: 'Case Owner', value: '1 Dedicated Manager' },
        { label: 'Audit', value: 'Embassy-Compliant' },
      ],
      bullets: [
        'Statements of Purpose & reference letter guidance',
        'Employer sponsorship & labor-law verification',
        'Full check against current immigration rules',
      ],
      link: '/services/work-visa',
    },
    {
      step: '03',
      title: 'Portal Filing & Mock Interviews',
      shortDesc: 'Official portal submission and 1-on-1 embassy coaching.',
      previewTitle: 'Submission & Interview Desk',
      previewBadge: 'REAL-TIME TRACKING',
      metrics: [
        { label: 'Client Feedback', value: '95% Positive' },
        { label: 'Rating', value: '4.9 / 5 Stars' },
      ],
      bullets: [
        '1-on-1 mock visa interview preparation',
        'Active tracking & authority correspondence',
        'Legal & appeal advisory for prior refusals',
      ],
      link: '/services/student-visa',
    },
    {
      step: '04',
      title: 'Arrival & Settlement Care',
      shortDesc: 'Housing, banking, healthcare, and PR transition planning.',
      previewTitle: 'Post-Arrival Support',
      previewBadge: 'END-TO-END',
      metrics: [
        { label: 'Assistance', value: '24/7 Support' },
        { label: 'Network', value: 'Global Alumni' },
      ],
      bullets: [
        'Housing, insurance & banking setup guidance',
        'Internship and post-study career advice',
        'Pathway planning toward permanent residency',
      ],
      link: '/services/pr-visa',
    },
  ],
  it: [
    {
      step: '01',
      title: 'Free IT & Security Audit',
      shortDesc: 'Inspect infrastructure, licenses, and threat exposure.',
      previewTitle: 'Infrastructure & Security Report',
      previewBadge: 'FREE AUDIT',
      metrics: [
        { label: 'Scope', value: 'Cloud · Endpoints · Mail' },
        { label: 'Standards', value: 'GDPR · ISO 27001 · DORA' },
      ],
      bullets: [
        'Locate ransomware gaps & unpatched systems',
        'Audit Exchange, OVH, Zimbra, or Google Workspace',
        'Eliminate overlapping software licenses',
      ],
      link: '/services/it-consulting',
    },
    {
      step: '02',
      title: 'Azure & M365 Blueprint',
      shortDesc: 'Design Entra ID identity and weekend cutover timelines.',
      previewTitle: 'Cloud Architecture Plan',
      previewBadge: 'MICROSOFT PARTNER',
      metrics: [
        { label: 'Cutover', value: 'Nights & Weekends' },
        { label: 'Identity', value: 'Entra ID SSO + MFA' },
      ],
      bullets: [
        'Hybrid or full-cloud migration blueprint',
        'Site-to-site VPNs & Azure virtual desktops',
        'Automated cloud backup & disaster recovery (PRA)',
      ],
      link: '/services/microsoft-azure',
    },
    {
      step: '03',
      title: 'Zero-Downtime Rollout',
      shortDesc: 'Validated batch migration and Teams/SharePoint training.',
      previewTitle: '6-Step Migration Engine',
      previewBadge: 'ZERO DATA LOSS',
      metrics: [
        { label: 'Data Loss', value: '0.0% Validated' },
        { label: 'Enablement', value: 'Live Staff Training' },
      ],
      bullets: [
        'Completed in days with zero workday interruption',
        'Outlook, Teams & SharePoint workstation setup',
        'NGFW firewall & Managed EDR/XDR deployment',
      ],
      link: '/services/office-365-migration',
    },
    {
      step: '04',
      title: '24/7 SOC & Fleet Care',
      shortDesc: '< 2 min help desk pickup and proactive monitoring.',
      previewTitle: '24/7/365 NOC & SOC',
      previewBadge: '99.9% UPTIME SLA',
      metrics: [
        { label: 'Call Pickup', value: '< 2 Minutes' },
        { label: 'Fleet Care', value: 'From €29.90 / ws / mo' },
      ],
      bullets: [
        'Continuous behavioral threat detection',
        'Remote & on-site engineer dispatch',
        'Ongoing Azure cost & performance tuning',
      ],
      link: '/services/outsourcing',
    },
  ],
};

export const WalkthroughShowcase: React.FC = () => {
  const [track, setTrack] = useState<'immigration' | 'it'>('it');
  const [stepIdx, setStepIdx] = useState<number>(0);

  const stages = TRACKS[track];
  const current = stages[stepIdx] ?? stages[0];

  const handleTrackChange = (next: 'immigration' | 'it') => {
    setTrack(next);
    setStepIdx(0);
  };

  return (
    <section className="w-full px-4 py-20 sm:px-8 md:px-12 lg:px-16 lg:py-28 xl:px-20">
      <ScrollReveal>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
            How It Works
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
            Four clear stages. Zero guesswork.
          </h2>
          <p className="mt-3 max-w-xl text-base text-slate-muted">
            Switch tracks below to inspect how we take projects from initial audit to long-term stability.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-border-warm bg-paper p-1.5 shadow-xs">
          <button
            type="button"
            onClick={() => handleTrackChange('it')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
              track === 'it' ? 'bg-forest text-ivory' : 'text-slate-muted hover:text-forest'
            }`}
          >
            <Server className="h-3.5 w-3.5 text-gold" /> IT &amp; Cloud
          </button>
          <button
            type="button"
            onClick={() => handleTrackChange('immigration')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
              track === 'immigration'
                ? 'bg-forest text-ivory'
                : 'text-slate-muted hover:text-forest'
            }`}
          >
            <Globe2 className="h-3.5 w-3.5 text-gold" /> Immigration &amp; Visa
          </button>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-3.5 lg:col-span-5">
          {stages.map((st, idx) => {
            const active = idx === stepIdx;
            return (
              <button
                key={st.step}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`w-full cursor-pointer rounded-2xl border p-6 text-left transition-all ${
                  active
                    ? 'border-forest bg-forest text-ivory shadow-lg'
                    : 'border-border-warm bg-paper text-ink hover:border-forest/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      active ? 'text-gold' : 'text-slate-muted'
                    }`}
                  >
                    STAGE {st.step}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${active ? 'bg-gold' : 'bg-border-warm'}`}
                  />
                </div>
                <div className="mt-2 font-display text-xl font-semibold">{st.title}</div>
                <p className={`mt-1 text-sm ${active ? 'text-ivory/80' : 'text-slate-muted'}`}>
                  {st.shortDesc}
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-border-warm bg-paper p-8 shadow-xl sm:p-10 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-warm pb-5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-gold">
                  STAGE {current.step}
                </span>
                <span className="text-slate-muted">/</span>
                <span className="text-base font-semibold text-forest">{current.previewTitle}</span>
              </div>
              <span className="rounded-full bg-sage px-3 py-1 font-mono text-[10px] font-semibold text-forest">
                {current.previewBadge}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {current.metrics.map((m) => (
                <div key={m.label} className="rounded-2xl border border-border-warm bg-ivory p-5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-muted">
                    {m.label}
                  </div>
                  <div className="mt-1.5 font-display text-2xl font-semibold text-forest">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-border-warm bg-ivory/65 p-6">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-forest">
                Key Deliverables
              </div>
              <ul className="mt-4 space-y-3.5">
                {current.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-warm pt-6">
            <Link to={current.link} className="text-xs font-semibold text-forest hover:text-gold">
              View full scope →
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-forest-mid"
            >
              Book Stage 01 Audit <ArrowRight className="h-3.5 w-3.5 text-gold" />
            </Link>
          </div>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
};
