import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/lacoinsData';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubpageHero } from '../components/SubpageHero';

export const ReviewsPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'visa' | 'it'>('all');

  const filtered = TESTIMONIALS.filter((t) => {
    if (filter === 'all') return true;
    if (filter === 'visa') return t.category.includes('Visa') || t.category.includes('Residency') || t.category.includes('Dual');
    return t.category.includes('IT') || t.category.includes('Dual');
  });

  return (
    <main className="bg-ivory">
      <SubpageHero
        backLink={{ label: 'Home', to: '/' }}
        eyebrow="Client Stories & Impact"
        title="Rated 4.9 / 5 by clients worldwide"
        subtitle="Verified client outcomes across student admissions, permanent residency approvals, enterprise cybersecurity, and cloud migrations."
        highlights={[
          { label: 'Satisfied Clients', value: '1,000+' },
          { label: 'Google Rating', value: '4.9 / 5 (90+ Reviews)' },
          { label: 'Q&As Answered', value: '2.4K+' },
        ]}
        tags={['95% Positive Feedback', '50+ Excellence Recognitions']}
        cta={{ label: 'Book Free Assessment', to: '/contact' }}
      />

      <section className="w-full px-4 py-14 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex gap-1.5 rounded-full border border-border-warm bg-paper p-1.5">
            {[
              { id: 'all', label: 'All Reviews' },
              { id: 'visa', label: 'Immigration & Visa' },
              { id: 'it', label: 'IT & Cloud' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as 'all' | 'visa' | 'it')}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  filter === tab.id ? 'bg-forest text-ivory' : 'text-slate-muted hover:text-forest'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 text-xs text-slate-muted">
            <Award className="h-4 w-4 text-gold" /> 95% positive client feedback score
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <ScrollReveal key={item.name} delay={(idx % 3) * 80} className="flex">
            <div
              className="flex w-full flex-col justify-between rounded-2xl border border-border-warm bg-paper p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="rounded-full bg-ivory px-2.5 py-0.5 font-mono text-[10px] font-medium text-forest border border-border-warm">
                    {item.category}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink">“{item.quote}”</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-3">
                <span className="text-sm font-semibold text-forest">{item.name}</span>
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-muted">
                  <CheckCircle2 className="h-3.5 w-3.5 text-gold" /> Verified Client
                </span>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-forest p-8 text-ivory sm:flex sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ivory">
              Ready to start your own success story?
            </h2>
            <p className="mt-1 text-sm text-ivory/75">
              Speak with a dedicated immigration or cloud advisor today.
            </p>
          </div>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest hover:opacity-95 sm:mt-0"
          >
            Book Free Assessment <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
};
