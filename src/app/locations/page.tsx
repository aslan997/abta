import { Building2, House, School } from "lucide-react";

import { CtaBand } from "@/components/sections/shared/CtaBand";
import { FeatureGrid } from "@/components/sections/shared/FeatureGrid";
import { LocationsExplorer } from "@/components/sections/shared/LocationsExplorer";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/images";
import { areasServed } from "@/data/locations";
import { pageMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Locations",
  description:
    "Explore how Everwell Behavioral Care could support Maryland families at a nearby center, at home or alongside school. Locations shown are illustrative examples.",
  path: "/locations",
});

const settings = [
  {
    title: "At a center",
    description: "Welcoming, purpose-designed spaces for focused learning, play and peer interaction.",
  },
  {
    title: "At home",
    description: "Support built around the routines and spaces where everyday life happens.",
  },
  {
    title: "Alongside school",
    description: "With family consent, collaboration with educators to support consistency.",
  },
];

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title={
          <>
            Supporting families across <span className="accent">Maryland.</span>
          </>
        }
        intro={
          <p>
            From city neighborhoods to quieter suburbs, we picture care that fits family life,
            with support offered at a nearby center, at home or alongside your child&rsquo;s
            school.
          </p>
        }
        image={images.gardenPath}
      >
        <ButtonLink href="/contact#availability" withArrow>
          Ask about availability
        </ButtonLink>
      </PageHero>

      <Section tone="white" aria-labelledby="settings-title" spacing="compact">
        <div className="container">
          <SectionHeading
            id="settings-title"
            eyebrow="Where care happens"
            title="Three settings, one connected approach."
          />
          <div className={styles.spaced}>
            <FeatureGrid items={settings} icons={[Building2, House, School]} columns={3} />
          </div>
        </div>
      </Section>

      <Section tone="ivory" id="hubs" aria-labelledby="hubs-title">
        <div className="container">
          <div className={styles.hubsHeader}>
            <SectionHeading
              id="hubs-title"
              eyebrow="Explore"
              title={
                <>
                  Illustrative service <span className="accent">hubs.</span>
                </>
              }
              intro="Filter by setting to see how a network of regional hubs could serve families across the state."
            />
            <Reveal delay={0.1}>
              <DemoNotice title="Demonstration locations only" tone="warning">
                <p>
                  Everwell Behavioral Care is fictional. These hubs are illustrative examples with no
                  street addresses. They are not operating facilities, and no availability is
                  implied in any area.
                </p>
              </DemoNotice>
            </Reveal>
          </div>
          <LocationsExplorer />
        </div>
      </Section>

      <Section tone="sage" id="areas" aria-labelledby="areas-title">
        <div className="container">
          <SectionHeading
            id="areas-title"
            eyebrow="Areas served"
            title="Communities we picture serving."
            intro="An illustrative overview of the regions a Maryland provider like Everwell might support. Please contact us to ask about availability in your area."
          />
          <ul role="list" className={styles.areas}>
            {areasServed.map((group, index) => (
              <Reveal as="li" key={group.region} delay={index * 0.08} className={styles.area}>
                <h3>{group.region}</h3>
                <ul role="list">
                  {group.places.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
          <p className={styles.areasNote}>
            Listed communities are illustrative and do not indicate confirmed service availability.
          </p>
        </div>
      </Section>

      <CtaBand
        title={
          <>
            Wondering if we can support <span className="accent">your family?</span>
          </>
        }
        text="Tell us a little about where you are and what kind of support you're exploring. We'll follow up to talk through options. Please don't include any medical or personal health information."
        primary={{ label: "Ask about availability", href: "/contact#availability" }}
        secondary={{ label: "Explore Our Services", href: "/services" }}
      />
    </>
  );
}
