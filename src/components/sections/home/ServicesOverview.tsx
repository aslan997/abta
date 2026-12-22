import { ServiceCard } from "@/components/sections/shared/ServiceCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

import styles from "./ServicesOverview.module.css";

export function ServicesOverview() {
  return (
    <Section tone="white" aria-labelledby="services-title" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <SectionHeading
            id="services-title"
            eyebrow="Our services"
            title={
              <>
                Support designed around your child&rsquo;s <span className="accent">journey.</span>
              </>
            }
            intro="From the earliest years through school, our services meet children where they are, in settings that work for your family."
          />
          <Reveal className={styles.headerCta}>
            <ButtonLink href="/services" variant="secondary" withArrow>
              View all services
            </ButtonLink>
          </Reveal>
        </div>

        <ul role="list" className={styles.grid}>
          {services.map((service, index) => (
            <Reveal as="li" key={service.slug} delay={(index % 3) * 0.08}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
