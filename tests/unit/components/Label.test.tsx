import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Label } from '@/components/ui/Label';
import { setRequestLocale } from '@/i18n/requestLocale';

describe('Label', () => {
  it('wraps string children with Fit for cross-locale sizing', () => {
    setRequestLocale('en');
    const { container } = render(<Label>Based in</Label>);
    expect(screen.getByText('Based in')).toBeInTheDocument();
    expect(container.querySelector('.locale-fit')).toBeTruthy();
  });

  it('passes non-string children through unchanged', () => {
    render(<Label><span>Custom</span></Label>);
    expect(screen.getByText('Custom')).toBeInTheDocument();
  });
});