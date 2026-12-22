import { Compass, Heart, Lightbulb, Sprout } from "lucide-react";

import { TeamIntro } from "@/components/sections/about/TeamIntro";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { FeatureGrid } from "@/components/sections/shared/FeatureGrid";
import { PageHero } from "@/components/sections/shared/PageHero";
import { SplitFeature } from "@/components/sections/shared/SplitFeature";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { values } from "@/data/approach";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Learn about Everwell Behavioral Care: our story, mission, values and the compassionate, family-centered philosophy behind our ABA therapy services.",
  path: "/about",
});

const philosophy = [
  {
    title: "Respect for every child",
    description:
      "We honor each child's personality, preferences and ways of communicating, and we look for signs of comfort and willing participation in every session.",
  },
  {
    title: "Learning through connection",
    description:
      "Trusting relationships come first. Play, interests and natural routines are woven into learning so it feels engaging rather than imposed.",
  },
  {
    title: "Goals that matter",
    description:
      "We focus on practical, meaningful skills that families identify as important, reviewed openly and adjusted as children grow.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Everwell"
        title={
          <>
            Care that feels <span className="accent">personal,</span> because it is.
          </>
        }
        intro={
          <p>
            Everwell Behavioral Care was imagined around a simple idea: children thrive when the
            people supporting them truly know them, and when families are treated as partners
            from the very first conversation.
          </p>
        }
        image={images.outdoorRun}
        imagePosition="45% 40%"
      >
        <ButtonLink href="/contact" withArrow>
          Get Started
        </ButtonLink>
        <ButtonLink href="/approach" variant="secondary">
          Our Approach
        </ButtonLink>
      </PageHero>

      <SplitFeature
        id="story"
        tone="white"
        eyebrow="Our story"
        title={
          <>
            Built around families, <span className="accent">not</span> formulas.
          </>
        }
        image={images.writingTogether}
        secondaryImage={images.artTable}
        imageShape="rounded"
      >
        <div className="prose">
          <p>
            Too often, families describe feeling like a passenger in their child&rsquo;s care:
            handed plans they did not help shape, and updates written in language that is hard to
            follow. Everwell exists to do things differently.
          </p>
          <p>
            Our model brings evidence-informed ABA practices together with warmth, transparency
            and genuine collaboration. We take time to understand each child as a whole person,
            and we build support that fits into real family life.
          </p>
          <p>
            Everything we do is guided by one question: what will make a meaningful difference
            for this child and this family?
          </p>
        </div>
      </SplitFeature>

      <Section tone="ivory" aria-labelledby="mission-title">
        <div className="container">
          <Reveal className={styles.mission}>
            <p className={styles.missionLabel}>Our mission</p>
            <h2 id="mission-title" className={styles.missionText}>
              To help every child grow, connect and thrive, through{" "}
              <span className="accent">compassionate, individualized</span> care that places
              families at the heart of every step.
            </h2>
          </Reveal>
          <SectionHeading
            className={styles.valuesHeading}
            eyebrow="Our values"
            title="What guides us, every day."
          />
          <FeatureGrid items={values} icons={[Heart, Compass, Lightbulb, Sprout]} />
        </div>
      </Section>

      <Section tone="navy" aria-labelledby="philosophy-title">
        <div className="container">
          <SectionHeading
            id="philosophy-title"
            eyebrow="Care philosophy"
            title={
              <>
                Modern, respectful and <span className="accent">child-led.</span>
              </>
            }
            intro="ABA has evolved, and so has our understanding of what good care looks like. Our philosophy reflects a commitment to dignity, connection and meaningful progress."
          />
          <div className={styles.philosophyGrid}>
            <FeatureGrid items={philosophy} numbered columns={3} tone="dark" />
          </div>
        </div>
      </Section>

      <TeamIntro />

      <CtaBand />
    </>
  );
}
