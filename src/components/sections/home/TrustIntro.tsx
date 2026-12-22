import Image from "next/image";

import { TextLink } from "@/components/ui/Button";
import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/images";

import styles from "./TrustIntro.module.css";

const principles = [
  {
    title: "Family-centered",
    text: "Your knowledge, values and priorities guide every plan.",
  },
  {
    title: "Individualized",
    text: "Support shaped around each child's strengths, interests and pace.",
  },
  {
    title: "Meaningful progress",
    text: "A focus on skills that make everyday life feel more connected.",
  },
];

export function TrustIntro() {
  return (
    <Section tone="white" aria-labelledby="trust-title" className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.media}>
          <RevealImage className={styles.imageWrap}>
            <Image
              src={images.joyfulToddler.src}
              alt={images.joyfulToddler.alt}
              fill
              placeholder="blur"
              sizes="(max-width: 900px) 92vw, 46vw"
              className={styles.image}
            />
          </RevealImage>
          <Reveal className={styles.quote} delay={0.2}>
            <p>
              &ldquo;Every child has their own way of learning, and their own reasons to
              celebrate.&rdquo;
            </p>
            <span>The Everwell philosophy</span>
          </Reveal>
        </div>

        <div className={styles.content}>
          <SectionHeading
            id="trust-title"
            eyebrow="Who we are"
            title={
              <>
                Care that sees the <span className="accent">whole</span> child.
              </>
            }
            intro={
              <>
                <p>
                  Your child is so much more than a list of goals. At Everwell, we get to know the
                  whole child: their personality, their interests, the things that make them laugh
                  and the moments that feel hard.
                </p>
                <p>
                  We pair evidence-informed ABA practices with genuine warmth, and we work
                  alongside families so progress feels meaningful in everyday life.
                </p>
              </>
            }
          />
          <ol role="list" className={styles.principles}>
            {principles.map((principle, index) => (
              <Reveal as="li" key={principle.title} delay={0.08 * index}>
                <span className={styles.number}>0{index + 1}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <TextLink href="/about">More about Everwell</TextLink>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
