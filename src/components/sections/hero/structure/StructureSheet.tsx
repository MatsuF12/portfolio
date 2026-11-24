import type { ComponentBoxes } from '@/hooks/useComponentBoxes';
import styles from './structure.module.css';

export function StructureSheet({ width, height, boxes }: ComponentBoxes) {
  return (
    <div className={styles.sheet} style={{ width, height }}>
      {boxes.map((box) => (
        <div
          key={box.name}
          className={styles.box}
          style={{
            left: box.x,
            top: box.y,
            width: box.width,
            height: box.height,
          }}
        >
          <span className={styles.name}>
            {`<${box.name} /> ${Math.round(box.width)} x ${Math.round(box.height)}`}
          </span>
        </div>
      ))}
    </div>
  );
}
