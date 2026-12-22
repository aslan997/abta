import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

import styles from "./ContactForm.module.css";

type FormFieldProps = {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  /** Receives the ids to wire into aria-describedby. */
  children: (describedBy: string | undefined) => ReactNode;
};

/** Label + control + hint + error, with the ARIA wiring done once. */
export function FormField({ id, label, optional, hint, error, className, children }: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={[styles.field, className ?? ""].filter(Boolean).join(" ")} data-invalid={Boolean(error)}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {optional ? <span className={styles.optional}> (optional)</span> : null}
      </label>
      {hint ? (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      ) : null}
      {children(describedBy)}
      {error ? (
        <p id={errorId} className={styles.error}>
          <CircleAlert aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
