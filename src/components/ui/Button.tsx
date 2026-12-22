import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "accent" | "secondary" | "light" | "outline-light";
type ButtonSize = "md" | "lg";

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
};

export function buttonClassName({
  variant = "primary",
  size = "md",
  className,
}: Pick<SharedProps, "variant" | "size" | "className">) {
  return [styles.button, styles[variant], styles[size], className ?? ""]
    .filter(Boolean)
    .join(" ");
}

type ButtonLinkProps = SharedProps & Omit<ComponentProps<typeof Link>, "className" | "children">;

/** A link styled as a button — used for every navigational CTA. */
export function ButtonLink({
  variant,
  size,
  withArrow,
  className,
  children,
  ...linkProps
}: ButtonLinkProps) {
  return (
    <Link {...linkProps} className={buttonClassName({ variant, size, className })}>
      <span>{children}</span>
      {withArrow ? <ArrowRight className={styles.arrow} aria-hidden="true" /> : null}
    </Link>
  );
}

type ButtonProps = SharedProps & Omit<ComponentProps<"button">, "className" | "children">;

export function Button({ variant, size, withArrow, className, children, ...props }: ButtonProps) {
  return (
    <button {...props} className={buttonClassName({ variant, size, className })}>
      <span>{children}</span>
      {withArrow ? <ArrowRight className={styles.arrow} aria-hidden="true" /> : null}
    </button>
  );
}

type TextLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  className?: string;
  tone?: "default" | "light";
};

/** Understated editorial link with an animated arrow. */
export function TextLink({ className, children, tone = "default", ...props }: TextLinkProps) {
  return (
    <Link
      {...props}
      className={[styles.textLink, tone === "light" ? styles.textLinkLight : "", className ?? ""]
        .filter(Boolean)
        .join(" ")}
    >
      <span>{children}</span>
      <ArrowRight className={styles.arrow} aria-hidden="true" />
    </Link>
  );
}
