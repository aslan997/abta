"use client";

import { Briefcase, MapPin, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";

import { hashToEnquiryType } from "@/lib/contact";
import type { EnquiryType } from "@/types";

import styles from "./ContactExperience.module.css";
import { ContactForm } from "./ContactForm";

type ContactPath = {
  id: "families" | "availability" | "careers";
  icon: LucideIcon;
  title: string;
  text: string;
  action: string;
  type: EnquiryType;
};

const paths: ContactPath[] = [
  {
    id: "families",
    icon: Users,
    title: "For families",
    text: "Questions about our services, how ABA works or what first steps look like.",
    action: "Start a family enquiry",
    type: "family-services",
  },
  {
    id: "availability",
    icon: MapPin,
    title: "Service availability",
    text: "Ask whether support may be available in your area and in which settings.",
    action: "Ask about availability",
    type: "service-availability",
  },
  {
    id: "careers",
    icon: Briefcase,
    title: "Careers",
    text: "Interested in RBT, BCBA or other roles? Tell us a little about yourself.",
    action: "Start a careers enquiry",
    type: "careers",
  },
];

// The URL hash (e.g. /contact#careers) pre-selects a path. Read through
// useSyncExternalStore so server and first client render agree.
const subscribeToHash = (callback: () => void) => {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
};
const getHash = () => window.location.hash.replace("#", "");
const getServerHash = () => "";

export function ContactExperience({ children }: { children?: React.ReactNode }) {
  const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);
  const [selected, setSelected] = useState<{ type: EnquiryType; key: number } | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const presetType = selected?.type ?? hashToEnquiryType[hash];

  const choosePath = useCallback((type: EnquiryType) => {
    setSelected((current) => ({ type, key: (current?.key ?? 0) + 1 }));
    const formArea = formRef.current;
    if (!formArea) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    formArea.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    // Focus the first field without a second scroll jump.
    formArea.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <ul role="list" className={styles.paths} aria-label="Choose the kind of enquiry">
        {paths.map((path) => {
          const Icon = path.icon;
          const isActive = presetType === path.type;
          return (
            <li key={path.id} id={path.id} className={styles.path} data-active={isActive}>
              <span className={styles.pathIcon} aria-hidden="true">
                <Icon />
              </span>
              <h2 className={styles.pathTitle}>{path.title}</h2>
              <p className={styles.pathText}>{path.text}</p>
              <button
                type="button"
                className={styles.pathButton}
                aria-pressed={isActive}
                onClick={() => choosePath(path.type)}
              >
                {path.action}
              </button>
            </li>
          );
        })}
      </ul>

      <div className={styles.layout}>
        <div className={styles.aside}>{children}</div>
        <div ref={formRef} id="enquiry-form" className={styles.formArea}>
          <ContactForm presetType={presetType} presetKey={selected?.key ?? 0} />
        </div>
      </div>
    </>
  );
}
