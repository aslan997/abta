import type { CareerRole, Feature, TeamProfile } from "@/types";

/**
 * ILLUSTRATIVE PLACEHOLDER PROFILES. These are not real people, and no
 * credentials are implied. Replace with real, verified team information.
 */
export const teamProfiles: TeamProfile[] = [
  {
    initials: "CL",
    name: "Clinical Leadership",
    role: "Placeholder profile",
    focus: "Oversees clinical quality, supervision and individualized program design.",
  },
  {
    initials: "FS",
    name: "Family Support",
    role: "Placeholder profile",
    focus: "Guides families through first conversations, scheduling and ongoing questions.",
  },
  {
    initials: "BT",
    name: "Behavior Technicians",
    role: "Placeholder profile",
    focus: "Deliver day-to-day sessions with warmth, consistency and close supervision.",
  },
  {
    initials: "ED",
    name: "Education Partnerships",
    role: "Placeholder profile",
    focus: "Coordinates with schools and community partners, with family consent.",
  },
];

export const careerRoles: CareerRole[] = [
  {
    id: "rbt",
    title: "Registered Behavior Technician",
    abbreviation: "RBT",
    summary:
      "RBTs work directly with children and families, delivering individualized sessions under the supervision of a BCBA.",
    responsibilities: [
      "Deliver engaging, individualized sessions at the center, at home or in the community",
      "Build warm, trusting relationships with children and families",
      "Record session data accurately and share observations with supervisors",
      "Support caregivers as they practise strategies between sessions",
    ],
    goodFit: [
      "You are patient, playful and genuinely curious about how children learn",
      "You value clear communication and teamwork",
      "You are interested in growing within behavioral health",
    ],
  },
  {
    id: "bcba",
    title: "Board Certified Behavior Analyst",
    abbreviation: "BCBA",
    summary:
      "BCBAs lead assessment, program design and supervision, partnering closely with families and the wider care team.",
    responsibilities: [
      "Conduct assessments and design individualized, family-informed programs",
      "Supervise and mentor RBTs with care and consistency",
      "Review progress regularly and adapt programs with families",
      "Collaborate with schools and other providers, with family consent",
    ],
    goodFit: [
      "You lead with compassion and value assent-based, respectful practice",
      "You enjoy mentoring and building strong teams",
      "You communicate clearly with families from all backgrounds",
    ],
  },
];

export const otherRoles: string[] = [
  "Clinical supervisors and program leads",
  "Family support and intake coordinators",
  "Scheduling and operations professionals",
  "Administrative and community outreach roles",
];

export const workBenefits: Feature[] = [
  {
    title: "Purposeful work",
    description:
      "Help children build skills that matter in daily life, and see the difference that consistent, compassionate support can make.",
  },
  {
    title: "Supportive supervision",
    description:
      "We believe great care comes from well-supported teams, with regular supervision, feedback and room to ask questions.",
  },
  {
    title: "Room to grow",
    description:
      "We value curiosity and professional development, and we encourage team members to grow their skills and goals.",
  },
  {
    title: "A respectful culture",
    description:
      "We aim to build an inclusive workplace where every voice is heard and every family is treated with dignity.",
  },
];
