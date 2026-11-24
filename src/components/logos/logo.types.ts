export interface LogoProps {
  readonly className?: string;
  /**
   * Draw the logo with `<use>` pointing at an instance already on the page,
   * instead of repeating its path data. Used by the marquee clone.
   */
  readonly asReference?: boolean;
}
