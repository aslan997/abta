import type { NavItem } from "@/types";

/**
 * Production URL used for canonical links, Open Graph and the sitemap.
 * `.example` is a reserved, non-resolvable domain: set NEXT_PUBLIC_SITE_URL
 * to the real domain before launch.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.everwell-behavioral.example"
).replace(/\/$/, "");

export const site = {
  name: "Everwell Behavioral Care",
  shortName: "Everwell",
  tagline: "Compassionate, individualized ABA therapy for children and families.",
  description:
    "Everwell Behavioral Care offers compassionate, individualized Applied Behavior Analysis (ABA) therapy that helps children build meaningful skills while supporting the families who care for them.",
  region: "Maryland",
} as const;

/**
 * Demonstration contact details. The 555-01xx range and `.example` domain are
 * reserved for fictional use, so they are rendered as plain text, never as
 * working tel:/mailto: links.
 */
export const placeholderContact = {
  phone: "(555) 010-0142",
  email: "hello@everwell-behavioral.example",
  careersEmail: "careers@everwell-behavioral.example",
  hours: "Monday – Friday, 8:30am – 5:30pm ET",
} as const;

export const mainNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Approach", href: "/approach" },
  { label: "Locations", href: "/locations" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];

export const socialPlaceholders = ["Instagram", "Facebook", "LinkedIn"] as const;
