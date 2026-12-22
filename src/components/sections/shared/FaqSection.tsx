import type { ReactNode } from "react";

import { Accordion } from "@/components/ui/Accordion";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, type SectionTone } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/types";

import styles from "./FaqSection.module.css";

type FaqSectionProps = {
  id?: string;
  items: Faq[];
  title?: ReactNode;
  intro?: ReactNode;
  tone?: SectionTone;
};

export function FaqSection({
  id = "faqs",
  items,
  title = (
    <>
      Questions families <span className="accent">often</span> ask.
    </>
  ),
  intro = "Clear, general information to help you understand ABA therapy and how we work. For guidance about your own child, please speak with a qualified professional.",
  tone = "white",
}: FaqSectionProps) {
  return (
    <Section tone={tone} id={id} aria-labelledby={`${id}-title`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.aside}>
          <SectionHeading id={`${id}-title`} eyebrow="FAQs" title={title} intro={intro} />
          <Reveal className={styles.more}>
            <p>Still have questions?</p>
            <TextLink href="/contact">Send us a general enquiry</TextLink>
          </Reveal>
        </div>
        <Reveal>
          <Accordion items={items} />
        </Reveal>
      </div>
    </Section>
  );
}
