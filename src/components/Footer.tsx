import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SERVICES, OFFICES } from '../data/lacoinsData';

export const Footer: React.FC = () => {
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  const itServices = SERVICES.filter((s) => s.pillar === 'it');
  const immigrationServices = SERVICES.filter((s) => s.pillar === 'immigration');

  return (
    <footer className="bg-forest text-ivory">
      <div className="w-full px-4 py-14 sm:px-8 md:px-12 lg:px-16 lg:py-16 xl:px-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandMark inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/75">
              Trusted dual-practice advisory combining global Immigration &amp; Visa counseling with
              enterprise Microsoft Azure, Office 365 migration, and 24/7 SOC cybersecurity.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-forest-mid px-3.5 py-1.5 text-xs text-ivory/90">
              <ShieldCheck className="h-4 w-4 text-gold" />
              <span>24/7/365 Help Desk &amp; SOC Monitoring</span>
            </div>
          </div>

          {/* IT & Cloud */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              IT &amp; Cloud Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              {itServices.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="hover:text-gold transition-colors">
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Immigration & Company */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              Immigration &amp; Firm
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              {immigrationServices.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="hover:text-gold transition-colors">
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/immigration-visa" className="hover:text-gold transition-colors">
                  Immigration Hub
                </Link>
              </li>
              <li className="pt-2 border-t border-ivory/10">
                <Link to="/about" className="hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/teams" className="hover:text-gold transition-colors">
                  Our Teams
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-gold transition-colors">
                  Offers &amp; Pricing
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-gold transition-colors">
                  Client Reviews
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-gold transition-colors">
                  Insights &amp; Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Offices & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              Global Offices
            </h3>
            <div className="mt-4 space-y-4 text-sm text-ivory/80">
              {OFFICES.map((office) => (
                <div key={office.country} className="rounded-xl border border-ivory/10 bg-forest-mid/60 p-3.5">
                  <div className="flex items-center gap-1.5 font-semibold text-ivory">
                    <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
                    {office.country} — {office.city}
                  </div>
                  <p className="mt-1 text-xs text-ivory/70">{office.address}</p>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-ivory/85">
                    <a href={`tel:${office.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1 hover:text-gold">
                      <Phone className="h-3 w-3 text-gold" /> {office.phone}
                    </a>
                    <a href={`mailto:${office.email}`} className="inline-flex items-center gap-1 hover:text-gold">
                      <Mail className="h-3 w-3 text-gold" /> {office.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-6 text-xs text-ivory/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Lacoins Organization (lacoins.org). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/contact" className="hover:text-ivory transition-colors">
              Book Consultation
            </Link>
            <button
              type="button"
              onClick={() => {
                setSavedNotice(false);
                setCookieModalOpen(true);
              }}
              className="hover:text-ivory transition-colors cursor-pointer"
            >
              Privacy &amp; Cookie Preferences
            </button>
          </div>
        </div>
      </div>

      {/* Lightweight, respectful cookie preference modal */}
      {cookieModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-border-warm bg-paper p-6 text-ink shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-lg font-semibold text-forest">Privacy &amp; Cookie Preferences</h4>
              <button
                type="button"
                onClick={() => setCookieModalOpen(false)}
                className="rounded-lg p-1 text-slate-muted hover:bg-sand"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-muted">
              Essential cookies keep navigation and assessment forms working securely. Optional analytics help us
              understand which visa and IT guides are most useful.
            </p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-border-warm bg-ivory p-3">
                <div>
                  <div className="text-sm font-medium text-forest">Essential Cookies</div>
                  <div className="text-xs text-slate-muted">Always active for site reliability</div>
                </div>
                <span className="font-mono text-[11px] font-medium text-forest">ACTIVE</span>
              </div>
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border-warm bg-ivory p-3">
                <div>
                  <div className="text-sm font-medium text-forest">Analytical Cookies</div>
                  <div className="text-xs text-slate-muted">Anonymous aggregate traffic insights</div>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="h-4 w-4 accent-forest"
                />
              </label>
            </div>
            {savedNotice && (
              <p className="mt-3 text-xs font-medium text-forest">Preferences updated for this browser session.</p>
            )}
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setAnalyticsEnabled(false);
                  setSavedNotice(true);
                }}
                className="rounded-full border border-border-warm px-4 py-2 text-xs font-semibold text-forest hover:bg-sand"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => {
                  setSavedNotice(true);
                  setTimeout(() => setCookieModalOpen(false), 600);
                }}
                className="rounded-full bg-forest px-4 py-2 text-xs font-semibold text-ivory hover:bg-forest-mid"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
