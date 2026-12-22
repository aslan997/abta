import { HeartHandshake } from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { images } from "@/data/images";

import { entranceDelay } from "@/lib/animation";
import entrance from "@/styles/entrance.module.css";

import styles from "./Hero.module.css";

const trustPoints = [
  "Individualized plans",
  "Parents as partners",
  "Home, center & school",
];

/**
 * Entrance animation is pure CSS so the headline and hero image render
 * immediately, without waiting for JavaScript (better LCP).
 */
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`${styles.eyebrow} ${entrance.enter}`} style={entranceDelay(0)}>
            <span className={styles.dot} aria-hidden="true" />
            Pediatric ABA therapy for Maryland families
          </p>
          <h1 id="hero-title" className={`${styles.title} ${entrance.enter}`} style={entranceDelay(80)}>
            Helping every child <span className="accent">grow,</span> connect and thrive.
          </h1>
          <p className={`${styles.lead} ${entrance.enter}`} style={entranceDelay(180)}>
            Compassionate, individualized ABA therapy designed to help children develop meaningful
            skills while supporting the families who care for them.
          </p>
          <div className={`${styles.ctas} ${entrance.enter}`} style={entranceDelay(260)}>
            <ButtonLink href="/services" size="lg" withArrow>
              Explore Our Services
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="secondary">
              Get Started
            </ButtonLink>
          </div>
          <ul role="list" className={`${styles.trust} ${entrance.enter}`} style={entranceDelay(340)}>
            {trustPoints.map((point) => (
              <li key={point}>
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visual}>
          <div className={styles.blob} aria-hidden="true" />
          <div className={styles.sun} aria-hidden="true" />
          <figure className={`${styles.main} ${entrance.enterImage}`}>
            <Image
              src={images.readingTogether.src}
              alt={images.readingTogether.alt}
              fill
              preload
              fetchPriority="high"
              placeholder="blur"
              sizes="(max-width: 900px) 92vw, 44vw"
              className={styles.cover}
            />
          </figure>
          <figure className={`${styles.inset} ${entrance.enterImage}`} style={entranceDelay(260)}>
            <Image
              src={images.heroLearning.src}
              alt={images.heroLearning.alt}
              fill
              placeholder="blur"
              sizes="(max-width: 900px) 46vw, 18vw"
              className={styles.cover}
            />
          </figure>
          <div className={`${styles.card} ${entrance.enter}`} style={entranceDelay(520)}>
            <span className={styles.cardIcon} aria-hidden="true">
              <HeartHandshake />
            </span>
            <span>
              <strong>Family-centered care</strong>
              Every plan is shaped together with you.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
