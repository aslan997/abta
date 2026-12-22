import { SplitFeature } from "@/components/sections/shared/SplitFeature";
import { ButtonLink } from "@/components/ui/Button";
import { images } from "@/data/images";

import styles from "./CareersPreview.module.css";

const roles = [
  { abbr: "RBT", name: "Registered Behavior Technicians" },
  { abbr: "BCBA", name: "Board Certified Behavior Analysts" },
  { abbr: "Team", name: "Clinical, family support & operations roles" },
];

export function CareersPreview() {
  return (
    <SplitFeature
      id="careers-preview"
      tone="sand"
      eyebrow="Careers"
      title={
        <>
          Make a meaningful <span className="accent">difference.</span>
        </>
      }
      intro="Join a team that leads with compassion, values supervision and growth, and believes every child deserves care delivered with dignity."
      image={images.teamCollaboration}
      imageShape="arch"
      imagePosition="50% 40%"
    >
      <ul role="list" className={styles.roles}>
        {roles.map((role) => (
          <li key={role.abbr}>
            <span className={styles.abbr}>{role.abbr}</span>
            <span>{role.name}</span>
          </li>
        ))}
      </ul>
      <div className={styles.ctas}>
        <ButtonLink href="/careers" withArrow>
          Explore careers
        </ButtonLink>
      </div>
    </SplitFeature>
  );
}
