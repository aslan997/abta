import { Reveal } from "@/components/ui/Reveal";

import styles from "./CollaborationCircle.module.css";

const partners = [
  { title: "Family", text: "Shares insight, priorities and everyday observations." },
  { title: "Clinical team", text: "Designs, delivers and reviews individualized support." },
  { title: "Educators", text: "With consent, align strategies across home and school." },
  { title: "Other providers", text: "With consent, coordinate for a consistent approach." },
];

/** A circle-of-support diagram, rendered as an accessible list. */
export function CollaborationCircle() {
  return (
    <Reveal className={styles.wrap}>
      <div className={styles.circle}>
        <svg className={styles.rings} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
          <circle cx="200" cy="200" r="190" />
          <circle cx="200" cy="200" r="128" />
        </svg>
        <p className={styles.center}>
          <span>Your</span> child
        </p>
        <ul role="list" className={styles.partners} aria-label="The circle of support around your child">
          {partners.map((partner, index) => (
            <li key={partner.title} className={styles.partner} data-position={index}>
              <h3>{partner.title}</h3>
              <p>{partner.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
