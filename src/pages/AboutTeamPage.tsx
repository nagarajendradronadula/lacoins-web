import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, Phone, Mail, Users, ShieldCheck, Globe2 } from 'lucide-react';
import { TEAM_ROLES, OFFICES, IMPACT_METRICS } from '../data/lacoinsData';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubpageHero } from '../components/SubpageHero';

export const AboutTeamPage: React.FC = () => {
  return (
    <main className="bg-ivory">
      <SubpageHero
        backLink={{ label: 'Home', to: '/' }}
        eyebrow="About Lacoins Organization"
        title="Strategic clarity for global mobility and resilient IT"
        subtitle="Lacoins.org delivers end-to-end consulting services—from student, work, and permanent residency visa guidance to Microsoft Azure, Office 365 migration, cybersecurity, and 24/7 managed IT."
        highlights={[
          { label: 'Clients Supported', value: '1,000+' },
          { label: 'Client Satisfaction', value: '95% Positive' },
          { label: 'Operating Desks', value: 'France · India' },
        ]}
        cta={{ label: 'Meet Our Specialists', to: '/teams' }}
      />

      {/* Metrics */}
      <section className="w-full border-b border-border-warm bg-ivory">
        <div className="grid w-full grid-cols-2 divide-y divide-border-warm sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {IMPACT_METRICS.map((m) => (
            <div key={m.label} className="px-6 py-7">
              <div className="font-display text-3xl font-semibold text-forest">{m.value}</div>
              <div className="mt-1 text-sm font-semibold text-ink">{m.label}</div>
              <div className="mt-0.5 text-xs text-slate-muted">{m.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Dual Specialization Philosophy */}
      <section className="w-full px-4 py-14 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-border-warm bg-paper p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-gold-soft px-3 py-1 font-mono text-xs font-semibold text-forest">
              <Globe2 className="h-3.5 w-3.5 text-gold" /> For Individuals &amp; Families
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-forest">
              Simplifying cross-border education, careers &amp; settlement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              We strip away ambiguity from complex visa rules—matching students to universities,
              professionals to employer-sponsored permits, and families to permanent residency with
              transparent documentation audits and dedicated case managers.
            </p>
          </div>

          <div className="rounded-3xl border border-border-warm bg-paper p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-sage px-3 py-1 font-mono text-xs font-semibold text-forest">
              <ShieldCheck className="h-3.5 w-3.5 text-forest" /> For Startups, SMEs &amp; Enterprises
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-forest">
              Scalable, compliant IT operations without the downtime
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              From €29.90/workstation/month computer maintenance and weekend Office 365 migrations to
              Microsoft Azure virtualization and 24/7 SOC threat response, our engineers align
              technology with measurable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Multidisciplinary Team Roles */}
      <section className="w-full border-y border-border-warm bg-sand/50 px-4 py-14 sm:px-8 md:px-12 lg:px-16 lg:py-18 xl:px-20">
        <div className="w-full animate-hero-in">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-gold">
                <Users className="h-3.5 w-3.5" /> Multidisciplinary Team
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-forest">
                Specialists behind every case and ticket
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-muted">
              Every engagement pairs a dedicated coordinator with specialized immigration advisors,
              cloud architects, and 24/7 security engineers.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TEAM_ROLES.map((item, idx) => (
              <ScrollReveal key={item.role} delay={(idx % 3) * 80} className="flex">
              <div
                className="w-full rounded-2xl border border-border-warm bg-paper p-6 shadow-xs"
              >
                <span className="rounded-full bg-ivory px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-gold border border-border-warm">
                  {item.pillar}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-forest">{item.role}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-muted">{item.summary}</p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offices & Values */}
      <section className="w-full px-4 py-14 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              Our Commitments
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-forest">
              Built on transparency and measurable results
            </h2>
            <ul className="mt-6 space-y-3">
              {[
                'Comprehensive support — from visas to enterprise IT under one roof',
                'Tailored strategies matched to your exact eligibility or infrastructure',
                'Global expertise across France, India, Europe, North America & APAC',
                'Future-ready cloud & security governance (GDPR, ISO 27001, DORA)',
                'Ongoing partnership with real-time updates and 24/7 help desk coverage',
              ].map((val) => (
                <li key={val} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory hover:bg-forest-mid"
            >
              Connect With Our Team <ArrowRight className="h-4 w-4 text-gold" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {OFFICES.map((office) => (
              <div
                key={office.country}
                className="flex flex-col justify-between rounded-2xl border border-border-warm bg-paper p-6"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase text-gold">
                    <MapPin className="h-3.5 w-3.5" /> {office.country} Office
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-forest">
                    {office.city}
                  </h3>
                  <p className="mt-2 text-sm text-ink">{office.address}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-muted">{office.focus}</p>
                </div>

                <div className="mt-6 space-y-2 border-t border-border-warm pt-4 font-mono text-xs text-forest">
                  <a
                    href={`tel:${office.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 hover:text-gold"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold" /> {office.phone}
                  </a>
                  <a href={`mailto:${office.email}`} className="flex items-center gap-2 hover:text-gold">
                    <Mail className="h-3.5 w-3.5 text-gold" /> {office.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
