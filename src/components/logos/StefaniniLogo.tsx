import type { LogoProps } from './logo.types';
import { stefaniniPaths, stefaniniViewBox } from './stefanini.paths';
import { VectorLogo } from './VectorLogo';

export function StefaniniLogo(props: LogoProps) {
  return (
    <VectorLogo
      symbolId="logo-stefanini"
      label="Stefanini"
      viewBox={stefaniniViewBox}
      paths={stefaniniPaths}
      opticalScale={1.5}
      {...props}
    />
  );
}
