import { RING_SCALES, WAVE_RADIUS } from './seigaiha.constants';

interface SeigaihaWaveProps {
  readonly x: number;
  readonly y: number;
}

export function SeigaihaWave({ x, y }: SeigaihaWaveProps) {
  return (
    <g transform={`translate(${x * WAVE_RADIUS} ${y * WAVE_RADIUS})`}>
      {RING_SCALES.map((scale) => (
        <circle key={scale} r={WAVE_RADIUS * scale} />
      ))}
    </g>
  );
}
