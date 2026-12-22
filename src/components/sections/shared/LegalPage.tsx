import type { ReactNode } from "react";

import { DemoNotice } from "@/components/ui/DemoNotice";

import { PageHero } from "./PageHero";
import styles from "./LegalPage.module.css";

type LegalPageProps = {
  title: string;
  intro: string;
  children: ReactNode;
};

/** Shared layout for placeholder legal pages. */
export function LegalPage({ title, intro, children }: LegalPageProps) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={<p>{intro}</p>} />
      <section className={styles.section} aria-label={`${title} content`}>
        <div className="container-narrow">
          <DemoNotice title="Placeholder document" tone="warning">
            This is placeholder text for a fictional demonstration website. It is not a real legal
            document and must be replaced with policies reviewed by qualified legal counsel before
            any real use.
          </DemoNotice>
          <div className={styles.body}>{children}</div>
        </div>
      </section>
    </>
  );
}
