import type { Company, CompanyId } from '@/types/company';

export const companies = {
  stefanini: {
    id: 'stefanini',
    name: 'Stefanini Group',
    image: '/experience/stefanini.webp',
  },
  alume: { id: 'alume', name: 'Alume', image: '/experience/alume.webp' },
  'serasa-experian': {
    id: 'serasa-experian',
    name: 'Serasa Experian',
    image: '/experience/serasa-experian.webp',
  },
  'james-tip': {
    id: 'james-tip',
    name: 'James Tip',
    image: '/experience/james-tip.webp',
  },
  workana: {
    id: 'workana',
    name: 'Workana',
    image: '/experience/workana.webp',
  },
} as const satisfies Record<CompanyId, Company>;

export const marqueeCompanyIds = [
  'james-tip',
  'workana',
  'serasa-experian',
  'stefanini',
] as const satisfies readonly CompanyId[];
