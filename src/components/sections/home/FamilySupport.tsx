import { Compass, HeartHandshake, MessageCircle, Users } from "lucide-react";

import { SplitFeature } from "@/components/sections/shared/SplitFeature";
import { ButtonLink } from "@/components/ui/Button";
import { IconList } from "@/components/ui/IconList";
import { images } from "@/data/images";

import styles from "./FamilySupport.module.css";

const familyPoints = [
  {
    icon: Users,
    title: "Parent involvement",
    text: "Join sessions, share what you see at home and help shape the goals that matter.",
  },
  {
    icon: MessageCircle,
    title: "Open communication",
    text: "Regular, plain-language updates, and a team that is always happy to talk.",
  },
  {
    icon: Compass,
    title: "Practical guidance",
    text: "Coaching and strategies designed to fit the real rhythm of family life.",
  },
  {
    icon: HeartHandshake,
    title: "True collaboration",
    text: "Decisions are made together, with your family's values at the center.",
  },
];

export function FamilySupport() {
  return (
    <SplitFeature
      id="family-support"
      eyebrow="For parents & caregivers"
      title={
        <>
          You are part of the journey, <span className="accent">every step</span> of the way.
        </>
      }
      intro="No one knows your child like you do. We see parents and caregivers as essential partners, and we work to make sure you feel informed, supported and confident from the very first conversation."
      image={images.familySofa}
      secondaryImage={images.siblingsSmiling}
      imageShape="organic"
      imagePosition="45% 50%"
      reverse
    >
      <IconList items={familyPoints} />
      <div className={styles.ctas}>
        <ButtonLink href="/services#parent-caregiver-training" withArrow>
          Caregiver training
        </ButtonLink>
        <ButtonLink href="/contact#families" variant="secondary">
          Talk with our team
        </ButtonLink>
      </div>
    </SplitFeature>
  );
}
