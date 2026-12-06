import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, CheckCircle2, Clock, Send } from 'lucide-react';
import { SERVICES, OFFICES, CONTACT_CHANNELS } from '../data/lacoinsData';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubpageHero } from '../components/SubpageHero';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') ?? '';

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceSlug, setServiceSlug] = useState(initialService);
  const [officePref, setOfficePref] = useState('France');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) setServiceSlug(initialService);
  }, [initialService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const selectedService = SERVICES.find((s) => s.slug === serviceSlug);

  return (
    <main className="bg-ivory">
      <SubpageHero
        backLink={{ label: 'Home', to: '/' }}
        eyebrow="Contact & Free Assessment"
        title="Speak with our advisory teams in France or India"
        subtitle="Request a free visa eligibility assessment, schedule a cybersecurity audit, or reach our 24/7/365 IT Help Desk directly."
        highlights={[
          { label: 'Customer Service', value: '+33 74 54 75 831' },
          { label: '24/7 IT Help Desk', value: '+33 69 55 23 754' },
          { label: 'Direct Email', value: 'contact@lacoins.fr' },
        ]}
        tags={['France · Drancy 93700', 'India · Khammam 507003']}
      />

      <section className="w-full px-4 py-14 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <ScrollReveal className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Form */}
          <div className="rounded-3xl border border-border-warm bg-paper p-6 shadow-xs sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage text-forest">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold text-forest">
                  Assessment Request Prepared
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-muted">
                  Thank you, <span className="font-semibold text-ink">{firstName}</span>. Your brief
                  {selectedService ? ` for ${selectedService.shortTitle}` : ''} has been logged for our{' '}
                  <span className="font-semibold text-ink">{officePref}</span> desk.
                </p>
                <div className="mx-auto mt-6 max-w-md rounded-2xl border border-border-warm bg-ivory p-4 text-left text-xs text-ink space-y-1.5">
                  <div>
                    <span className="font-semibold">Reply Email:</span> {email}
                  </div>
                  {phone && (
                    <div>
                      <span className="font-semibold">Phone:</span> {phone}
                    </div>
                  )}
                  <div>
                    <span className="font-semibold">Direct Escalation:</span>{' '}
                    <a href="mailto:contact@lacoins.fr" className="text-forest underline">
                      contact@lacoins.fr
                    </a>{' '}
                    / +33 69 55 23 754
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-6 cursor-pointer rounded-full border border-border-warm px-5 py-2 text-xs font-semibold text-forest hover:bg-sand"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-forest">
                    Request a Consultation
                  </h2>
                  <p className="mt-1 text-xs text-slate-muted">
                    Tell us whether you need Immigration &amp; Visa support or IT &amp; Cloud engineering.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-forest">First Name *</label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name"
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-forest">Last Name</label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name"
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-forest">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-forest">Phone (Optional)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+33 / +91 / ..."
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-forest">Practice Area</label>
                    <select
                      value={serviceSlug}
                      onChange={(e) => setServiceSlug(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                    >
                      <option value="">General Inquiry / Not Sure Yet</option>
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.categoryLabel} — {s.shortTitle}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-forest">Preferred Desk</label>
                    <select
                      value={officePref}
                      onChange={(e) => setOfficePref(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                    >
                      <option value="France">France Desk (Europe / EU)</option>
                      <option value="India">India Desk (Global / Khammam)</option>
                      <option value="24/7 IT Help Desk">24/7 IT Help Desk</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-forest">
                    How can we help? *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your target study/work/PR country or your IT team size & migration timeline..."
                    className="mt-1.5 w-full rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-forest-mid"
                >
                  <Send className="h-4 w-4 text-gold" /> Submit Assessment Request
                </button>
              </form>
            )}
          </div>

          {/* Right Channels & Offices */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-border-warm bg-forest p-6 text-ivory">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-gold">
                <Clock className="h-4 w-4" /> Direct Lines
              </div>
              <div className="mt-4 space-y-4">
                {CONTACT_CHANNELS.map((ch) => (
                  <div
                    key={ch.title}
                    className="rounded-xl border border-ivory/15 bg-forest-mid/70 p-4"
                  >
                    <div className="text-sm font-semibold text-ivory">{ch.title}</div>
                    <p className="mt-0.5 text-xs text-ivory/70">{ch.note}</p>
                    <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
                      <a
                        href={`tel:${ch.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 text-gold hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" /> {ch.phone}
                      </a>
                      <a
                        href={`mailto:${ch.email}`}
                        className="inline-flex items-center gap-1.5 text-ivory/90 hover:text-gold"
                      >
                        <Mail className="h-3.5 w-3.5" /> {ch.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {OFFICES.map((office) => (
              <div
                key={office.country}
                className="rounded-2xl border border-border-warm bg-paper p-5"
              >
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase text-gold">
                  <MapPin className="h-3.5 w-3.5" /> {office.country} Office
                </div>
                <div className="mt-1 font-display text-lg font-semibold text-forest">
                  {office.city}
                </div>
                <p className="mt-1 text-sm text-ink">{office.address}</p>
                <p className="mt-1.5 text-xs text-slate-muted">{office.focus}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
};
