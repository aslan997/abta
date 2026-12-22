"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { mainNav, placeholderContact } from "@/data/site";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useScrolled } from "@/hooks/useScrolled";

import styles from "./Header.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const scrolled = useScrolled(16);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(menuOpen);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Escape to close, and keep keyboard focus inside the open menu.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab" || !menuRef.current || !toggleRef.current) return;

      const focusable = [
        toggleRef.current,
        ...menuRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    // Close automatically if the viewport grows to the desktop layout.
    const desktop = window.matchMedia("(min-width: 1081px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [menuOpen, closeMenu]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={styles.header}
      data-scrolled={scrolled || menuOpen}
      data-menu-open={menuOpen}
    >
      <div className={`container ${styles.inner}`}>
        <Link
          href="/"
          className={styles.brand}
          aria-label="Everwell Behavioral Care — home"
          onClick={() => closeMenu()}
        >
          <Logo tone={menuOpen ? "light" : "default"} />
        </Link>

        <nav className={styles.desktopNav} aria-label="Main">
          <ul role="list" className={styles.navList}>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.navLink}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <ButtonLink href="/contact" variant="primary" className={styles.cta}>
            Get Started
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="visually-hidden">{menuOpen ? "Close menu" : "Open menu"}</span>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <m.div
            ref={menuRef}
            id="mobile-menu"
            className={`${styles.mobileMenu} on-dark`}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <nav aria-label="Mobile" className={`container ${styles.mobileInner}`}>
              <ul role="list" className={styles.mobileList}>
                {mainNav.map((item, index) => (
                  <m.li
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE, delay: 0.05 + index * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      className={styles.mobileLink}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => closeMenu()}
                    >
                      {item.label}
                    </Link>
                  </m.li>
                ))}
              </ul>
              <div className={styles.mobileFooter}>
                <ButtonLink
                  href="/contact"
                  variant="accent"
                  size="lg"
                  withArrow
                  onClick={() => closeMenu()}
                >
                  Get Started
                </ButtonLink>
                <p className={styles.mobileNote}>
                  {placeholderContact.phone} · {placeholderContact.hours}
                  <span>Demonstration contact details</span>
                </p>
              </div>
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
