import { ApproachTimeline } from "@/components/sections/shared/ApproachTimeline";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { approachSteps } from "@/data/approach";

import styles from "./ApproachPreview.module.css";

export function ApproachPreview() {
  return (
    <Section tone="navy" aria-labelledby="approach-title" className={styles.section}>
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <div className={styles.header}>
          <SectionHeading
            id="approach-title"
            eyebrow="Our approach"
            title={
              <>
                Progress looks different for <span className="accent">every</span> child.
              </>
            }
          />
          <Reveal className={styles.intro} delay={0.1}>
            <p>
              Our family-centered process is simple, transparent and built on partnership. You will
              always know what we are working on, why it matters and how your child is doing.
            </p>
            <TextLink href="/approach" tone="light">
              Explore our approach
            </TextLink>
          </Reveal>
        </div>
        <ApproachTimeline steps={approachSteps} />
      </div>
    </Section>
  );
}
