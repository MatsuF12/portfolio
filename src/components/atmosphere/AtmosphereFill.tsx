import { FULL_PAGE_SEIGAIHA } from '@/config/atmosphere';
import { cn } from '@/lib/cn';
import styles from './atmosphere.module.css';
import { SeigaihaPattern } from './seigaiha/SeigaihaPattern';

export function AtmosphereFill({ inFixedHost = false }: AtmosphereFillProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(styles.fill, inFixedHost && styles.inFixedHost)}
    >
      {FULL_PAGE_SEIGAIHA && (
        <svg className={styles.waves}>
          <rect width="100%" height="100%" fill={`url(#${FIXED_TILE_ID})`} />
        </svg>
      )}
    </div>
  );
}

export function AtmosphereBackdrop() {
  if (!FULL_PAGE_SEIGAIHA) return null;

  return (
    <div aria-hidden="true" className={styles.fill}>
      <SeigaihaPattern tileId={FIXED_TILE_ID} className={styles.waves} />
    </div>
  );
}

interface AtmosphereFillProps {
  readonly inFixedHost?: boolean;
}

const FIXED_TILE_ID = 'seigaiha-tile-fixed';
