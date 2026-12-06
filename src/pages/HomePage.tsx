import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  GraduationCap,
  Briefcase,
  Building2,
  Server,
  Star,
  Cpu,
  Clock,
} from 'lucide-react';
import {
  IMPACT_METRICS,
  AUDIENCE_TRACKS,
  SERVICES,
  TESTIMONIALS,
  INSIGHTS,
  HOME_FAQS,
  ServicePillar,
} from '../data/lacoinsData';
import { HeroVisualStage } from '../components/HeroVisualStage';
import { MarqueeStrip } from '../components/MarqueeStrip';
import { StatusQuoSection } from '../components/StatusQuoSection';
import { WalkthroughShowcase } from '../components/WalkthroughShowcase';
import { PricingPackagesStrip } from '../components/PricingPackagesStrip';
import { PathwayFinder } from '../components/PathwayFinder';
import { FaqAccordion } from '../components/FaqAccordion';
import { ScrollReveal } from '../components/ScrollReveal';

const AUDIENCE_ICONS: Record<string, React.ReactNode> = {
  students: <GraduationCap className="h-5 w-5 text-gold" />,
  professionals: <Briefcase className="h-5 w-5 text-gold" />,
  smes: <Server className="h-5 w-5 text-forest" />,
  enterprises: <Building2 className="h-5 w-5 text-forest" />,
};

