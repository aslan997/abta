import { DemoNotice } from "@/components/ui/DemoNotice";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { teamProfiles } from "@/data/people";

import styles from "./TeamIntro.module.css";

export function TeamIntro() {
  return (
    <Section tone="white" id="team" aria-labelledby="team-title">
      <div className="container">
        <div className={styles.header}>
          <SectionHeading
            id="team-title"
            eyebrow="Our team"
            title={
              <>
                The people behind the <span className="accent">care.</span>
              </>
            }
            intro="A multidisciplinary team brings together clinical leadership, family support and day-to-day care, all working toward the same goal: helping your child thrive."
          />
          <Reveal delay={0.1}>
            <DemoNotice title="Placeholder profiles">
              These profiles are illustrative placeholders that show how team members could be
              introduced. They do not represent real people or credentials.
            </DemoNotice>
          </Reveal>
        </div>

        <ul role="list" className={styles.grid}>
          {teamProfiles.map((profile, index) => (
            <Reveal as="li" key={profile.name} delay={index * 0.08} className={styles.card}>
              <div className={styles.avatar} data-variant={index % 4} aria-hidden="true">
                <span>{profile.initials}</span>
              </div>
              <p className={styles.role}>{profile.role}</p>
              <h3 className={styles.name}>{profile.name}</h3>
              <p className={styles.focus}>{profile.focus}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
