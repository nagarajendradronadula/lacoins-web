import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PricingPackagesStrip } from '../components/PricingPackagesStrip';
import { PathwayFinder } from '../components/PathwayFinder';
import { SubpageHero } from '../components/SubpageHero';

export const OffersPage: React.FC = () => {
  return (
    <main className="w-full bg-ivory">
      <SubpageHero
        backLink={{ label: 'Home', to: '/' }}
        eyebrow="Our Offers & Packages"
        title="Predictable IT plans & transparent visa milestones"
        subtitle="From €29.90/workstation/month computer maintenance and fixed-scope Microsoft 365 migrations to free initial security and visa eligibility audits."
        highlights={[
          { label: 'Workstation Care', value: 'From €29.90 / mo' },
          { label: 'Initial Diagnostic', value: 'Free Audit' },
          { label: 'Managed Uptime SLA', value: '99.9%' },
        ]}
        tags={['Zero Hidden Fees', 'Weekend Cloud Cutover', 'Dedicated Case Manager']}
        cta={{ label: 'Request Custom Quote', to: '/contact' }}
      />

      <PricingPackagesStrip />
      <PathwayFinder />

      <section className="w-full border-t border-border-warm bg-paper px-4 py-14 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-forest p-8 text-ivory sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ivory">
              Need a custom enterprise or multi-applicant quote?
            </h2>
            <p className="mt-1 text-sm text-ivory/75">
              Share your workstation count or visa destination and receive a written plan within 24 hours.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold text-forest"
          >
            Request Custom Proposal <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
};
