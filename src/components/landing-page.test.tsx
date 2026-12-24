import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getLandingCopy } from '@/lib/content';

const trackEventMock = vi.fn();

vi.mock('@/lib/telemetry', () => ({
  trackEvent: (...args: unknown[]) => trackEventMock(...args),
}));

import { LandingPage } from './landing-page';

describe('LandingPage', () => {
  it('renders English hero, features, and links to the configured app URL', () => {
    const copy = getLandingCopy('en', 'colorly.dev');
    render(<LandingPage locale="en" copy={copy} appUrl="https://dev.colorly.dev/en/explore" />);

    expect(
      screen.getByRole('heading', { name: /Find, match and mix miniature paints across brands/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Browse every paint, brand by brand/i)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Open app/i })[0]).toHaveAttribute(
      'href',
      'https://dev.colorly.dev/en/explore',
    );
  });

  it('switches install instructions across iOS, Android, and Desktop tabs', async () => {
    const user = userEvent.setup();
    const copy = getLandingCopy('en', 'colorly.dev');
    render(<LandingPage locale="en" copy={copy} appUrl="https://dev.colorly.dev/en/explore" />);

    expect(screen.getByText(/Open the app in Safari/i)).toBeInTheDocument();
    expect(screen.getByText(/visit colorly\.dev in Safari/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Android/i }));
    expect(screen.getByText(/Open in Chrome/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Desktop/i }));
    expect(screen.getByText(/Open in Chrome or Edge/i)).toBeInTheDocument();
  });

  it('expands and collapses FAQ items interactively', async () => {
    const user = userEvent.setup();
    const copy = getLandingCopy('en', 'colorly.dev');
    render(<LandingPage locale="en" copy={copy} appUrl="https://dev.colorly.dev/en/explore" />);

    // First item starts open matching Figma
    expect(screen.getByText(/Not to explore the catalog/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Does it work offline\?/i }));
    expect(
      screen.getByText(/Only for reading your Existences, shopping list and favorites/i),
    ).toBeInTheDocument();
  });

  it('renders the Quick guide with five rows, first open, and #guide nav link in EN and ES', () => {
    const rowIds = ['explore', 'match', 'recipes', 'existences', 'favorites'] as const;

    const enCopy = getLandingCopy('en', 'colorly.dev');
    const { unmount } = render(
      <LandingPage locale="en" copy={enCopy} appUrl="https://dev.colorly.dev/en/explore" />,
    );

    expect(screen.getByRole('link', { name: /^Guide$/i })).toHaveAttribute('href', '#guide');
    expect(document.getElementById('how-it-works')).toBeNull();
    const enSection = screen.getByTestId('guide-section');
    expect(enSection).toHaveAttribute('id', 'guide');
    const enRows = rowIds.map((id) => screen.getByTestId(`guide-row-${id}`) as HTMLDetailsElement);
    expect(enRows).toHaveLength(5);
    expect(enRows[0].open).toBe(true);
    for (const row of enRows.slice(1)) {
      expect(row.open).toBe(false);
    }

    unmount();

    const esCopy = getLandingCopy('es', 'colorly.dev');
    render(<LandingPage locale="es" copy={esCopy} appUrl="https://dev.colorly.dev/es/explore" />);

    expect(screen.getByRole('link', { name: /^Guía$/i })).toHaveAttribute('href', '#guide');
    const esSection = screen.getByTestId('guide-section');
    expect(esSection).toHaveAttribute('id', 'guide');
    const esRows = rowIds.map((id) => screen.getByTestId(`guide-row-${id}`) as HTMLDetailsElement);
    expect(esRows).toHaveLength(5);
    expect(esRows[0].open).toBe(true);
    for (const row of esRows.slice(1)) {
      expect(row.open).toBe(false);
    }
  });

  it('renders all seven features in order with alternating sides and screenshots', () => {
    const copy = getLandingCopy('en', 'colorly.dev');
    render(<LandingPage locale="en" copy={copy} appUrl="https://dev.colorly.dev/en/explore" />);

    expect(copy.features.items.map((item) => item.id)).toEqual([
      'explore',
      'match',
      'wheel',
      'existences',
      'recipes',
      'projects',
      'favorites',
    ]);
    expect(copy.features.items.map((item) => Boolean(item.reverse))).toEqual([
      false,
      true,
      false,
      true,
      false,
      true,
      false,
    ]);
    const expectedTitles = [
      'Browse every paint, brand by brand',
      'Match a color with your camera',
      'Find colors that go together',
      'Know exactly what you own',
      'Save mixes and convert them',
      'Paint a model, step by step',
      'Keep the ones you love close',
    ];
    for (const title of expectedTitles) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    }
    expect(screen.getByAltText('Colorly Color wheel screen on mobile')).toHaveAttribute(
      'src',
      '/images/phone-wheel.png',
    );
    expect(screen.getByAltText('Colorly Projects screen on mobile')).toHaveAttribute(
      'src',
      '/images/phone-projects.png',
    );

    const esCopy = getLandingCopy('es', 'colorly.dev');
    expect(esCopy.features.items.map((item) => item.id)).toEqual([
      'explore',
      'match',
      'wheel',
      'existences',
      'recipes',
      'projects',
      'favorites',
    ]);
    expect(esCopy.features.items.map((item) => Boolean(item.reverse))).toEqual([
      false,
      true,
      false,
      true,
      false,
      true,
      false,
    ]);
  });

  afterEach(() => {
    trackEventMock.mockReset();
    vi.restoreAllMocks();
  });

  it('renders Spanish localization cleanly', () => {
    const copy = getLandingCopy('es', 'colorly.dev');
    render(<LandingPage locale="es" copy={copy} appUrl="https://dev.colorly.dev/es/explore" />);

    expect(
      screen.getByRole('heading', {
        name: /Encuentra, iguala y mezcla pinturas para miniaturas entre marcas/i,
      }),
    ).toBeInTheDocument();
  });

  it('tracks fixed event names on app, install, and contact links', async () => {
    const user = userEvent.setup();
    const preventNav = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest('a')) e.preventDefault();
    };
    document.addEventListener('click', preventNav);
    try {
      const copy = getLandingCopy('en', 'colorly.dev');
      render(<LandingPage locale="en" copy={copy} appUrl="https://dev.colorly.dev/en/explore" />);

      const openAppLinks = screen.getAllByRole('link', { name: /Open app/i });
      await user.click(openAppLinks[0]);
      await user.click(openAppLinks[1]);
      await user.click(openAppLinks[2]);

      const installAppLinks = screen.getAllByRole('link', { name: /Install app/i });
      await user.click(installAppLinks[0]);
      await user.click(installAppLinks[1]);
      await user.click(installAppLinks[2]);

      await user.click(screen.getByRole('link', { name: /^Install$/i }));
      await user.click(screen.getByRole('link', { name: /Open in browser/i }));
      await user.click(screen.getByRole('tab', { name: /Android/i }));
      await user.click(screen.getByRole('tab', { name: /Desktop/i }));
      await user.click(screen.getByRole('tab', { name: /iPhone & iPad/i }));
      await user.click(screen.getByRole('link', { name: /^Contact$/i }));

      expect(trackEventMock).toHaveBeenCalledWith('cta-open-app-nav');
      expect(trackEventMock).toHaveBeenCalledWith('cta-open-app-hero');
      expect(trackEventMock).toHaveBeenCalledWith('cta-open-app-bottom');
      expect(trackEventMock).toHaveBeenCalledWith('cta-install-nav');
      expect(trackEventMock).toHaveBeenCalledWith('cta-install-hero');
      expect(trackEventMock).toHaveBeenCalledWith('cta-open-app-install');
      expect(trackEventMock).toHaveBeenCalledWith('cta-install-bottom');
      expect(trackEventMock).toHaveBeenCalledWith('cta-open-browser-install');
      expect(trackEventMock).toHaveBeenCalledWith('install-tab-ios');
      expect(trackEventMock).toHaveBeenCalledWith('install-tab-android');
      expect(trackEventMock).toHaveBeenCalledWith('install-tab-desktop');
      expect(trackEventMock).toHaveBeenCalledWith('cta-contact');
    } finally {
      document.removeEventListener('click', preventNav);
    }
  });
});
