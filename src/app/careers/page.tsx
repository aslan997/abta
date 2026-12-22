import { GraduationCap, HandHeart, Sparkles, Users } from "lucide-react";

import { RoleDetail } from "@/components/sections/careers/RoleDetail";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { FeatureGrid } from "@/components/sections/shared/FeatureGrid";
import { PageHero } from "@/components/sections/shared/PageHero";
import { SplitFeature } from "@/components/sections/shared/SplitFeature";
import { ButtonLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/images";
import { careerRoles, otherRoles, workBenefits } from "@/data/people";
import { pageMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Careers",
  description:
    "Explore careers at Everwell Behavioral Care. Learn about RBT, BCBA and other roles on a team that values compassion, supervision and growth.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Do work that <span className="accent">matters</span>, with people who care.
          </>
        }
        intro={
          <p>
            We&rsquo;re building a team of compassionate professionals who believe every child
            deserves care delivered with dignity, patience and joy, and who want to grow while
            doing it.
          </p>
        }
        image={images.teamCelebration}
        imagePosition="50% 40%"
      >
        <ButtonLink href="#roles" withArrow>
          Explore roles
        </ButtonLink>
        <ButtonLink href="/contact#careers" variant="secondary">
          Careers enquiry
        </ButtonLink>
      </PageHero>

      <Section tone="white" aria-labelledby="why-work-title">
        <div className="container">
          <SectionHeading
            id="why-work-title"
            eyebrow="Why work with us"
            title={
              <>
                A place to grow, <span className="accent">together.</span>
              </>
            }
            intro="Great care starts with a supported team. Here is what we aim to offer everyone who joins Everwell."
          />
          <div className={styles.spaced}>
            <FeatureGrid items={workBenefits} icons={[HandHeart, Users, GraduationCap, Sparkles]} />
          </div>
        </div>
      </Section>

      <Section tone="ivory" id="roles" aria-labelledby="roles-title">
        <div className="container">
          <div className={styles.rolesHeader}>
            <SectionHeading
              id="roles-title"
              eyebrow="Roles"
              title={
                <>
                  Where you could <span className="accent">fit in.</span>
                </>
              }
              intro="An overview of the roles that typically make up a pediatric ABA team."
            />
            <DemoNotice title="No live vacancies" tone="warning">
              This is a demonstration website. No real job openings, salaries, benefits or hiring
              timelines are listed or implied.
            </DemoNotice>
          </div>
          {careerRoles.map((role) => (
            <RoleDetail key={role.id} role={role} />
          ))}
        </div>
      </Section>

      <SplitFeature
        id="other-roles"
        tone="sand"
        eyebrow="Beyond direct care"
        title={
          <>
            Every role supports a <span className="accent">family.</span>
          </>
        }
        intro="Behind every session is a team that keeps care running smoothly. A provider like Everwell typically also relies on people in roles such as:"
        image={images.teamHands}
        imageShape="arch"
        reverse
      >
        <ul role="list" className={styles.otherRoles}>
          {otherRoles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </SplitFeature>

      <CtaBand
        title={
          <>
            Interested in joining <span className="accent">Everwell?</span>
          </>
        }
        text="Send a general careers enquiry to tell us about yourself and the kind of role you're interested in. Please don't send CVs or personal documents through this demonstration site."
        primary={{ label: "Send a careers enquiry", href: "/contact#careers" }}
        secondary={{ label: "About Everwell", href: "/about" }}
      />
    </>
  );
}
