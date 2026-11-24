import type { LogoProps } from './logo.types';
import { jamestipPaths, jamestipViewBox } from './jamestip.paths';
import { VectorLogo } from './VectorLogo';

export function JamesTipLogo(props: LogoProps) {
  return (
    <VectorLogo
      symbolId="logo-jamestip"
      label="James Tip"
      viewBox={jamestipViewBox}
      paths={jamestipPaths}
      fillRule="evenodd"
      opticalScale={2}
      {...props}
    />
  );
}
