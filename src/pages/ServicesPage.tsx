import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Cpu, Globe2, CheckCircle2 } from 'lucide-react';
import { SERVICES, ServicePillar } from '../data/lacoinsData';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubpageHero } from '../components/SubpageHero';

export const ServicesPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | ServicePillar>('all');

  const items = filter === 'all' ? SERVICES : SERVICES.filter((s) => s.pillar === filter);

  return (
    <main className="bg-ivory">
      <SubpageHero
        eyebrow="Practice Catalog"
        title="Immigration & IT Consulting Solutions"
        subtitle="Every Lacoins engagement is led by domain-certified specialists with a single dedicated case manager, upfront deliverables, and 24/7 support availability."
        highlights={[
          { label: 'IT & Cloud Practices', value: '6 Services' },
          { label: 'Immigration & Visa', value: '3 Tracks' },
          { label: 'Help Desk SLA', value: '< 2 Min Pickup' },
        ]}
        cta={{ label: 'Book Free Audit', to: '/contact' }}
        controls={
          <div className="inline-flex flex-wrap gap-2 rounded-full border border-ivory/15 bg-forest-mid/80 p-1.5">
            {[
              { id: 'all', label: 'All Practice Areas (9)' },
              { id: 'it', label: 'IT, Cloud & Cybersecurity (6)' },
              { id: 'immigration', label: 'Immigration & Visas (3)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as 'all' | ServicePillar)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  filter === tab.id ? 'bg-gold text-forest' : 'text-ivory/80 hover:text-ivory'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        }
      />

      <section className="w-full px-4 py-14 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((service, idx) => (
            <ScrollReveal key={service.slug} delay={(idx % 3) * 70} className="flex">
            <div
              className="flex w-full flex-col justify-between rounded-2xl border border-border-warm bg-paper p-6 shadow-xs transition-all hover:border-forest"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase ${
                      service.pillar === 'it' ? 'bg-sage text-forest' : 'bg-gold-soft text-forest'
                    }`}
                  >
                    {service.pillar === 'it' ? (
                      <Cpu className="h-3 w-3" />
                    ) : (
                      <Globe2 className="h-3 w-3 text-gold" />
                    )}
                    {service.categoryLabel}
                  </span>
                  <span className="font-mono text-[11px] text-slate-muted">
                    {service.processSteps.length} steps
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-semibold text-forest">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-muted">{service.summary}</p>

                <ul className="mt-4 space-y-2 border-t border-border-warm pt-4">
                  {service.advantages.slice(0, 3).map((adv) => (
                    <li key={adv} className="flex items-start gap-2 text-xs text-ink">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border-warm pt-4">
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-gold"
                >
                  View Full Methodology <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to={`/contact?service=${service.slug}`}
                  className="inline-flex items-center gap-1 rounded-full bg-ivory px-3 py-1.5 text-xs font-semibold text-forest border border-border-warm hover:bg-forest hover:text-ivory transition-colors"
                >
                  Inquire <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
};
