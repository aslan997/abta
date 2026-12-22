import styles from "./Logo.module.css";

type LogoMarkProps = {
  className?: string;
  /** Use the light variant on dark backgrounds. */
  tone?: "default" | "light";
};

/**
 * Everwell mark: two leaves (caregivers / growth) cradling a small sun
 * (the child). Original artwork drawn for this project.
 */
export function LogoMark({ className, tone = "default" }: LogoMarkProps) {
  const right = tone === "light" ? "#F8F6F0" : "#172B3A";
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M19.6 35.5C9.4 32.6 5.6 22.8 9.8 12.9c6.6 3 10.6 10.4 9.8 22.6Z"
        fill="#9BAF9A"
      />
      <path
        d="M20.4 35.5c10.2-2.9 14-12.7 9.8-22.6-6.6 3-10.6 10.4-9.8 22.6Z"
        fill={right}
        opacity={tone === "light" ? 0.92 : 1}
      />
      <circle cx="20" cy="8.4" r="4.1" fill="#E9A18E" />
    </svg>
  );
}

type LogoProps = {
  tone?: "default" | "light";
  className?: string;
};

export function Logo({ tone = "default", className }: LogoProps) {
  return (
    <span
      className={[styles.logo, tone === "light" ? styles.light : "", className ?? ""]
        .filter(Boolean)
        .join(" ")}
    >
      <LogoMark className={styles.mark} tone={tone} />
      <span className={styles.wordmark}>
        <span className={styles.name}>Everwell</span>
        <span className={styles.descriptor}>Behavioral Care</span>
      </span>
    </span>
  );
}
