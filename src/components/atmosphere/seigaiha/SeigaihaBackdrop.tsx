import { FULL_PAGE_SEIGAIHA } from '@/config/atmosphere';
import { SeigaihaPattern } from './SeigaihaPattern';
import styles from './seigaiha.module.css';

/** Viewport-fixed waves behind the whole site (gated by `FULL_PAGE_SEIGAIHA`). */
export function SeigaihaBackdrop() {
  if (!FULL_PAGE_SEIGAIHA) return null;
  return (
    <>
      <SeigaihaPattern className={styles.patternFullPage} />
      <div aria-hidden className={styles.patternVeil} />
    </>
  );
}