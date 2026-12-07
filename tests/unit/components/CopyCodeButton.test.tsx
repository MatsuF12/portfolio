import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CopyCodeButton } from '@/components/ui/CopyCodeButton.client';

describe('CopyCodeButton', () => {
  it('copies the command and flips to the copied label', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.spyOn(window.navigator.clipboard, 'writeText').mockImplementation(
      writeText,
    );

    render(
      <CopyCodeButton
        text="git clone https://github.com/MatsuF12/skill-explanation-in-video.git"
        copyLabel="Copy"
        copiedLabel="Copied"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));

    await vi.waitFor(() => {
      expect(
        screen.getByRole('button', { name: 'Copied' }),
      ).toBeInTheDocument();
    });
    expect(writeText).toHaveBeenCalledWith(
      'git clone https://github.com/MatsuF12/skill-explanation-in-video.git',
    );
  });
});
