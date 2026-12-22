"use client";

import { m } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";

import type { Faq } from "@/types";

import styles from "./Accordion.module.css";

type AccordionProps = {
  items: Faq[];
  /** Heading level for each question, to keep the document outline correct. */
  headingLevel?: "h3" | "h4";
  tone?: "default" | "light";
};

/**
 * WAI-ARIA accordion pattern: each header is a native button inside a heading,
 * with aria-expanded / aria-controls, and a labelled region for the panel.
 */
export function Accordion({ items, headingLevel = "h3", tone = "default" }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const Heading = headingLevel;

  return (
    <div className={[styles.accordion, tone === "light" ? styles.light : ""].join(" ")}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={item.question} className={styles.item} data-open={isOpen}>
            <Heading className={styles.heading}>
              <button
                type="button"
                id={buttonId}
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className={styles.question}>{item.question}</span>
                <span className={styles.icon} aria-hidden="true">
                  <Plus />
                </span>
              </button>
            </Heading>
            {/* Panels stay in the DOM (good for SEO and aria-controls); closed ones are inert. */}
            <m.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={styles.panel}
              initial={false}
              animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              inert={!isOpen}
            >
              <div className={styles.answer}>
                {item.answer.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </m.div>
          </div>
        );
      })}
    </div>
  );
}
