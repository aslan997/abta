import Image from "next/image";
import type { ReactNode } from "react";

import type { SiteImage } from "@/types";

import { entranceDelay } from "@/lib/animation";
import entrance from "@/styles/entrance.module.css";

import styles from "./PageHero.module.css";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  image?: SiteImage;
  imagePosition?: string;
  children?: ReactNode;
};

/**
 * Editorial hero for inner pages. Like the home hero, the entrance animation
 * is CSS-only so the H1 and image paint without waiting for hydration.
 */
export function PageHero({ eyebrow, title, intro, image, imagePosition = "50% 50%", children }: PageHeroProps) {
  return (
    <section className={`${styles.hero} ${image ? styles.withImage : ""}`} aria-labelledby="page-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`${styles.eyebrow} ${entrance.enter}`} style={entranceDelay(0)}>
            {eyebrow}
          </p>
          <h1 id="page-title" className={`${styles.title} ${entrance.enter}`} style={entranceDelay(80)}>
            {title}
          </h1>
          <div className={`${styles.intro} ${entrance.enter}`} style={entranceDelay(170)}>
            {intro}
          </div>
          {children ? (
            <div className={`${styles.actions} ${entrance.enter}`} style={entranceDelay(250)}>
              {children}
            </div>
          ) : null}
        </div>
        {image ? (
          <div className={styles.visual}>
            <span className={styles.shape} aria-hidden="true" />
            <figure className={`${styles.frame} ${entrance.enterImage}`}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload
                fetchPriority="high"
                placeholder="blur"
                sizes="(max-width: 900px) 92vw, 42vw"
                className={styles.image}
                style={{ objectPosition: imagePosition }}
              />
            </figure>
          </div>
        ) : null}
      </div>
    </section>
  );
}
