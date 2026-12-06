import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border-warm rounded-2xl border border-border-warm bg-paper">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-semibold text-forest sm:text-base">{item.q}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-gold transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm leading-relaxed text-slate-muted">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
};
