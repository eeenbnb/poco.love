import { FC, useEffect, useState } from "react";
import styles from "./styles.module.scss";

export interface UdnHeroImage {
  src: string;
  alt?: string;
}

export interface UdnHeroProps {
  images: readonly UdnHeroImage[];
  romaji?: string;
  intervalMs?: number;
  id?: string;
}

/** キャラクター立ち絵をクロスフェード表示するヒーローセクション */
export const UdnHero: FC<UdnHeroProps> = ({
  images,
  romaji = "UDON NO NIKOMI",
  intervalMs = 2000,
  id = "top",
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [images.length, intervalMs]);

  return (
    <header className={styles.hero} id={id}>
      <div className={styles.heroGrid}>
        <div className={styles.titleBlock}>
          <h1 className={styles.title}>
            うどん<span className={styles.no}>の</span>
            <br className={styles.titleBreak} />
            にこみ
          </h1>
          <p className={styles.romaji}>{romaji}</p>
        </div>

        <div className={styles.stage}>
          <div className={styles.ring} aria-hidden="true" />
          <div className={styles.disc} aria-hidden="true" />
          <svg className={styles.steam} viewBox="0 0 180 90" aria-hidden="true">
            <path
              className={styles.steamPath}
              d="M35 84c-12-14 12-22 0-38S24 18 36 4"
            />
            <path
              className={styles.steamPath}
              d="M90 86c-12-14 12-22 0-38S79 20 91 6"
            />
            <path
              className={styles.steamPath}
              d="M145 84c-12-14 12-22 0-38S134 18 146 4"
            />
          </svg>
          {images.map((image, index) => {
            const isActive = index === activeIndex;
            return (
              <img
                key={image.src}
                className={`${styles.charImg} ${isActive ? styles.isActive : ""}`}
                src={image.src}
                alt={image.alt ?? ""}
                aria-hidden={image.alt ? undefined : true}
                width={1280}
                height={1920}
              />
            );
          })}
        </div>
      </div>
    </header>
  );
};
