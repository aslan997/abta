import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getServiceHref } from "@/data/services";
import type { Service } from "@/types";

import styles from "./ServiceCard.module.css";

type ServiceCardProps = {
  service: Service;
  index: number;
};

/** The whole card is clickable via a stretched link on the title. */
export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.icon}>
          <ServiceIcon name={service.icon} />
        </span>
        <span className={styles.index} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className={styles.title}>
        <Link href={getServiceHref(service.slug)} className={styles.link}>
          {service.title}
        </Link>
      </h3>
      <p className={styles.summary}>{service.summary}</p>
      <span className={styles.more} aria-hidden="true">
        Learn more <ArrowRight />
      </span>
    </article>
  );
}
