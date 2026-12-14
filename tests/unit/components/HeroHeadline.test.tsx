import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HeroHeadline } from '@/components/sections/hero/HeroHeadline';

describe('HeroHeadline', () => {
  it('renders each headline line as its own block without merging translations', () => {
    const lines = [
      'Fast interfaces,',
      'and the systems',
      'behind them.',
    ] as const;
    render(<HeroHeadline lines={lines} />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    const normalized =
      heading.textContent
        ?.replace(/\u00A0/g, ' ')
        .replace(/\s+/g, ' ')
        .trim() ?? '';
    for (const line of lines) {
      expect(normalized).toContain(line);
    }
    expect(heading.querySelector('.locale-fit')).toBeNull();
  });

  it('includes the screen-reader-only prefix in the H1 without changing the visible lines', () => {
    const lines = [
      'Fast interfaces,',
      'and the systems',
      'behind them.',
    ] as const;
    render(
      <HeroHeadline
        lines={lines}
        prefix="Fabio Matsumoto — Senior Full-Stack Engineer in São Paulo"
      />,
    );

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.textContent).toContain('Fabio Matsumoto');
    expect(heading.textContent).toContain('Senior Full-Stack Engineer');
    expect(heading.querySelector('.sr-only')?.textContent).toContain(
      'Fabio Matsumoto',
    );
  });
});
