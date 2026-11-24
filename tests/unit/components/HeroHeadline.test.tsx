import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HeroHeadline } from '@/components/sections/hero/HeroHeadline';

describe('HeroHeadline', () => {
  it('renders each headline line as its own block without merging translations', () => {
    const lines = ['Fast interfaces,', 'and the systems', 'behind them.'] as const;
    render(<HeroHeadline lines={lines} />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    for (const line of lines) {
      expect(screen.getByText(line, { exact: true })).toBeInTheDocument();
    }
    expect(heading.querySelector('.locale-fit')).toBeNull();
  });
});