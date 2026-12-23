import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { getLandingCopy } from '@/lib/content';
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
    expect(screen.getByText(/No\. You can explore the catalog/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Does it work offline\?/i }));
    expect(screen.getByText(/caches the app shell/i)).toBeInTheDocument();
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
});