export const HomePage: React.FC = () => {
  const [pillarFilter, setPillarFilter] = useState<'all' | ServicePillar>('all');

  const filteredServices =
    pillarFilter === 'all' ? SERVICES : SERVICES.filter((s) => s.pillar === pillarFilter);

  return (
    <main className="w-full">
      {/* HERO */}
      <section className="relative w-full overflow-hidden bg-radial-ivory bg-grid-editorial px-4 py-16 sm:px-8 md:px-12 lg:px-16 lg:py-24 xl:px-20">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="animate-hero-in lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-paper px-3.5 py-1.5 text-xs font-medium text-forest shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>IT &amp; Cloud Consulting · Immigration &amp; Visa Advisory</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.04] text-forest sm:text-5xl xl:text-[4rem]">
              Global Visas &amp; Enterprise IT,{' '}
              <span className="italic text-gold">Built on Certainty.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-muted sm:text-lg">
              Student, Work, and PR visas simplified for individuals—paired with Microsoft Azure,
              Office 365, and 24/7 SOC cybersecurity for businesses.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-ivory shadow-md transition-all hover:bg-forest-mid"
              >
                Book Free Assessment
                <ArrowRight className="h-4 w-4 text-gold" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-paper px-7 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-sand"
              >
                Explore Services
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border-warm pt-6 text-xs text-slate-muted">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold" /> Free initial audit
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold" /> 4.9 / 5 Google rating
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold" /> 24/7/365 Help Desk
              </span>
            </div>
          </div>

          <div className="animate-hero-in-delayed lg:col-span-6">
            <HeroVisualStage />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <MarqueeStrip />

      {/* IMPACT METRICS BAR */}
      <section className="w-full border-b border-border-warm bg-paper">
        <div className="grid w-full grid-cols-2 divide-y divide-border-warm sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {IMPACT_METRICS.map((m, idx) => (
            <ScrollReveal key={m.label} delay={idx * 70} className="px-6 py-10 sm:px-10 lg:px-12">
              <div className="font-display text-3xl font-semibold text-forest sm:text-5xl">
                {m.value}
              </div>
              <div className="mt-2 text-sm font-medium text-slate-muted">{m.label}</div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* STATUS QUO VS THE LACOINS WAY */}
      <StatusQuoSection />

      {/* WHO WE SERVE */}
      <section className="w-full px-4 py-20 sm:px-8 md:px-12 lg:px-16 lg:py-28 xl:px-20">
        <ScrollReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              Who We Serve
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Tailored tracks for every goal
            </h2>
          </div>
          <p className="max-w-md text-base text-slate-muted">
            Structured support for students, professionals, startups, and enterprises.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {AUDIENCE_TRACKS.map((track, idx) => (
            <ScrollReveal key={track.id} delay={idx * 80} className="flex">
              <Link
                to={track.ctaHref}
                className="group flex w-full flex-col justify-between rounded-3xl border border-border-warm bg-paper p-8 transition-all hover:-translate-y-0.5 hover:border-forest hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl border border-border-warm bg-ivory p-3">
                      {AUDIENCE_ICONS[track.id]}
                    </div>
                    <span className="rounded-full bg-sand px-3 py-1 font-mono text-[10px] font-medium uppercase text-forest">
                      {track.badge}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-forest">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-muted">{track.summary}</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold text-forest group-hover:text-gold">
                  {track.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* NUMBERED PRACTICE AREAS (01 - 09) */}
      <section className="w-full border-y border-border-warm bg-sand/55 px-4 py-20 sm:px-8 md:px-12 lg:px-16 lg:py-28 xl:px-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              What We Do
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Nine specialized services, end to end
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-border-warm bg-paper p-1.5">
            {[
              { key: 'all', label: 'All (9)' },
              { key: 'it', label: 'IT & Cloud (6)' },
              { key: 'immigration', label: 'Visas & PR (3)' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setPillarFilter(tab.key as 'all' | ServicePillar)}
                className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                  pillarFilter === tab.key
                    ? 'bg-forest text-ivory'
                    : 'text-slate-muted hover:text-forest'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredServices.map((service, idx) => (
            <ScrollReveal key={service.slug} delay={(idx % 3) * 70} className="flex">
              <Link
                to={`/services/${service.slug}`}
                className="group flex w-full flex-col justify-between rounded-3xl border border-border-warm bg-paper p-8 transition-all hover:-translate-y-0.5 hover:border-forest hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-gold">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase ${
                          service.pillar === 'it'
                            ? 'bg-sage text-forest'
                            : 'bg-gold-soft text-forest'
                        }`}
                      >
                        {service.pillar === 'it' ? (
                          <Cpu className="h-3 w-3" />
                        ) : (
                          <Globe2 className="h-3 w-3 text-gold" />
                        )}
                        {service.categoryLabel}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-forest" />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold text-forest group-hover:text-forest-mid">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">{service.tagline}</p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-border-warm pt-4">
                  <span className="font-mono text-[11px] font-medium text-forest/80">
                    {service.highlightBadge}
                  </span>
                  <span className="text-xs font-semibold text-forest group-hover:text-gold">
                    Explore →
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* INTERACTIVE WALKTHROUGH */}
      <WalkthroughShowcase />

      {/* PRICING & OFFERS */}
      <PricingPackagesStrip />

      {/* PATHWAY FINDER */}
      <PathwayFinder />

      {/* CLIENT TESTIMONIALS (Curated 3-card spotlight) */}
      <section className="w-full border-t border-border-warm bg-sand/45 px-4 py-20 sm:px-8 md:px-12 lg:px-16 lg:py-28 xl:px-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              Client Stories
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Rated 4.9 / 5 by clients worldwide
            </h2>
          </div>
          <Link
            to="/reviews"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-gold"
          >
            All {TESTIMONIALS.length} verified reviews <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((t, idx) => (
            <ScrollReveal key={t.name} delay={idx * 90} className="flex">
              <div className="flex w-full flex-col justify-between rounded-3xl border border-border-warm bg-paper p-8 shadow-xs">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-gold">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold" />
                      ))}
                    </div>
                    <span className="rounded-full border border-border-warm bg-ivory px-3 py-1 font-mono text-[10px] font-medium text-forest">
                      {t.category}
                    </span>
                  </div>
                  <p className="mt-6 text-base leading-relaxed text-ink">“{t.quote}”</p>
                </div>
                <div className="mt-6 border-t border-border-warm pt-4 text-sm font-semibold text-forest">
                  {t.name}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* PRACTICAL GUIDES */}
      <section className="w-full border-t border-border-warm bg-paper px-4 py-20 sm:px-8 md:px-12 lg:px-16 lg:py-28 xl:px-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              Practical Guides
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Insights from our advisory teams
            </h2>
          </div>
          <Link
            to="/insights"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-gold"
          >
            Browse all {INSIGHTS.length} guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {INSIGHTS.slice(0, 3).map((post, idx) => (
            <ScrollReveal key={post.id} delay={idx * 90} className="flex">
              <Link
                to="/insights"
                className="group flex w-full flex-col justify-between rounded-3xl border border-border-warm bg-ivory p-8 transition-all hover:border-forest"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-border-warm bg-paper px-3 py-1 font-mono text-[10px] font-semibold uppercase text-forest">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-muted">
                      <Clock className="h-3 w-3" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-forest group-hover:text-forest-mid">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-muted">{post.excerpt}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-forest group-hover:text-gold">
                  Read guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* FAQ + FINAL CTA */}
      <section className="w-full border-t border-border-warm bg-ivory px-4 py-20 sm:px-8 md:px-12 lg:px-16 lg:py-28 xl:px-20">
        <ScrollReveal className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              Common Questions
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Clear answers before you start
            </h2>
            <p className="mt-4 max-w-md text-base text-slate-muted">
              Speak directly with our advisory desks in France or India.
            </p>
            <div className="mt-8 rounded-3xl border border-border-warm bg-forest p-8 text-ivory">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-gold">
                France · India · 24/7 Help Desk
              </div>
              <div className="mt-2 font-display text-2xl font-semibold text-ivory">
                Ready to move forward?
              </div>
              <p className="mt-2 text-sm text-ivory/75">
                Start with a free visa eligibility check or IT security audit.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold text-forest hover:opacity-95"
                >
                  Schedule Consultation <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href="mailto:contact@lacoins.fr"
                  className="inline-flex items-center rounded-full border border-ivory/25 px-5 py-3 font-mono text-xs text-ivory hover:border-gold"
                >
                  contact@lacoins.fr
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
};
