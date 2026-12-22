import type { ComponentProps, ReactNode } from "react";

import styles from "./Section.module.css";

export type SectionTone = "ivory" | "white" | "sage" | "sand" | "navy";

type SectionProps = Omit<ComponentProps<"section">, "className"> & {
  tone?: SectionTone;
  spacing?: "default" | "compact" | "none";
  className?: string;
  children: ReactNode;
};

export function Section({
  tone = "ivory",
  spacing = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      {...props}
      className={[
        styles.section,
        styles[tone],
        styles[`space-${spacing}`],
        tone === "navy" ? "on-dark" : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </section>
  );
}
