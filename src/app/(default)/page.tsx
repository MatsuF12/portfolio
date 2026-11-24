import { HomePage } from '@/components/pages/HomePage';
import { defaultLocale } from '@/i18n/locales';

export default function DefaultPage() {
  return <HomePage locale={defaultLocale} />;
}
