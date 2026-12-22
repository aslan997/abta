import { DrawLine, Reveal } from "@/components/ui/Reveal";
import type { Step } from "@/types";

import styles from "./ApproachTimeline.module.css";

type ApproachTimelineProps = {
  steps: Step[];
  /** Show the longer explanation under each step (used on the Approach page). */
  detailed?: boolean;
  tone?: "dark" | "light";
};

export function ApproachTimeline({ steps, detailed = false, tone = "dark" }: ApproachTimelineProps) {
  return (
    <div className={`${styles.timeline} ${tone === "light" ? styles.light : ""}`}>
      <DrawLine className={styles.line} />
      <ol role="list" className={styles.steps}>
        {steps.map((step, index) => (
          <Reveal as="li" key={step.number} delay={0.15 + index * 0.12} className={styles.step}>
            <span className={styles.node} aria-hidden="true">
              <span />
            </span>
            <p className={styles.number}>
              <span className="visually-hidden">Step </span>
              {step.number}
            </p>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.summary}>{step.summary}</p>
            {detailed ? <p className={styles.detail}>{step.detail}</p> : null}
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
