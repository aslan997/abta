import { Check, Users } from "lucide-react";
import Image from "next/image";

import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { Service } from "@/types";

import styles from "./ServiceDetail.module.css";

type ServiceDetailProps = {
  service: Service;
  index: number;
};

export function ServiceDetail({ service, index }: ServiceDetailProps) {
  const reverse = index % 2 === 1;
  const titleId = `${service.slug}-title`;
  return (
    <article id={service.slug} className={styles.service} aria-labelledby={titleId}>
      <div className={`${styles.grid} ${reverse ? styles.reverse : ""}`}>
        <div className={styles.media}>
          <RevealImage className={styles.frame}>
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              placeholder="blur"
              sizes="(max-width: 900px) 92vw, 44vw"
              className={styles.image}
            />
          </RevealImage>
          <span className={styles.iconBadge} aria-hidden="true">
            <ServiceIcon name={service.icon} />
          </span>
        </div>

        <Reveal className={styles.content}>
          <p className={styles.number}>{String(index + 1).padStart(2, "0")} / 06</p>
          <h2 id={titleId} className={styles.title}>
            {service.title}
          </h2>
          <p className={styles.summary}>{service.summary}</p>
          <div className={styles.description}>
            {service.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className={styles.subheading}>Areas of focus may include</h3>
          <ul role="list" className={styles.focus}>
            {service.focusAreas.map((area) => (
              <li key={area}>
                <Check aria-hidden="true" />
                {area}
              </li>
            ))}
          </ul>

          <div className={styles.family}>
            <Users aria-hidden="true" />
            <p>
              <strong>The family&rsquo;s role. </strong>
              {service.familyRole}
            </p>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
