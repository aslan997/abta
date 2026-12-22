import { HandHeart, Puzzle, Sprout, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyEverwell } from "@/data/approach";

import styles from "./WhyEverwell.module.css";

const icons: LucideIcon[] = [Puzzle, Users, HandHeart, Sprout];

export function WhyEverwell() {
  return (
    <Section tone="sage" aria-labelledby="why-title">
      <div className="container">
        <div className={styles.header}>
          <SectionHeading
            id="why-title"
            eyebrow="Why Everwell"
            title={
              <>
                Thoughtful care, built on <span className="accent">trust.</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className={styles.statement}>
              We measure success by what matters to your family: more connection, more confidence
              and more moments of everyday joy.
            </p>
          </Reveal>
        </div>

        <ul role="list" className={styles.grid}>
          {whyEverwell.map((feature, index) => {
            const Icon = icons[index];
            return (
              <Reveal as="li" key={feature.title} delay={index * 0.08} className={styles.item}>
                <span className={styles.icon} aria-hidden="true">
                  <Icon />
                </span>
                <h3 className={styles.title}>{feature.title}</h3>
                <p className={styles.text}>{feature.description}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
