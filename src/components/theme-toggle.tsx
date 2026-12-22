'use client';

import { Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { applyTheme, currentTheme, type ThemeMode } from '@/lib/theme';

export function ThemeToggle({ label }: { label: string }) {
  const [mode, setMode] = useState<ThemeMode | null>(null);

  function toggle() {
    const next: ThemeMode = (mode ?? currentTheme()) === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    setMode(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="inline-flex size-8 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted"
    >
      <Moon className="size-[18px] dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-[18px] dark:block" aria-hidden="true" />
    </button>
  );
}
