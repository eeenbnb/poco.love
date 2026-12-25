import { FC } from "react";
import styles from "./styles.module.scss";

export interface MarqueeProps {
  items: readonly string[];
  repeatCount?: number;
}

/** 斜め帯の無限スクロールマーキー */
export const Marquee: FC<MarqueeProps> = ({ items, repeatCount = 4 }) => {
  const repeated = Array.from({ length: repeatCount }, () => items).flat();

  return (
    <div className={styles.marqueeClip}>
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {repeated.map((word, index) => (
            <span key={`${word}-${index}`} className={styles.item}>
              {word} ●
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
