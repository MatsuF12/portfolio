'use client';

import { useEffect, useState } from 'react';
import { localeInfo, type Locale } from '@/i18n/locales';
import { getRequestLocale } from '@/i18n/requestLocale';
import { cn } from '@/lib/cn';

const SAO_PAULO_TZ = 'America/Sao_Paulo';

function formatSaoPauloClock(htmlLang: string, date: Date): string {
  const time = new Intl.DateTimeFormat(htmlLang, {
    timeZone: SAO_PAULO_TZ,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
  return `${time} BRT`;
}

export function FooterLocalTime({
  label,
  className,
}: {
  readonly label: string;
  readonly className?: string;
}) {
  const htmlLang = localeInfo[getRequestLocale() as Locale].htmlLang;
  const [clock, setClock] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setClock(formatSaoPauloClock(htmlLang, new Date()));
    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, [htmlLang]);

  const dateTime =
    clock === null
      ? undefined
      : new Intl.DateTimeFormat('sv-SE', {
          timeZone: SAO_PAULO_TZ,
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
          .format(new Date())
          .replace(' ', 'T')
          .concat('-03:00');

  return (
    <span
      className={cn(
        'text-label text-ink-muted tracking-[0.08em] uppercase',
        className,
      )}
      suppressHydrationWarning
    >
      <span>{label}</span>
      <span aria-hidden="true"> · </span>
      <time className="tabular-nums" dateTime={dateTime}>
        {clock ?? '--:-- BRT'}
      </time>
    </span>
  );
}
