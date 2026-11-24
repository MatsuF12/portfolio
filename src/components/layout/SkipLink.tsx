import { getContent } from '@/i18n/getContent';

export function SkipLink() {
  const { ui } = getContent();

  return (
    <a
      href="#main"
      className="bg-ink text-canvas sr-only z-50 px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
    >
      {ui.skipToContent}
    </a>
  );
}
