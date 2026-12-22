import type { IllustrativeLocation, ServiceMode } from "@/types";

/**
 * ILLUSTRATIVE ONLY. These are fictional service hubs used to demonstrate the
 * design. They have no street addresses, are not operating facilities and do
 * not represent confirmed availability.
 */
export const locations: IllustrativeLocation[] = [
  {
    id: "baltimore",
    name: "Baltimore Hub",
    region: "Central Maryland",
    areas: ["Baltimore City", "Baltimore County"],
    modes: ["center", "home", "school"],
    map: { x: 62, y: 38 },
  },
  {
    id: "columbia",
    name: "Columbia Hub",
    region: "Howard County",
    areas: ["Columbia", "Ellicott City", "Laurel"],
    modes: ["center", "school"],
    map: { x: 53, y: 50 },
  },
  {
    id: "annapolis",
    name: "Annapolis Hub",
    region: "Anne Arundel County",
    areas: ["Annapolis", "Glen Burnie", "Severna Park"],
    modes: ["home", "school"],
    map: { x: 66, y: 60 },
  },
  {
    id: "frederick",
    name: "Frederick Hub",
    region: "Western Maryland",
    areas: ["Frederick", "Urbana", "Middletown"],
    modes: ["center"],
    map: { x: 32, y: 36 },
  },
  {
    id: "silver-spring",
    name: "Silver Spring Hub",
    region: "Montgomery County",
    areas: ["Silver Spring", "Rockville", "Bethesda"],
    modes: ["center", "home", "school"],
    map: { x: 43, y: 64 },
  },
  {
    id: "bel-air",
    name: "Bel Air Hub",
    region: "Harford County",
    areas: ["Bel Air", "Aberdeen", "Abingdon"],
    modes: ["home"],
    map: { x: 72, y: 24 },
  },
];

export const serviceModeLabels: Record<ServiceMode, string> = {
  center: "Center-based",
  home: "In-home",
  school: "School collaboration",
};

export const areasServed: { region: string; places: string[] }[] = [
  { region: "Central Maryland", places: ["Baltimore City", "Baltimore County", "Towson", "Catonsville"] },
  { region: "Howard & Anne Arundel", places: ["Columbia", "Ellicott City", "Annapolis", "Glen Burnie"] },
  { region: "Montgomery & Prince George's", places: ["Silver Spring", "Rockville", "Bethesda", "Bowie"] },
  { region: "Northern & Western Maryland", places: ["Frederick", "Bel Air", "Aberdeen", "Westminster"] },
];
