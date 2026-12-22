import type { LucideIcon } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import type { Feature } from "@/types";

import styles from "./FeatureGrid.module.css";

type FeatureGridProps = {
  items: Feature[];
  icons?: LucideIcon[];
  numbered?: boolean;
  columns?: 2 | 3 | 4;
  tone?: "default" | "dark";
};

/** Grid of bordered cards; used for values, benefits and principles. */
export function FeatureGrid({ items, icons, numbered = false, columns = 4, tone = "default" }: FeatureGridProps) {
  return (
    <ul
      role="list"
      className={`${styles.grid} ${styles[`cols-${columns}`]} ${tone === "dark" ? styles.dark : ""}`}
    >
      {items.map((item, index) => {
        const Icon = icons?.[index];
        return (
          <Reveal as="li" key={item.title} delay={(index % columns) * 0.08} className={styles.card}>
            {Icon ? (
              <span className={styles.icon} aria-hidden="true">
                <Icon />
              </span>
            ) : null}
            {numbered ? (
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            ) : null}
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.text}>{item.description}</p>
          </Reveal>
        );
      })}
    </ul>
  );
}
