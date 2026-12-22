import type { ReactNode } from "react";

import { Reveal } from "./Reveal";
import styles from "./SectionHeading.module.css";

type HeadingLevel = "h1" | "h2" | "h3";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "start" | "center";
  as?: HeadingLevel;
  id?: string;
  size?: "default" | "large";
  className?: string;
};

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={[styles.eyebrow, className ?? ""].filter(Boolean).join(" ")}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "start",
  as: Tag = "h2",
  id,
  size = "default",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={[styles.heading, styles[align], className ?? ""].filter(Boolean).join(" ")}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Tag id={id} className={size === "large" ? styles.titleLarge : styles.title}>
        {title}
      </Tag>
      {intro ? <div className={styles.intro}>{intro}</div> : null}
    </Reveal>
  );
}
