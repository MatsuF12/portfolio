import type { LogoProps } from './logo.types';
import { workanaPaths, workanaViewBox } from './workana.paths';
import { VectorLogo } from './VectorLogo';

export function WorkanaLogo(props: LogoProps) {
  return (
    <VectorLogo
      symbolId="logo-workana"
      label="Workana"
      viewBox={workanaViewBox}
      paths={workanaPaths}
      fillRule="evenodd"
      opticalScale={1}
      {...props}
    />
  );
}
