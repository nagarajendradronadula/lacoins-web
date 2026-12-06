import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowUpRight, Shield, Globe2, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SERVICES, AUDIENCE_TRACKS } from '../data/lacoinsData';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'services' | 'audience' | 'company' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const itServices = SERVICES.filter((s) => s.pillar === 'it');
  const immigrationServices = SERVICES.filter((s) => s.pillar === 'immigration');

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-border-warm/80 bg-ivory/92 backdrop-blur-md"
    >
      {/* Top micro-bar */}
      <div className="hidden border-b border-border-warm/60 bg-forest text-ivory/90 lg:block">
        <div className="flex w-full items-center justify-between px-4 py-1.5 text-xs sm:px-8 md:px-12 lg:px-16 xl:px-20">
          <div className="flex items-center gap-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-gold">
              France · India · Global
            </span>
            <span className="text-ivory/75">
              Immigration &amp; Visa Advisory + Enterprise IT &amp; Cloud Consulting
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono text-[11px]">
            <a href="tel:+33695523754" className="inline-flex items-center gap-1.5 hover:text-gold transition-colors">
              <Phone className="h-3 w-3 text-gold" />
              24/7 Help Desk: +33 69 55 23 754
            </a>
            <a href="mailto:contact@lacoins.fr" className="hover:text-gold transition-colors">
              contact@lacoins.fr
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="flex w-full items-center justify-between px-4 py-3.5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <Link to="/" aria-label="Lacoins Organization Home" className="focus:outline-none">
          <BrandMark showCaption={false} />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'services' ? null : 'services')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                activeMenu === 'services'
                  ? 'bg-sand text-forest'
                  : 'text-ink/85 hover:bg-sand/70 hover:text-forest'
              }`}
              aria-expanded={activeMenu === 'services'}
            >
              Practice Areas
              <ChevronDown
                className={`h-4 w-4 transition-transform ${activeMenu === 'services' ? 'rotate-180' : ''}`}
              />
            </button>

            {activeMenu === 'services' && (
              <div className="absolute left-0 top-full mt-2 w-[660px] rounded-2xl border border-border-warm bg-paper p-6 shadow-xl">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="mb-3 flex items-center gap-2 border-b border-border-warm pb-2">
                      <Shield className="h-4 w-4 text-forest" />
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-forest">
                        IT &amp; Cloud Solutions
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {itServices.map((s) => (
                        <li key={s.slug}>
                          <Link
                            to={`/services/${s.slug}`}
                            className="block rounded-lg px-3 py-2 transition-colors hover:bg-sage/60"
                          >
                            <div className="text-sm font-medium text-forest">{s.shortTitle}</div>
                            <div className="text-xs text-slate-muted line-clamp-1">{s.tagline}</div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-3 flex items-center justify-between border-b border-border-warm pb-2">
                      <div className="flex items-center gap-2">
                        <Globe2 className="h-4 w-4 text-gold" />
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-forest">
                          Immigration &amp; Visa
                        </span>
                      </div>
                      <Link
                        to="/immigration-visa"
                        className="text-[11px] font-semibold text-gold hover:underline"
                      >
                        Hub →
                      </Link>
                    </div>
                    <ul className="space-y-1">
                      {immigrationServices.map((s) => (
                        <li key={s.slug}>
                          <Link
                            to={`/services/${s.slug}`}
                            className="block rounded-lg px-3 py-2 transition-colors hover:bg-gold-soft/70"
                          >
                            <div className="text-sm font-medium text-forest">{s.shortTitle}</div>
                            <div className="text-xs text-slate-muted line-clamp-1">{s.tagline}</div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 rounded-xl border border-border-warm bg-ivory p-3.5">
                      <div className="text-xs font-semibold text-forest">Explore all offerings</div>
                      <p className="mt-1 text-xs text-slate-muted">
                        Browse our full 9-service catalog and transparent packages.
                      </p>
                      <div className="mt-2 flex items-center gap-4">
                        <Link
                          to="/services"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-gold"
                        >
                          All Services <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          to="/offers"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-gold"
                        >
                          Our Offers <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'audience' ? null : 'audience')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                activeMenu === 'audience'
                  ? 'bg-sand text-forest'
                  : 'text-ink/85 hover:bg-sand/70 hover:text-forest'
              }`}
              aria-expanded={activeMenu === 'audience'}
            >
              Who We Serve
              <ChevronDown
                className={`h-4 w-4 transition-transform ${activeMenu === 'audience' ? 'rotate-180' : ''}`}
              />
            </button>

            {activeMenu === 'audience' && (
              <div className="absolute left-0 top-full mt-2 w-[380px] rounded-2xl border border-border-warm bg-paper p-3 shadow-xl">
                {AUDIENCE_TRACKS.map((track) => (
                  <Link
                    key={track.id}
                    to={`/who-we-serve/${track.id}`}
                    className="block rounded-xl p-3 transition-colors hover:bg-sage/60"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-forest">{track.title}</span>
                      <span className="rounded-full bg-sand px-2 py-0.5 font-mono text-[10px] text-forest">
                        {track.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-muted line-clamp-2">{track.summary}</p>
                  </Link>
                ))}
                <div className="mt-1 border-t border-border-warm px-3 pt-2.5 pb-1">
                  <Link
                    to="/who-we-serve"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-gold"
                  >
                    Compare all pathways <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/offers"
            className="rounded-lg px-3 py-2 text-sm font-medium text-ink/85 transition-colors hover:bg-sand/70 hover:text-forest"
          >
            Offers
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveMenu(activeMenu === 'company' ? null : 'company')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                activeMenu === 'company'
                  ? 'bg-sand text-forest'
                  : 'text-ink/85 hover:bg-sand/70 hover:text-forest'
              }`}
              aria-expanded={activeMenu === 'company'}
            >
              Company
              <ChevronDown
                className={`h-4 w-4 transition-transform ${activeMenu === 'company' ? 'rotate-180' : ''}`}
              />
            </button>

            {activeMenu === 'company' && (
              <div className="absolute left-0 top-full mt-2 w-[260px] rounded-2xl border border-border-warm bg-paper p-2.5 shadow-xl">
                {[
                  { to: '/about', title: 'About Us', sub: 'Our dual-practice mission & story' },
                  { to: '/teams', title: 'Our Teams', sub: 'Specialists across France & India' },
                  { to: '/reviews', title: 'Customer Reviews', sub: '4.9/5 verified client outcomes' },
                  { to: '/insights', title: 'Blogs & Insights', sub: 'Visa & cloud guides' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-sage/60"
                  >
                    <div className="text-sm font-semibold text-forest">{link.title}</div>
                    <div className="text-xs text-slate-muted">{link.sub}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/reviews"
            className="rounded-lg px-3 py-2 text-sm font-medium text-ink/85 transition-colors hover:bg-sand/70 hover:text-forest"
          >
            Reviews
          </Link>
          <Link
            to="/insights"
            className="rounded-lg px-3 py-2 text-sm font-medium text-ink/85 transition-colors hover:bg-sand/70 hover:text-forest"
          >
            Insights
          </Link>
          <Link
            to="/contact"
            className="rounded-lg px-3 py-2 text-sm font-medium text-ink/85 transition-colors hover:bg-sand/70 hover:text-forest"
          >
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm transition-all hover:bg-forest-mid hover:shadow"
          >
            Free Assessment
            <ArrowUpRight className="h-4 w-4 text-gold" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg border border-border-warm bg-paper p-2 text-forest lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-border-warm bg-paper px-4 py-5 lg:hidden">
          <div className="space-y-4">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-muted">
                IT &amp; Cloud Solutions
              </div>
              <div className="mt-2 grid grid-cols-1 gap-1">
                {itServices.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-forest hover:bg-sage/60"
                  >
                    {s.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-muted">
                Immigration &amp; Visa
              </div>
              <div className="mt-2 grid grid-cols-1 gap-1">
                <Link
                  to="/immigration-visa"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-forest hover:bg-gold-soft/70"
                >
                  Immigration &amp; Visa Hub
                </Link>
                {immigrationServices.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-forest hover:bg-gold-soft/70"
                  >
                    {s.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-border-warm pt-3">
              <Link to="/services" className="rounded-lg bg-ivory px-3 py-2 text-sm font-medium text-forest">
                All Services
              </Link>
              <Link to="/who-we-serve" className="rounded-lg bg-ivory px-3 py-2 text-sm font-medium text-forest">
                Who We Serve
              </Link>
              <Link to="/offers" className="rounded-lg bg-ivory px-3 py-2 text-sm font-medium text-forest">
                Our Offers
              </Link>
              <Link to="/about" className="rounded-lg bg-ivory px-3 py-2 text-sm font-medium text-forest">
                About Us
              </Link>
              <Link to="/teams" className="rounded-lg bg-ivory px-3 py-2 text-sm font-medium text-forest">
                Our Teams
              </Link>
              <Link to="/reviews" className="rounded-lg bg-ivory px-3 py-2 text-sm font-medium text-forest">
                Reviews
              </Link>
              <Link to="/insights" className="rounded-lg bg-ivory px-3 py-2 text-sm font-medium text-forest">
                Insights
              </Link>
              <Link to="/contact" className="rounded-lg bg-ivory px-3 py-2 text-sm font-medium text-forest">
                Contact
              </Link>
            </div>

            <Link
              to="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory"
            >
              Book Free Assessment <ArrowUpRight className="h-4 w-4 text-gold" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
