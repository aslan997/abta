import type { ReactNode } from "react";

import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";

import styles from "./CtaBand.module.css";

type CtaAction = { label: string; href: string };

type CtaBandProps = {
  title?: ReactNode;
  text?: string;
  primary?: CtaAction;
  secondary?: CtaAction;
};

export function CtaBand({
  title = (
    <>
      Let&rsquo;s take the next step <span className="accent">together.</span>
    </>
  ),
  text = "Whether you are just starting to explore support or ready to talk about next steps, our team is here to listen and answer your questions, with no pressure and no obligation.",
  primary = { label: "Get Started", href: "/contact" },
  secondary = { label: "Explore Our Services", href: "/services" },
}: CtaBandProps) {
  return (
    <section className={styles.wrap} aria-labelledby="cta-title">
      <div className="container">
        <Reveal className={`${styles.band} on-dark`}>
          <div className={styles.decor} aria-hidden="true">
            <LogoMark tone="light" className={styles.mark} />
          </div>
          <div className={styles.content}>
            <h2 id="cta-title" className={styles.title}>
              {title}
            </h2>
            <p className={styles.text}>{text}</p>
            <div className={styles.ctas}>
              <ButtonLink href={primary.href} variant="accent" size="lg" withArrow>
                {primary.label}
              </ButtonLink>
              <ButtonLink href={secondary.href} variant="outline-light" size="lg">
                {secondary.label}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
