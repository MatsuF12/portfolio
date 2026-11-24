import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Fit } from '@/components/ui/Fit';
import { setRequestLocale } from '@/i18n/requestLocale';

describe('Fit', () => {
  it('renders plain text when there are no alternate locale variants', () => {
    setRequestLocale('en');
    const { container } = render(<Fit>Unknown copy</Fit>);
    expect(screen.getByText('Unknown copy')).toBeInTheDocument();
    expect(container.querySelector('.locale-fit')).toBeNull();
  });

  it('honours explicit variants and drops duplicates', () => {
    setRequestLocale('en');
    const { container } = render(
      <Fit variants={['A', 'A', 'Longer option']}>Short</Fit>,
    );
    expect(screen.getByText('Short')).toBeInTheDocument();
    expect(container.querySelector('.locale-fit')).toBeTruthy();
  });

  it('renders a locale-fit wrapper with invisible sibling variants for known copy', () => {
    setRequestLocale('en');
    const { container } = render(<Fit>Fast interfaces,</Fit>);
    expect(container.querySelector('.locale-fit')).toBeTruthy();
    expect(screen.getByText('Fast interfaces,')).toBeInTheDocument();
  });
});