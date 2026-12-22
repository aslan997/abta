import Image from "next/image";
import type { ReactNode } from "react";

import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { Section, type SectionTone } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteImage } from "@/types";

import styles from "./SplitFeature.module.css";

type SplitFeatureProps = {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  image: SiteImage;
  /** Optional second, smaller image layered over the first. */
  secondaryImage?: SiteImage;
  imageShape?: "organic" | "arch" | "rounded";
  imagePosition?: string;
  reverse?: boolean;
  tone?: SectionTone;
  children?: ReactNode;
  headingLevel?: "h2" | "h3";
};

export function SplitFeature({
  id,
  eyebrow,
  title,
  intro,
  image,
  secondaryImage,
  imageShape = "rounded",
  imagePosition = "50% 50%",
  reverse = false,
  tone = "ivory",
  children,
  headingLevel = "h2",
}: SplitFeatureProps) {
  const titleId = id ? `${id}-title` : undefined;
  return (
    <Section tone={tone} id={id} aria-labelledby={titleId}>
      <div className={`container ${styles.grid} ${reverse ? styles.reverse : ""}`}>
        <div className={styles.media}>
          <span className={`${styles.shape} ${styles[`shape-${imageShape}`]}`} aria-hidden="true" />
          <RevealImage className={`${styles.frame} ${styles[imageShape]}`}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              placeholder="blur"
              sizes="(max-width: 900px) 92vw, 46vw"
              className={styles.image}
              style={{ objectPosition: imagePosition }}
            />
          </RevealImage>
          {secondaryImage ? (
            <Reveal className={styles.secondary} delay={0.25}>
              <Image
                src={secondaryImage.src}
                alt={secondaryImage.alt}
                fill
                placeholder="blur"
                sizes="(max-width: 900px) 40vw, 18vw"
                className={styles.image}
              />
            </Reveal>
          ) : null}
        </div>
        <div className={styles.content}>
          <SectionHeading id={titleId} eyebrow={eyebrow} title={title} intro={intro} as={headingLevel} />
          {children ? <Reveal className={styles.body}>{children}</Reveal> : null}
        </div>
      </div>
    </Section>
  );
}
