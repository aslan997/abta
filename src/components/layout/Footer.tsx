import { cacheLife } from "next/cache";
import Link from "next/link";

import { Logo } from "@/components/ui/Logo";
import { services, getServiceHref } from "@/data/services";
import { legalNav, mainNav, placeholderContact, site, socialPlaceholders } from "@/data/site";

import styles from "./Footer.module.css";

/** Cached at build time; with Cache Components a bare `new Date()` would block prerendering. */
async function CopyrightYear() {
  "use cache";
  cacheLife("max");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className={`${styles.footer} on-dark`}>
      <div className={`container ${styles.top}`}>
        <div className={styles.intro}>
          <Link href="/" className={styles.brand} aria-label="Everwell Behavioral Care — home">
            <Logo tone="light" />
          </Link>
          <p>
            Compassionate, individualized ABA therapy that helps children grow, connect and thrive,
            while supporting the families who care for them.
          </p>
          <p className={styles.demo}>
            Everwell Behavioral Care is a fictional organization. This is a demonstration website.
          </p>
        </div>

        <nav className={styles.column} aria-labelledby="footer-explore">
          <h2 id="footer-explore" className={styles.heading}>
            Explore
          </h2>
          <ul role="list">
            <li>
              <Link href="/">Home</Link>
            </li>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.column} aria-labelledby="footer-services">
          <h2 id="footer-services" className={styles.heading}>
            Services
          </h2>
          <ul role="list">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={getServiceHref(service.slug)}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.column}>
          <h2 className={styles.heading}>Contact</h2>
          <address className={styles.address}>
            <span>{placeholderContact.phone}</span>
            <span>{placeholderContact.email}</span>
            <span>{placeholderContact.hours}</span>
            <span>Serving families across {site.region}</span>
          </address>
          <p className={styles.placeholderTag}>Placeholder details for demonstration</p>

          <h2 className={`${styles.heading} ${styles.followHeading}`}>Follow</h2>
          <ul role="list" className={styles.social} aria-label="Social media (placeholders)">
            {socialPlaceholders.map((network) => (
              <li key={network}>
                <span>{network}</span>
              </li>
            ))}
          </ul>
          <p className={styles.placeholderTag}>Social channels not yet connected</p>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © <CopyrightYear /> {site.name}. All rights reserved.
        </p>
        <ul role="list" className={styles.legal}>
          {legalNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
