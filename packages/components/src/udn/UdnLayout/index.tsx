import { FC, ReactNode } from "react";
import styles from "./styles.module.scss";

export interface UdnLayoutProps {
  children: ReactNode;
}

/** うどんのにこみ ページ用のフルスクリーンレイアウトとカラーテーマ */
export const UdnLayout: FC<UdnLayoutProps> = ({ children }) => {
  return <div className={styles.layout}>{children}</div>;
};
