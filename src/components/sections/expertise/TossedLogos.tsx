import * as icons from 'simple-icons';
import { awsPath } from '@/components/logos/aws.path';
import { tossedLogos } from '@/content/tossedLogos';
import { TossedStage } from './TossedStage.client';

export interface TossedLogo {
  readonly name: string;
  readonly path: string;
}

/** Marks that simple-icons does not ship. */
const LOCAL_PATHS: Readonly<Record<string, string>> = { aws: awsPath };

const logos: readonly TossedLogo[] = tossedLogos.map(({ slug, name }) => {
  const iconName = `si${slug[0].toUpperCase()}${slug.slice(1)}`;
  const path = LOCAL_PATHS[slug] ?? icons[iconName as keyof typeof icons]?.path;

  if (!path) throw new Error(`No icon path for "${slug}"`);

  return { name, path };
});

export function TossedLogos() {
  return <TossedStage logos={logos} />;
}
