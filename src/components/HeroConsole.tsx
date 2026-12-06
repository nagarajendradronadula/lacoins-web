import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Globe2,
  Cloud,
  ShieldCheck,
  ArrowUpRight,
  Activity,
} from 'lucide-react';

type ConsoleTab = 'visa' | 'cloud' | 'soc';

export const HeroConsole: React.FC = () => {
  const [tab, setTab] = useState<ConsoleTab>('visa');
  const [selectedCountry, setSelectedCountry] = useState<string>('France');

  const countrySpecs: Record<string, { program: string; eta: string }> = {
    France: { program: 'Student & Talent Passport', eta: '2–4 weeks dossier' },
    Canada: { program: 'Express Entry / Study Permit', eta: 'CRS & PNP Audit' },
    UK: { program: 'Student / Skilled Worker', eta: 'CAS & CoS Ready' },
    Germany: { program: 'Opportunity Card / Study', eta: 'APS & Embassy Prep' },
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-border-warm bg-paper shadow-2xl">
      {/* Browser bar */}
      <div className="flex items-center justify-between border-b border-border-warm bg-ivory px-5 py-3.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-forest/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-forest" />
          </div>
          <span className="ml-2 font-mono text-[11px] text-slate-muted">
            lacoins.org / workspace
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1 font-mono text-[10px] font-semibold text-forest">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
          24/7 LIVE DESK
        </span>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border-warm bg-sand/35 px-5 py-3">
        {[
          { id: 'visa', label: 'Visa & PR Tracker', icon: Globe2 },
          { id: 'cloud', label: 'M365 & Azure', icon: Cloud },
          { id: 'soc', label: '24/7 SOC & Fleet', icon: ShieldCheck },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as ConsoleTab)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                active
                  ? 'bg-forest text-ivory'
                  : 'bg-paper text-slate-muted border border-border-warm hover:text-forest'
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${active ? 'text-gold' : ''}`} />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Body */}
      <div className="p-6 sm:p-8">
        {tab === 'visa' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-gold">
                  Mobility Dossier
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold text-forest">
                  {countrySpecs[selectedCountry].program}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(countrySpecs).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedCountry(c)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      selectedCountry === c
                        ? 'bg-gold text-forest font-semibold'
                        : 'bg-ivory text-slate-muted border border-border-warm hover:text-forest'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border-warm bg-ivory p-4">
                <div className="font-mono text-[10px] uppercase text-slate-muted">Preparation</div>
                <div className="mt-1 text-base font-semibold text-forest">
                  {countrySpecs[selectedCountry].eta}
                </div>
              </div>
              <div className="rounded-2xl border border-border-warm bg-ivory p-4">
                <div className="font-mono text-[10px] uppercase text-slate-muted">Client Rating</div>
                <div className="mt-1 text-base font-semibold text-forest">4.9 / 5 Stars</div>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-border-warm bg-ivory/70 p-5">
              {[
                { stage: 'Profile & Eligibility Audit', pct: '100%' },
                { stage: 'SOP & Financial Verification', pct: '100%' },
                { stage: 'Portal Lodgment & Mock Interview', pct: '85%' },
              ].map((row) => (
                <div key={row.stage} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-ink">
                    <span>{row.stage}</span>
                    <span className="font-mono text-[11px] text-forest">{row.pct}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-sand">
                    <div className="h-full rounded-full bg-forest" style={{ width: row.pct }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-slate-muted">1 Dedicated Case Manager</span>
              <Link
                to="/services/student-visa"
                className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-gold"
              >
                Explore Visas <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {tab === 'cloud' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-gold">
                  Zero-Downtime Migration
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold text-forest">
                  Microsoft 365 &amp; Azure
                </h3>
              </div>
              <span className="rounded-full bg-sage px-3 py-1 font-mono text-[10px] font-semibold text-forest">
                WEEKEND CUTOVER
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border-warm bg-ivory p-4">
                <div className="font-mono text-[10px] uppercase text-slate-muted">Identity</div>
                <div className="mt-1 text-base font-semibold text-forest">Entra ID + MFA</div>
              </div>
              <div className="rounded-2xl border border-border-warm bg-ivory p-4">
                <div className="font-mono text-[10px] uppercase text-slate-muted">Data Integrity</div>
                <div className="mt-1 text-base font-semibold text-forest">Zero Data Loss</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                '01. Tenant Audit',
                '02. Entra ID Setup',
                '03. Batch Mail Sync',
                '04. Teams Rollout',
                '05. Staff Training',
                '06. Cloud Backups',
              ].map((step) => (
                <div
                  key={step}
                  className="flex items-center gap-2 rounded-xl border border-border-warm bg-ivory/70 px-3.5 py-2.5 text-xs font-medium text-ink"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold" />
                  <span>{step}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-slate-muted">Microsoft Certified Partner</span>
              <Link
                to="/services/office-365-migration"
                className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-gold"
              >
                Migration Plan <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {tab === 'soc' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-gold">
                  24/7 Security &amp; Fleet
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold text-forest">
                  Managed SOC &amp; Endpoints
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-soft px-3 py-1 font-mono text-[10px] font-semibold text-forest">
                <Activity className="h-3 w-3 text-gold" /> 99.9% SLA
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border-warm bg-ivory p-4">
                <div className="font-mono text-[10px] uppercase text-slate-muted">Fleet Care</div>
                <div className="mt-1 text-base font-semibold text-forest">From €29.90 / mo</div>
              </div>
              <div className="rounded-2xl border border-border-warm bg-ivory p-4">
                <div className="font-mono text-[10px] uppercase text-slate-muted">Call Pickup</div>
                <div className="mt-1 text-base font-semibold text-forest">&lt; 2 Minutes</div>
              </div>
            </div>

            <div className="space-y-2.5 rounded-2xl border border-border-warm bg-ivory/70 p-4 text-xs">
              {[
                { label: 'Managed EDR/XDR Monitoring', state: '24/7 ACTIVE' },
                { label: 'Next-Gen Firewall & IDS/IPS', state: 'ENFORCED' },
                { label: 'GDPR · ISO 27001 · DORA', state: 'COMPLIANT' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between border-b border-border-warm/60 pb-2.5 last:border-none last:pb-0"
                >
                  <span className="font-medium text-ink">{item.label}</span>
                  <span className="rounded-md bg-sage px-2 py-0.5 font-mono text-[10px] font-semibold text-forest">
                    {item.state}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-slate-muted">Free initial security audit</span>
              <Link
                to="/services/cybersecurity"
                className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-gold"
              >
                Explore Security <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
