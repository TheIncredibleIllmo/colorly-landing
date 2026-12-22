'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { LandingCopy } from '@/lib/content';

export function FaqSection({ copy }: { copy: LandingCopy['faq'] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-muted px-5 py-16 md:px-20 md:py-24">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-10">
        <div className="flex w-full flex-col items-center gap-3 text-center">
          <p className="text-xs font-semibold tracking-[0.08em] text-muted-foreground">
            {copy.eyebrow}
          </p>
          <h2 className="text-[32px] leading-tight font-semibold tracking-[-0.02em] text-foreground md:text-[40px]">
            {copy.title}
          </h2>
        </div>

        <div className="w-full max-w-[760px] rounded-2xl border border-border bg-card px-6 py-2">
          {copy.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const isLast = idx === copy.items.length - 1;
            return (
              <div
                key={item.question}
                className={isLast ? '' : 'border-b border-border'}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-3 text-left text-sm font-medium text-foreground"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`size-4 shrink-0 text-muted-foreground transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-3.5 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
