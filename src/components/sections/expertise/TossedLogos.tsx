import * as icons from 'simple-icons';
import { awsPath } from '@/components/logos/aws.path';
import { tossedLogos } from '@/content/tossedLogos';
import { TossedStage } from './TossedStage.client';

export interface TossedLogo {
  readonly name: string;
  readonly path: string;
  readonly color: string;
}

const LOCAL_PATHS: Readonly<Record<string, string>> = { aws: awsPath };

const LOCAL_COLORS: Readonly<Record<string, string>> = {
  aws: '#FF9900',
};

const logos: readonly TossedLogo[] = tossedLogos.map(({ slug, name }) => {
  const iconName = `si${slug[0].toUpperCase()}${slug.slice(1)}`;
  const icon = icons[iconName as keyof typeof icons];
  const path = LOCAL_PATHS[slug] ?? icon?.path;

  if (!path) throw new Error(`No icon path for "${slug}"`);

  return { name, path, color: brandColor(slug, icon?.hex) };
});

function brandColor(slug: string, hex: string | undefined): string {
  const local = LOCAL_COLORS[slug];
  if (local) return local;
  const normalized = hex?.toLowerCase();
  if (!normalized || normalized === '000000') {
    return slug === 'vercel' ? '#FFFFFF' : '#F5F5F5';
  }
  return `#${normalized}`;
}

export function TossedLogos() {
  return <TossedStage logos={logos} />;
}
