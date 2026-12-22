import { LocationsExplorer } from "@/components/sections/shared/LocationsExplorer";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

import styles from "./LocationsPreview.module.css";

export function LocationsPreview() {
  return (
    <Section tone="ivory" aria-labelledby="locations-title">
      <div className="container">
        <div className={styles.header}>
          <SectionHeading
            id="locations-title"
            eyebrow="Locations"
            title={
              <>
                Care within <span className="accent">reach.</span>
              </>
            }
            intro="We picture care that fits around family life, with support offered at a nearby center, in your home or alongside your child's school."
          />
          <Reveal className={styles.aside} delay={0.1}>
            <DemoNotice title="Illustrative locations">
              The hubs below are fictional examples created for this demonstration. They are not
              operating facilities and do not reflect confirmed availability.
            </DemoNotice>
            <div className={styles.ctas}>
              <ButtonLink href="/contact#availability" withArrow>
                Ask about availability
              </ButtonLink>
              <TextLink href="/locations">See all areas</TextLink>
            </div>
          </Reveal>
        </div>
        <Reveal>
          <LocationsExplorer />
        </Reveal>
      </div>
    </Section>
  );
}
