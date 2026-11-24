import { FULL_PAGE_SEIGAIHA } from '@/config/atmosphere';
import { cn } from '@/lib/cn';
import styles from './atmosphere.module.css';
import { SeigaihaPattern } from './seigaiha/SeigaihaPattern';

/** Defined once by `AtmosphereBackdrop`; every fill paints with it. */
const FIXED_TILE_ID = 'seigaiha-tile-fixed';

interface AtmosphereFillProps {
  /** The host is itself fixed (the header), so no clip-path is needed. */
  readonly inFixedHost?: boolean;
}

/**
 * A copy of the fixed atmosphere for one opaque surface. The host needs the
 * `atmosphere-surface` class: its clip-path keeps the copy inside the box.
 */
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

/**
 * The page-wide layer behind everything, shown wherever no surface covers it
 * (the hero in full-page mode). It also defines the tile the fills reference.
 */
export function AtmosphereBackdrop() {
  if (!FULL_PAGE_SEIGAIHA) return null;

  return (
    <div aria-hidden="true" className={styles.fill}>
      <SeigaihaPattern tileId={FIXED_TILE_ID} className={styles.waves} />
    </div>
  );
}
