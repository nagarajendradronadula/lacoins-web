import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import { TEAM_ROLES, OFFICES } from '../data/lacoinsData';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubpageHero } from '../components/SubpageHero';

export const TeamPage: React.FC = () => {
  return (
    <main className="w-full bg-ivory">
      <SubpageHero
        backLink={{ label: 'About Us', to: '/about' }}
        eyebrow="Our Teams"
        title="Multidisciplinary specialists across France & India"
        subtitle="Every client engagement combines certified immigration counselors, dedicated case managers, Microsoft cloud architects, and 24/7 SOC security engineers."
        highlights={[
          { label: 'Core Functions', value: '6 Specialist Units' },
          { label: 'Help Desk Coverage', value: '24/7/365' },
          { label: 'Case Ownership', value: '1 Dedicated Manager' },
        ]}
        cta={{ label: 'Connect With Our Team', to: '/contact' }}
      />

      <section className="w-full px-4 py-16 sm:px-8 md:px-12 lg:px-16 lg:py-20 xl:px-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TEAM_ROLES.map((item, idx) => (
            <ScrollReveal key={item.role} delay={(idx % 3) * 80} className="flex">
            <div
              className="flex w-full flex-col justify-between rounded-3xl border border-border-warm bg-paper p-8 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-gold">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="rounded-full border border-border-warm bg-ivory px-3 py-1 font-mono text-[10px] font-semibold uppercase text-forest">
                    {item.pillar}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-forest">{item.role}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">{item.summary}</p>
              </div>
              <div className="mt-6 flex items-center gap-2 border-t border-border-warm pt-4 text-xs font-medium text-forest">
                <ShieldCheck className="h-4 w-4 text-gold" /> Active across France &amp; India desks
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {OFFICES.map((office) => (
            <div
              key={office.country}
              className="rounded-3xl border border-border-warm bg-paper p-8"
            >
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase text-gold">
                <MapPin className="h-3.5 w-3.5" /> {office.country} Hub
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-forest">{office.city}</h3>
              <p className="mt-1 text-sm text-ink">{office.address}</p>
              <p className="mt-2 text-xs text-slate-muted">{office.focus}</p>
              <div className="mt-5 flex flex-wrap gap-4 border-t border-border-warm pt-4 font-mono text-xs text-forest">
                <a
                  href={`tel:${office.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-gold"
                >
                  <Phone className="h-3.5 w-3.5 text-gold" /> {office.phone}
                </a>
                <a href={`mailto:${office.email}`} className="inline-flex items-center gap-1.5 hover:text-gold">
                  <Mail className="h-3.5 w-3.5 text-gold" /> {office.email}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between rounded-3xl bg-forest p-8 text-ivory">
          <div>
            <h3 className="font-display text-2xl font-semibold text-ivory">
              Work directly with our specialists
            </h3>
            <p className="mt-1 text-sm text-ivory/75">
              24/7/365 IT Help Desk and dedicated visa case managers.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold text-forest"
          >
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
};
