/**
 * Central image registry. Photos are from Unsplash (Unsplash License) and are
 * self-hosted so `next/image` can optimise them and generate blur placeholders.
 * Swap these for licensed brand photography before any real launch.
 */
import type { SiteImage } from "@/types";

import artTable from "../../public/images/art-table.jpg";
import classroom from "../../public/images/classroom.jpg";
import earlyPlay from "../../public/images/early-play.jpg";
import familySofa from "../../public/images/family-sofa.jpg";
import fatherWithChildren from "../../public/images/father-with-children.jpg";
import focusedWriting from "../../public/images/focused-writing.jpg";
import friendsSharing from "../../public/images/friends-sharing.jpg";
import friendsTogether from "../../public/images/friends-together.jpg";
import gardenPath from "../../public/images/garden-path.jpg";
import heroLearning from "../../public/images/hero-learning-together.jpg";
import joyfulToddler from "../../public/images/joyful-toddler-parent.jpg";
import outdoorRun from "../../public/images/outdoor-run.jpg";
import playroomToddler from "../../public/images/playroom-toddler.jpg";
import readingTogether from "../../public/images/reading-together.jpg";
import siblingsSmiling from "../../public/images/siblings-smiling.jpg";
import stackingBlocks from "../../public/images/stacking-blocks.jpg";
import teamCelebration from "../../public/images/team-celebration.jpg";
import teamCollaboration from "../../public/images/team-collaboration.jpg";
import teamHands from "../../public/images/team-hands.jpg";
import writingTogether from "../../public/images/writing-together.jpg";

export const images = {
  readingTogether: {
    src: readingTogether,
    alt: "A caring adult reads a picture book with a young boy in a sunny library",
  },
  heroLearning: {
    src: heroLearning,
    alt: "An adult sits beside a young child at a bright table, helping with a reading and writing activity",
  },
  joyfulToddler: {
    src: joyfulToddler,
    alt: "A parent lifts a laughing toddler into the air outdoors",
  },
  familySofa: {
    src: familySofa,
    alt: "A mother relaxes on the sofa with her two young children, looking at a tablet together",
  },
  fatherWithChildren: {
    src: fatherWithChildren,
    alt: "A smiling father holds his two young children in a sunny garden",
  },
  earlyPlay: {
    src: earlyPlay,
    alt: "A toddler explores soft toys, books and play materials laid out on a blanket",
  },
  playroomToddler: {
    src: playroomToddler,
    alt: "A young child plays with a toy camera in a bright, colorful playroom",
  },
  friendsSharing: {
    src: friendsSharing,
    alt: "Two young children share a playful whisper and a smile",
  },
  classroom: {
    src: classroom,
    alt: "Children work on drawings and writing at tables in a busy, friendly classroom",
  },
  stackingBlocks: {
    src: stackingBlocks,
    alt: "A child's hand carefully places a picture block on top of a tall stack",
  },
  focusedWriting: {
    src: focusedWriting,
    alt: "A young boy concentrates while writing in a notebook at a wooden table",
  },
  teamCollaboration: {
    src: teamCollaboration,
    alt: "Three colleagues smile and talk together around a table with laptops",
  },
  teamCelebration: {
    src: teamCelebration,
    alt: "Two colleagues share a high-five across a desk in a bright office",
  },
  teamHands: {
    src: teamHands,
    alt: "Colleagues join hands in the center of a table as a sign of teamwork",
  },
  outdoorRun: {
    src: outdoorRun,
    alt: "A happy child runs through a garden sprinkler on a golden summer afternoon",
  },
  siblingsSmiling: {
    src: siblingsSmiling,
    alt: "Two smiling young brothers lie side by side on a picnic blanket",
  },
  artTable: {
    src: artTable,
    alt: "Children's hands create art with markers and paints around a wooden table",
  },
  friendsTogether: {
    src: friendsTogether,
    alt: "Three young friends sit closely together on a step, laughing",
  },
  gardenPath: {
    src: gardenPath,
    alt: "A calm, leafy green park with open lawn and tall trees",
  },
  writingTogether: {
    src: writingTogether,
    alt: "Children practice writing side by side at a classroom table",
  },
} satisfies Record<string, SiteImage>;
