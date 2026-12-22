import { Info } from "lucide-react";
import type { ReactNode } from "react";

import styles from "./DemoNotice.module.css";

type DemoNoticeProps = {
  children: ReactNode;
  title?: string;
  tone?: "default" | "warning";
  className?: string;
};

/** Clearly labels illustrative or placeholder content on this demo site. */
export function DemoNotice({ children, title, tone = "default", className }: DemoNoticeProps) {
  return (
    <aside
      className={[styles.notice, tone === "warning" ? styles.warning : "", className ?? ""]
        .filter(Boolean)
        .join(" ")}
      aria-label={title ?? "Demonstration notice"}
    >
      <Info className={styles.icon} aria-hidden="true" />
      <div>
        {title ? <p className={styles.title}>{title}</p> : null}
        <div className={styles.body}>{children}</div>
      </div>
    </aside>
  );
}
