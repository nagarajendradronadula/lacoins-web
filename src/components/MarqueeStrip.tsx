import React from 'react';

const MARQUEE_ITEMS = [
  'Microsoft Azure',
  'Microsoft Entra ID',
  'Office 365 Migration',
  '24/7 SOC Monitoring',
  'Managed EDR / XDR',
  'Next-Gen Firewalls',
  'GDPR · ISO 27001 · DORA',
  'Student Visas',
  'Express Entry & PR',
  'Work Permits',
  'USA · UK · Canada',
  'Australia · France · Germany',
  '99.9% Uptime SLA',
  '< 2 Min Help Desk',
];

export const MarqueeStrip: React.FC = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Capabilities and global coverage"
      className="w-full overflow-hidden border-y border-border-warm bg-forest py-3.5 text-ivory"
    >
      <div className="animate-marquee items-center gap-8">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ivory/90">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
};
