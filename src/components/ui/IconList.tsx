import type { LucideIcon } from "lucide-react";

import styles from "./IconList.module.css";

export type IconListItem = {
  icon: LucideIcon;
  title: string;
  text: string;
};

type IconListProps = {
  items: IconListItem[];
  columns?: 1 | 2;
};

/** Compact list of icon + title + supporting sentence. */
export function IconList({ items, columns = 2 }: IconListProps) {
  return (
    <ul role="list" className={`${styles.list} ${columns === 2 ? styles.two : ""}`}>
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className={styles.item}>
          <span className={styles.icon} aria-hidden="true">
            <Icon />
          </span>
          <div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.text}>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
