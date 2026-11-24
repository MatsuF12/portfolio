import { cn } from '@/lib/cn';
import { WAVE_CENTERS, WAVE_RADIUS } from './seigaiha.constants';
import { SeigaihaWave } from './SeigaihaWave';
import styles from './seigaiha.module.css';

interface SeigaihaPatternProps {
  readonly className?: string;
  /** Pattern id, unique per document. Other svgs can paint with `url(#id)`. */
  readonly tileId?: string;
}

export function SeigaihaPattern({
  className,
  tileId = 'seigaiha-tile',
}: SeigaihaPatternProps) {
  return (
    <svg aria-hidden="true" className={cn(styles.pattern, className)}>
      <defs>
        <pattern
          id={tileId}
          width={WAVE_RADIUS * 2}
          height={WAVE_RADIUS}
          patternUnits="userSpaceOnUse"
        >
          {WAVE_CENTERS.map(([x, y]) => (
            <SeigaihaWave key={`${x}:${y}`} x={x} y={y} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${tileId})`} />
    </svg>
  );
}
