import type { LogoProps } from './logo.types';
import {
  experianPaths,
  experianTransform,
  experianViewBox,
} from './experian.paths';
import { VectorLogo } from './VectorLogo';

export function ExperianLogo(props: LogoProps) {
  return (
    <VectorLogo
      symbolId="logo-experian"
      label="Experian"
      viewBox={experianViewBox}
      paths={experianPaths}
      transform={experianTransform}
      opticalScale={1.7}
      {...props}
    />
  );
}
