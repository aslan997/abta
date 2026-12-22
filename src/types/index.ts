import type { StaticImageData } from "next/image";

export type NavItem = {
  label: string;
  href: string;
};

export type ServiceIconName =
  | "sprout"
  | "blocks"
  | "home"
  | "caregivers"
  | "conversation"
  | "book";

export type Service = {
  slug: string;
  title: string;
  icon: ServiceIconName;
  summary: string;
  description: string[];
  focusAreas: string[];
  familyRole: string;
  image: SiteImage;
};

export type SiteImage = {
  src: StaticImageData;
  alt: string;
};

export type Step = {
  number: string;
  title: string;
  summary: string;
  detail: string;
};

export type Feature = {
  title: string;
  description: string;
};

export type Faq = {
  question: string;
  answer: string[];
};

export type ServiceMode = "center" | "home" | "school";

export type IllustrativeLocation = {
  id: string;
  name: string;
  region: string;
  areas: string[];
  modes: ServiceMode[];
  /** Position on the abstract (not-to-scale) map, as percentages. */
  map: { x: number; y: number };
};

export type TeamProfile = {
  initials: string;
  name: string;
  role: string;
  focus: string;
};

export type CareerRole = {
  id: string;
  title: string;
  abbreviation: string;
  summary: string;
  responsibilities: string[];
  goodFit: string[];
};

export type EnquiryType =
  | "family-services"
  | "service-availability"
  | "careers"
  | "partnerships"
  | "other";
