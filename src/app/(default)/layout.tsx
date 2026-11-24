import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Document } from '@/components/layout/Document';
import { defaultLocale } from '@/i18n/locales';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(defaultLocale);

export default function DefaultLayout({ children }: { children: ReactNode }) {
  return <Document locale={defaultLocale}>{children}</Document>;
}
