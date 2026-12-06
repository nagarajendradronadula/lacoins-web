import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, GraduationCap, Briefcase, Server, Building2 } from 'lucide-react';
import { AUDIENCE_TRACKS, SERVICES } from '../data/lacoinsData';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubpageHero } from '../components/SubpageHero';

const AUDIENCE_SERVICE_MAP: Record<string, string[]> = {
  students: ['student-visa', 'work-visa', 'pr-visa'],
  professionals: ['work-visa', 'pr-visa', 'student-visa'],
  smes: ['computer-maintenance', 'office-365-migration', 'outsourcing', 'it-consulting'],
  enterprises: ['cybersecurity', 'microsoft-azure', 'outsourcing', 'it-consulting'],
};

const ICONS: Record<string, React.ReactNode> = {
  students: <GraduationCap className="h-6 w-6 text-gold" />,
  professionals: <Briefcase className="h-6 w-6 text-gold" />,
  smes: <Server className="h-6 w-6 text-forest" />,
  enterprises: <Building2 className="h-6 w-6 text-forest" />,
};

export const WhoWeServePage: React.FC = () => {
  const { audience } = useParams<{ audience?: string }>();
  const activeTrack = AUDIENCE_TRACKS.find((t) => t.id === audience) ?? AUDIENCE_TRACKS[0];
  const recommendedSlugs = AUDIENCE_SERVICE_MAP[activeTrack.id] ?? [];
  const recommendedServices = SERVICES.filter((s) => recommendedSlugs.includes(s.slug));

  return (
    <main className="w-full bg-ivory">
      <SubpageHero
        backLink={{ label: 'Home', to: '/' }}
        eyebrow={`Who We Serve · ${activeTrack.badge}`}
        title={`Tailored Solutions for ${activeTrack.title}`}
        subtitle={activeTrack.summary}
        highlights={[
          { label: 'Active Track', value: activeTrack.title },
          { label: 'Matched Services', value: `${recommendedServices.length} Practices` },
          { label: 'Initial Audit', value: 'Complimentary' },
        ]}
        cta={{
          label: 'Book Consultation',
          to: `/contact?service=${recommendedServices[0]?.slug ?? ''}`,
        }}
        controls={
          <div className="flex flex-wrap gap-2">
            {AUDIENCE_TRACKS.map((track) => {
              const isActive = track.id === activeTrack.id;
              return (
                <Link
                  key={track.id}
                  to={`/who-we-serve/${track.id}`}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-gold text-forest'
                      : 'border border-ivory/20 bg-forest-mid/60 text-ivory/85 hover:border-gold'
                  }`}
                >
                  {track.title}
                </Link>
              );
            })}
          </div>
        }
      />

      {/* Active Audience Detail */}
      <section className="w-full px-4 py-16 sm:px-8 md:px-12 lg:px-16 lg:py-20 xl:px-20">
        <ScrollReveal>
        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-border-warm bg-paper p-8 shadow-sm lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-border-warm bg-ivory p-3">
                {ICONS[activeTrack.id]}
              </div>
              <span className="rounded-full bg-sand px-3 py-1 font-mono text-[10px] font-semibold uppercase text-forest">
                {activeTrack.badge}
              </span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-semibold text-forest sm:text-4xl">
              {activeTrack.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-muted">{activeTrack.summary}</p>

            <div className="mt-7 space-y-3">
              {activeTrack.outcomes.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border-warm bg-ivory p-6 lg:col-span-5">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
                Recommended Engagement
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-forest">
                Start with a free assessment
              </h3>
              <p className="mt-2 text-sm text-slate-muted">
                Speak with a specialist in France or India to receive a written roadmap tailored to
                your timeline.
              </p>
            </div>
            <Link
              to={`/contact?service=${recommendedServices[0]?.slug ?? ''}`}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory hover:bg-forest-mid"
            >
              Book Consultation <ArrowRight className="h-4 w-4 text-gold" />
            </Link>
          </div>
        </div>
        </ScrollReveal>

        {/* Recommended Services */}
        <h3 className="mt-14 font-display text-2xl font-semibold text-forest">
          Recommended Services for {activeTrack.title}
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recommendedServices.map((srv) => (
            <Link
              key={srv.slug}
              to={`/services/${srv.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-border-warm bg-paper p-6 transition-all hover:border-forest"
            >
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase text-gold">
                  {srv.highlightBadge}
                </span>
                <h4 className="mt-3 font-display text-xl font-semibold text-forest">
                  {srv.title}
                </h4>
                <p className="mt-2 text-sm text-slate-muted">{srv.tagline}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-forest group-hover:text-gold">
                Explore service <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};
