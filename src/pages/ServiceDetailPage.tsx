import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data/lacoinsData';
import { FaqAccordion } from '../components/FaqAccordion';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubpageHero } from '../components/SubpageHero';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-forest">Service Not Found</h1>
        <p className="mt-3 text-sm text-slate-muted">
          The requested practice area could not be located. Browse our full catalog below.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Services
        </Link>
      </main>
    );
  }

  const related = SERVICES.filter((s) => s.pillar === service.pillar && s.slug !== service.slug).slice(
    0,
    3
  );

  return (
    <main className="bg-ivory">
      <SubpageHero
        backLink={{ label: 'All Practice Areas', to: '/services' }}
        eyebrow={`${service.categoryLabel} · ${service.highlightBadge}`}
        title={service.title}
        subtitle={service.summary}
        highlights={[
          { label: 'Key Outcome', value: service.heroOutcome },
          { label: 'Delivery Steps', value: `${service.processSteps.length} Structured Stages` },
        ]}
        tags={service.complianceOrRegions}
        cta={{ label: 'Start Free Assessment', to: `/contact?service=${service.slug}` }}
        controls={
          <div className="flex flex-wrap gap-3">
            <Link
              to={`/contact?service=${service.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest hover:opacity-95"
            >
              Book Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+33695523754"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-6 py-3 text-sm font-semibold text-ivory hover:border-gold"
            >
              Call +33 69 55 23 754
            </a>
          </div>
        }
      />

      {/* Capabilities */}
      <section className="w-full px-4 py-14 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
          Scope of Work
        </span>
        <h2 className="mt-2 font-display text-3xl font-semibold text-forest">
          What is included in this engagement
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {service.capabilities.map((cap, idx) => (
            <ScrollReveal key={cap.title} delay={(idx % 2) * 80} className="flex">
            <div
              className="w-full rounded-2xl border border-border-warm bg-paper p-6 shadow-xs"
            >
              <h3 className="font-display text-xl font-semibold text-forest">{cap.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {cap.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Methodology */}
      <section className="w-full border-y border-border-warm bg-forest px-4 py-14 text-ivory sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="w-full">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
            Step-by-Step Execution
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ivory">
            How we deliver from day one
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.processSteps.map((st, idx) => (
              <ScrollReveal key={st.step} delay={(idx % 3) * 80} className="flex">
              <div
                className="w-full rounded-2xl border border-ivory/15 bg-forest-mid/75 p-6"
              >
                <div className="font-mono text-xs font-semibold text-gold">STEP {st.step}</div>
                <h3 className="mt-2 font-display text-xl font-semibold text-ivory">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">{st.detail}</p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages + FAQs */}
      <section className="w-full px-4 py-14 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="rounded-2xl border border-border-warm bg-paper p-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              <ShieldCheck className="h-4 w-4" /> Why Lacoins
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-forest">
              Client guarantees
            </h3>
            <ul className="mt-5 space-y-3">
              {service.advantages.map((adv) => (
                <li key={adv} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
            <Link
              to={`/contact?service=${service.slug}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory hover:bg-forest-mid"
            >
              Request Custom Proposal <ArrowRight className="h-4 w-4 text-gold" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <h3 className="mb-4 font-display text-2xl font-semibold text-forest">
              Frequently Asked Questions
            </h3>
            <FaqAccordion items={service.faqs} />
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-14 border-t border-border-warm pt-10">
            <h3 className="font-display text-2xl font-semibold text-forest">
              Related {service.categoryLabel} Services
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="rounded-2xl border border-border-warm bg-paper p-5 hover:border-forest transition-colors"
                >
                  <div className="font-mono text-[10px] font-semibold uppercase text-gold">
                    {item.highlightBadge}
                  </div>
                  <div className="mt-2 font-display text-lg font-semibold text-forest">
                    {item.shortTitle}
                  </div>
                  <p className="mt-1 text-xs text-slate-muted line-clamp-2">{item.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
};
