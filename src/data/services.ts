import type { Service } from "@/types";

import { images } from "./images";

export const services: Service[] = [
  {
    slug: "early-intervention",
    title: "Early Intervention",
    icon: "sprout",
    summary:
      "Playful, developmentally informed support for young children, focused on early communication, play and everyday routines.",
    description: [
      "The early years are full of discovery. Our early intervention support is built around play, curiosity and the routines that already fill your child's day, so learning feels natural rather than forced.",
      "Programs are shaped around each child's developmental stage and your family's priorities, with a strong emphasis on helping caregivers feel confident carrying strategies into everyday moments.",
    ],
    focusAreas: [
      "Early communication and shared attention",
      "Play, imitation and turn-taking",
      "Daily routines such as mealtimes and transitions",
      "Caregiver coaching woven into sessions",
    ],
    familyRole:
      "Caregivers are encouraged to join sessions, so the strategies that work in therapy can grow into the rhythms of home.",
    image: images.earlyPlay,
  },
  {
    slug: "center-based-aba",
    title: "Center-Based ABA Therapy",
    icon: "blocks",
    summary:
      "Structured, engaging sessions in a welcoming learning environment designed for focus, play and connection.",
    description: [
      "Center-based sessions offer a calm, purpose-designed space where children can practise new skills with consistent support, thoughtfully chosen materials and opportunities to interact with peers.",
      "Every program is individualized. Sessions balance structured learning with play, and goals are revisited regularly with families so support keeps pace with each child.",
    ],
    focusAreas: [
      "Communication and functional language",
      "Learning-readiness and attention skills",
      "Play and early social interaction",
      "Independence in everyday tasks",
    ],
    familyRole:
      "Families receive regular updates and are invited to observe and take part, so progress at the center connects with life at home.",
    image: images.playroomToddler,
  },
  {
    slug: "in-home-aba",
    title: "In-Home ABA Therapy",
    icon: "home",
    summary:
      "Support delivered where your child feels most comfortable, built around the routines and spaces of family life.",
    description: [
      "Home is where many of the most meaningful moments happen: getting ready in the morning, sharing a meal, winding down at bedtime. In-home therapy focuses on skills that matter in these real settings.",
      "Working in your home also makes it easier for siblings and caregivers to be part of the process, helping new skills feel natural and sustainable.",
    ],
    focusAreas: [
      "Daily living and self-care routines",
      "Communication within family life",
      "Navigating transitions and changes in routine",
      "Sibling and family interaction",
    ],
    familyRole:
      "Caregivers work alongside the clinical team to practise strategies in the moments where they will be used most.",
    image: images.familySofa,
  },
  {
    slug: "parent-caregiver-training",
    title: "Parent & Caregiver Training",
    icon: "caregivers",
    summary:
      "Practical coaching that helps parents and caregivers feel equipped, confident and supported between sessions.",
    description: [
      "You know your child better than anyone. Caregiver training builds on that knowledge, offering practical strategies, clear explanations and a space to ask questions without judgment.",
      "Sessions are collaborative and paced around your family's needs, with a focus on approaches that fit into real life rather than adding pressure to it.",
    ],
    focusAreas: [
      "Understanding the 'why' behind behavior",
      "Supporting communication at home",
      "Building calm, predictable routines",
      "Celebrating and reinforcing everyday progress",
    ],
    familyRole:
      "This service is designed for you. Bring your questions, your observations and your goals for your family.",
    image: images.fatherWithChildren,
  },
  {
    slug: "social-skills",
    title: "Social Skills Development",
    icon: "conversation",
    summary:
      "Supportive opportunities to practise connection, from sharing and turn-taking to friendships and conversation.",
    description: [
      "Connection looks different for every child. Social skills support offers a safe, encouraging setting to practise the skills involved in play, conversation and friendship at a comfortable pace.",
      "Where appropriate, small-group activities give children chances to build these skills alongside peers, with gentle guidance from the team.",
    ],
    focusAreas: [
      "Turn-taking, sharing and cooperative play",
      "Recognizing and expressing feelings",
      "Starting and sustaining conversations",
      "Problem-solving with peers",
    ],
    familyRole:
      "Families learn how to create everyday opportunities for connection with siblings, cousins and friends.",
    image: images.friendsSharing,
  },
  {
    slug: "school-collaboration",
    title: "School Collaboration",
    icon: "book",
    summary:
      "Thoughtful coordination with educators to help support consistency between therapy, home and the classroom.",
    description: [
      "Children do best when the important adults in their lives work together. With family consent, our team can collaborate with teachers and school staff to share helpful strategies and support consistency.",
      "Collaboration is always led by the family's goals and respects each school's own processes and professional expertise.",
    ],
    focusAreas: [
      "Sharing strategies that support classroom participation",
      "Supporting transitions to new settings",
      "Consistent approaches across home and school",
      "Open communication with families and educators",
    ],
    familyRole:
      "Nothing is shared with a school without your permission, and you remain part of every conversation.",
    image: images.classroom,
  },
];

export const getServiceHref = (slug: string) => `/services#${slug}`;
