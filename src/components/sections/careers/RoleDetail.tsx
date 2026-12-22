import { Check } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { CareerRole } from "@/types";

import styles from "./RoleDetail.module.css";

export function RoleDetail({ role }: { role: CareerRole }) {
  const titleId = `${role.id}-title`;
  return (
    <Reveal as="article" id={role.id} className={styles.role}>
      <div className={styles.header}>
        <span className={styles.abbr} aria-hidden="true">
          {role.abbreviation}
        </span>
        <div>
          <h3 id={titleId} className={styles.title}>
            {role.title} <span className="visually-hidden">({role.abbreviation})</span>
          </h3>
          <p className={styles.summary}>{role.summary}</p>
        </div>
      </div>
      <div className={styles.columns}>
        <div>
          <h4 className={styles.subheading}>What the role typically involves</h4>
          <ul role="list" className={styles.list}>
            {role.responsibilities.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className={styles.subheading}>You might be a great fit if</h4>
          <ul role="list" className={styles.list}>
            {role.goodFit.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.footer}>
        <ButtonLink href="/contact#careers" variant="secondary" withArrow>
          Register interest in {role.abbreviation} roles
        </ButtonLink>
      </div>
    </Reveal>
  );
}
