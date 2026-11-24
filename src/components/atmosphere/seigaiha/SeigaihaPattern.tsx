import { cn } from '@/lib/cn';
import { WAVE_CENTERS, WAVE_RADIUS } from './seigaiha.constants';
import { SeigaihaWave } from './SeigaihaWave';
import styles from './seigaiha.module.css';

const TILE_ID = 'seigaiha-tile';

export function SeigaihaPattern({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={cn(styles.pattern, className)}>
      <defs>
        <pattern
          id={TILE_ID}
          width={WAVE_RADIUS * 2}
          height={WAVE_RADIUS}
          patternUnits="userSpaceOnUse"
        >
          {WAVE_CENTERS.map(([x, y]) => (
            <SeigaihaWave key={`${x}:${y}`} x={x} y={y} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${TILE_ID})`} />
    </svg>
  );
}
