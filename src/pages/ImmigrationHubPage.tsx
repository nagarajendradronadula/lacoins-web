import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, GraduationCap, Briefcase, FileCheck2 } from 'lucide-react';
import { SERVICES } from '../data/lacoinsData';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubpageHero } from '../components/SubpageHero';

const DESTINATIONS = [
  { country: 'USA', focus: 'F-1 Student Visas · Skilled Work Pathways' },
  { country: 'UK', focus: 'Student Route · Skilled Worker Sponsorship' },
  { country: 'Canada', focus: 'Study Permits · Express Entry & PNP PR' },
  { country: 'Australia', focus: 'Subclass 500 Study · Skilled Migration PR' },
  { country: 'France & Germany', focus: 'European Admissions · Talent & Work Permits' },
];

export const ImmigrationHubPage: React.FC = () => {
  const visaServices = SERVICES.filter((s) => s.pillar === 'immigration');

  const icons: Record<string, React.ReactNode> = {
    'student-visa': <GraduationCap className="h-5 w-5 text-gold" />,
    'work-visa': <Briefcase className="h-5 w-5 text-gold" />,
    'pr-visa': <FileCheck2 className="h-5 w-5 text-gold" />,
  };

  return (
    <main className="w-full bg-ivory">
      <SubpageHero
        backLink={{ label: 'All Services', to: '/services' }}
        eyebrow="Immigration & Visa Practice"
        title="Structured global mobility for students, talent & families"
        subtitle="From initial eligibility audit and SOP drafting to portal lodgment, mock embassy interviews, and post-arrival settlement—managed by one dedicated case specialist."
        highlights={[
          { label: 'Core Tracks', value: 'Student · Work · PR' },
          { label: 'Client Rating', value: '4.9 / 5 Stars' },
          { label: 'Eligibility Check', value: '24–48h Review' },
        ]}
        tags={['USA', 'UK', 'Canada', 'Australia', 'France', 'Germany']}
        cta={{ label: 'Check Visa Eligibility', to: '/contact?service=student-visa' }}
      />

      <section className="w-full px-4 py-16 sm:px-8 md:px-12 lg:px-16 lg:py-20 xl:px-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {visaServices.map((srv, idx) => (
            <ScrollReveal key={srv.slug} delay={idx * 90} className="flex">
            <div
              className="flex w-full flex-col justify-between rounded-3xl border border-border-warm bg-paper p-8 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="rounded-xl border border-border-warm bg-ivory p-3">
                    {icons[srv.slug]}
                  </div>
                  <span className="rounded-full bg-gold-soft px-3 py-1 font-mono text-[10px] font-semibold uppercase text-forest">
                    {srv.shortTitle}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-forest">{srv.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">{srv.summary}</p>
                <ul className="mt-5 space-y-2.5 border-t border-border-warm pt-5">
                  {srv.advantages.map((adv) => (
                    <li key={adv} className="flex items-start gap-2 text-xs text-ink">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-border-warm pt-4">
                <Link
                  to={`/services/${srv.slug}`}
                  className="text-xs font-semibold text-forest hover:text-gold"
                >
                  Full Scope &amp; FAQs →
                </Link>
                <Link
                  to={`/contact?service=${srv.slug}`}
                  className="rounded-full bg-forest px-4 py-2 text-xs font-semibold text-ivory hover:bg-forest-mid"
                >
                  Check Eligibility
                </Link>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Destinations strip */}
        <div className="mt-14 rounded-3xl bg-forest p-8 text-ivory sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
                Supported Jurisdictions
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ivory">
                Top global study &amp; migration corridors
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-forest"
            >
              Book Free Eligibility Review <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DESTINATIONS.map((d) => (
              <div
                key={d.country}
                className="rounded-2xl border border-ivory/15 bg-forest-mid/75 p-4"
              >
                <div className="font-display text-xl font-semibold text-gold">{d.country}</div>
                <p className="mt-1 text-xs text-ivory/80">{d.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
