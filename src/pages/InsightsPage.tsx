import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { INSIGHTS } from '../data/lacoinsData';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubpageHero } from '../components/SubpageHero';

export const InsightsPage: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(INSIGHTS[0].id);

  return (
    <main className="bg-ivory">
      <SubpageHero
        backLink={{ label: 'Home', to: '/' }}
        eyebrow="Advisory Guides & Briefings"
        title="Insights on Global Visas & Enterprise Cloud"
        subtitle="Practical playbooks from Lacoins specialists covering study abroad readiness, PR policy timelines, zero-downtime Microsoft 365 migrations, and SME cybersecurity."
        highlights={[
          { label: 'Published Guides', value: `${INSIGHTS.length} Briefings` },
          { label: 'Focus Areas', value: 'Visas · Cloud · Security' },
        ]}
        cta={{ label: 'Ask an Advisor', to: '/contact' }}
      />

      <section className="w-full px-4 py-14 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {INSIGHTS.map((article, idx) => {
            const isExpanded = expandedId === article.id;
            return (
              <ScrollReveal key={article.id} delay={(idx % 2) * 80} className="flex">
              <article
                className="flex w-full flex-col justify-between rounded-2xl border border-border-warm bg-paper p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-sand px-3 py-1 font-mono text-[10px] font-semibold uppercase text-forest">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-muted">
                      <Clock className="h-3 w-3" /> {article.readTime}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-semibold text-forest">
                    {article.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">{article.excerpt}</p>

                  {isExpanded && (
                    <div className="mt-5 rounded-xl border border-border-warm bg-ivory p-4">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-gold">
                        <BookOpen className="h-3.5 w-3.5" /> Key Action Takeaways
                      </div>
                      <ul className="mt-3 space-y-2">
                        {article.takeaways.map((tk) => (
                          <li key={tk} className="flex items-start gap-2 text-xs leading-relaxed text-ink">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                            <span>{tk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border-warm pt-4">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : article.id)}
                    className="cursor-pointer text-xs font-semibold text-forest hover:text-gold"
                  >
                    {isExpanded ? 'Collapse Summary' : 'Read Key Takeaways'}
                  </button>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-gold"
                  >
                    Ask an Advisor <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </main>
  );
};
