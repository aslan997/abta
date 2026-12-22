import { BarChart3, CalendarCheck, FileText, Heart, MessageCircle, Puzzle, Smile, Sprout } from "lucide-react";

import { CollaborationCircle } from "@/components/sections/approach/CollaborationCircle";
import { ApproachTimeline } from "@/components/sections/shared/ApproachTimeline";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { FeatureGrid } from "@/components/sections/shared/FeatureGrid";
import { PageHero } from "@/components/sections/shared/PageHero";
import { SplitFeature } from "@/components/sections/shared/SplitFeature";
import { ButtonLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { approachSteps } from "@/data/approach";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Our Approach",
  description:
    "How Everwell's family-centered ABA approach works: individualized care, thoughtful assessment and planning, collaboration with families and clear progress communication.",
  path: "/approach",
});

const principles = [
  {
    title: "Strengths-based",
    description: "We start from what your child can do and enjoys, and build from there.",
  },
  {
    title: "Interest-led",
    description: "Favorite activities and interests become the foundation for engaging learning.",
  },
  {
    title: "Attentive to comfort",
    description: "We pay close attention to each child's comfort, cues and willingness to take part.",
  },
  {
    title: "Flexible",
    description: "Plans evolve as children grow and as family priorities change.",
  },
];

const assessment = [
  "Conversations with parents and caregivers about history, routines and priorities",
  "Observation of your child in comfortable, familiar activities",
  "Structured assessment tools selected by a qualified clinician",
  "With consent, input from teachers or other professionals",
];

const plan = [
  "Goals written in clear, everyday language",
  "The settings and schedule that suit your family",
  "How caregivers can be involved",
  "How and when progress will be reviewed together",
];

const communication = [
  {
    title: "Regular updates",
    description: "Ongoing, friendly communication about how sessions are going and what's next.",
  },
  {
    title: "Progress reviews",
    description: "Scheduled conversations to review goals, celebrate growth and adjust plans.",
  },
  {
    title: "Plain-language reporting",
    description: "Clear summaries that explain progress without jargon, so you can follow along.",
  },
  {
    title: "An open door",
    description: "Questions are always welcome. You should never have to wait to feel informed.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title={
          <>
            Every child&rsquo;s path is <span className="accent">their own.</span>
          </>
        }
        intro={
          <p>
            Our approach blends evidence-informed ABA practices with warmth, flexibility and true
            partnership. Here&rsquo;s how we work with families, from the first conversation to
            ongoing support.
          </p>
        }
        image={images.stackingBlocks}
        imagePosition="50% 55%"
      >
        <ButtonLink href="/contact" withArrow>
          Start a conversation
        </ButtonLink>
      </PageHero>

      <SplitFeature
        id="family-centered"
        tone="white"
        eyebrow="Family-centered"
        title={
          <>
            Families are at the <span className="accent">center</span> of everything we do.
          </>
        }
        image={images.heroLearning}
        imagePosition="40% 50%"
        imageShape="rounded"
      >
        <div className="prose">
          <p>
            You are the expert on your child. Your observations, values and goals shape the
            support we provide, and we make sure you have a voice in every decision.
          </p>
          <p>
            Being family-centered also means being realistic. We aim to fit support around your
            routines and responsibilities, and to offer guidance that makes daily life easier, not
            more complicated.
          </p>
        </div>
      </SplitFeature>

      <Section tone="ivory" aria-labelledby="individualized-title">
        <div className="container">
          <SectionHeading
            id="individualized-title"
            eyebrow="Individualized care"
            title={
              <>
                No templates. Just <span className="accent">your</span> child.
              </>
            }
            intro="Two children of the same age can have entirely different strengths, interests and needs. Individualized care means plans are built from the ground up, guided by a few core principles."
          />
          <div className={styles.spaced}>
            <FeatureGrid items={principles} icons={[Sprout, Smile, Heart, Puzzle]} />
          </div>
        </div>
      </Section>

      <Section tone="sand" id="assessment" aria-labelledby="assessment-title">
        <div className="container">
          <SectionHeading
            id="assessment-title"
            eyebrow="Assessment & planning"
            title={
              <>
                A clear, collaborative <span className="accent">process.</span>
              </>
            }
            intro="Every family's journey follows four broad stages. The details are always tailored, but the commitment to clarity and partnership stays the same."
          />
          <div className={styles.timeline}>
            <ApproachTimeline steps={approachSteps} detailed tone="light" />
          </div>
          <div className={styles.lists}>
            <Reveal className={styles.listCard}>
              <span className={styles.listIcon} aria-hidden="true">
                <FileText />
              </span>
              <h3>Assessment may involve</h3>
              <ul role="list">
                {assessment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className={styles.listCard} delay={0.1}>
              <span className={styles.listIcon} aria-hidden="true">
                <CalendarCheck />
              </span>
              <h3>Your plan will outline</h3>
              <ul role="list">
                {plan.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="white" id="collaboration" aria-labelledby="collaboration-title">
        <div className={`container ${styles.collab}`}>
          <SectionHeading
            id="collaboration-title"
            eyebrow="Collaboration"
            title={
              <>
                A circle of support around <span className="accent">your child.</span>
              </>
            }
            intro={
              <>
                <p>
                  Children benefit when the important adults in their lives work together. We
                  build open, respectful relationships with families and, with your permission,
                  with educators and other providers.
                </p>
                <p>You decide what is shared, and with whom.</p>
              </>
            }
          />
          <CollaborationCircle />
        </div>
      </Section>

      <Section tone="navy" id="progress" aria-labelledby="progress-title">
        <div className="container">
          <div className={styles.progressHeader}>
            <SectionHeading
              id="progress-title"
              eyebrow="Progress communication"
              title={
                <>
                  Always know how your child is <span className="accent">doing.</span>
                </>
              }
            />
            <Reveal delay={0.1}>
              <p className={styles.progressIntro}>
                Progress is shared openly and in plain language. We celebrate growth, talk honestly
                about challenges and adjust together.
              </p>
            </Reveal>
          </div>
          <FeatureGrid
            items={communication}
            icons={[MessageCircle, CalendarCheck, BarChart3, Heart]}
            tone="dark"
          />
        </div>
      </Section>

      <div className="container">
        <DemoNotice className={styles.disclaimer} title="Important information">
          This page describes a general approach for demonstration purposes. It is not medical
          advice, and it does not promise particular outcomes. Every child is different; please
          speak with qualified healthcare professionals about your child&rsquo;s individual needs.
        </DemoNotice>
      </div>

      <CtaBand />
    </>
  );
}
