import { BookOpen, Camera, ChevronDown, Compass, Heart, Package } from 'lucide-react';
import type { GuideRowItem, LandingCopy } from '@/lib/content';

function GuideIcon({ icon }: { icon: GuideRowItem['icon'] }) {
  switch (icon) {
    case 'camera':
      return <Camera className="size-5 text-foreground" aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className="size-5 text-foreground" aria-hidden="true" />;
    case 'package':
      return <Package className="size-5 text-foreground" aria-hidden="true" />;
    case 'heart':
      return <Heart className="size-5 text-foreground" aria-hidden="true" />;
    default:
      return <Compass className="size-5 text-foreground" aria-hidden="true" />;
  }
}

export function QuickGuideSection({ copy }: { copy: LandingCopy['guide'] }) {
  return (
    <section
      id="guide"
      data-testid="guide-section"
      className="bg-muted px-5 py-16 md:px-20 md:py-24"
    >
      <div className="mx-auto flex max-w-[720px] flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-xs font-semibold tracking-[0.08em] text-muted-foreground">
            {copy.eyebrow}
          </p>
          <h2 className="text-[32px] leading-tight font-semibold tracking-[-0.02em] text-foreground md:text-[40px]">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            {copy.intro}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {copy.items.map((item, idx) => (
            <details
              key={item.id}
              open={idx === 0}
              data-testid={`guide-row-${item.id}`}
              className="group rounded-2xl border border-border bg-card"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3.5 rounded-2xl px-4 py-3.5 text-left transition-colors hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-card group-open:rounded-b-none sm:px-5 [&::-webkit-details-marker]:hidden marker:content-none">
                <span className="flex min-w-0 flex-1 items-center gap-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary">
                    <GuideIcon icon={item.icon} />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-base font-semibold tracking-[-0.01em] text-foreground">
                      {item.name}
                    </span>
                    <span className="text-sm text-muted-foreground">{item.tagline}</span>
                  </span>
                </span>
                <ChevronDown
                  className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>

              <div className="border-t border-border px-4 pt-3.5 pb-4 sm:px-5">
                <ul className="flex flex-col gap-3">
                  {item.tasks.map((task) => (
                    <li key={task.name} className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-foreground">{task.name}</span>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {task.description}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground">{copy.closing}</p>
      </div>
    </section>
  );
}
