import type { CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import type { LogoProps } from './logo.types';

interface VectorLogoProps extends LogoProps {
  readonly symbolId: string;
  readonly label: string;
  readonly viewBox: string;
  readonly paths: readonly string[];
  readonly transform?: string;
  readonly fillRule?: 'nonzero' | 'evenodd';
  /**
   * Multiplier over `--logo-height`. Logos have very different proportions,
   * so equal heights look unequal; this evens out their visual weight.
   */
  readonly opticalScale?: number;
}

export function VectorLogo({
  symbolId,
  label,
  viewBox,
  paths,
  transform,
  fillRule,
  opticalScale = 1,
  asReference = false,
  className,
}: VectorLogoProps) {
  const style: CSSProperties = {
    height: `calc(var(--logo-height, 2rem) * ${opticalScale})`,
  };

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={viewBox}
      fill="currentColor"
      fillRule={fillRule}
      style={style}
      className={cn('w-auto shrink-0', className)}
    >
      {asReference ? (
        <use href={`#${symbolId}`} />
      ) : (
        <g id={symbolId} transform={transform}>
          {paths.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      )}
    </svg>
  );
}
