import { CalendarCheck, HeartHandshake, MessagesSquare, Users } from "lucide-react";

import { ServiceDetail } from "@/components/sections/services/ServiceDetail";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import { PageHero } from "@/components/sections/shared/PageHero";
import { SplitFeature } from "@/components/sections/shared/SplitFeature";
import { ButtonLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { IconList } from "@/components/ui/IconList";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { serviceFaqs } from "@/data/faqs";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Our Services",
  description:
    "Explore Everwell's individualized ABA services: early intervention, center-based and in-home therapy, parent and caregiver training, social skills development and school collaboration.",
  path: "/services",
});

const collaboration = [
  {
    icon: Users,
    title: "Shared goal-setting",
    text: "Goals are shaped with your input and reflect what matters most to your family.",
  },
  {
    icon: MessagesSquare,
    title: "Regular check-ins",
    text: "Ongoing conversations keep everyone aligned and give you space to ask questions.",
  },
  {
    icon: CalendarCheck,
    title: "Progress reviews",
    text: "Plans are revisited together and adjusted as your child grows.",
  },
  {
    icon: HeartHandshake,
    title: "Coordinated care",
    text: "With your consent, we can work alongside schools and other providers.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Support that meets your child <span className="accent">where they are.</span>
          </>
        }
        intro={
          <p>
            Every child&rsquo;s path is different, so our services are flexible by design. Many
            families combine several forms of support, shaped around their child&rsquo;s needs and
            their own daily lives.
          </p>
        }
        image={images.friendsTogether}
        imagePosition="50% 35%"
      >
        <nav aria-label="Jump to a service" className={styles.jump}>
          <ul role="list">
            {services.map((service) => (
              <li key={service.slug}>
                <a href={`#${service.slug}`}>
                  <ServiceIcon name={service.icon} />
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <section className={styles.services} aria-label="Service details">
        <div className="container">
          <DemoNotice className={styles.notice}>
            The information on this page is general and educational. It is not medical advice and
            does not describe guaranteed outcomes. Decisions about care should be made with
            qualified professionals.
          </DemoNotice>
          {services.map((service, index) => (
            <ServiceDetail key={service.slug} service={service} index={index} />
          ))}
        </div>
      </section>

      <SplitFeature
        id="family-collaboration"
        tone="sage"
        eyebrow="Family collaboration"
        title={
          <>
            Every service is a <span className="accent">partnership.</span>
          </>
        }
        intro="Whichever services your family chooses, collaboration is built in. You are kept informed, involved and supported throughout."
        image={images.fatherWithChildren}
        imageShape="organic"
        reverse
      >
        <IconList items={collaboration} />
        <div className={styles.ctaRow}>
          <ButtonLink href="/approach" variant="secondary" withArrow>
            How our approach works
          </ButtonLink>
        </div>
      </SplitFeature>

      <FaqSection
        id="service-faqs"
        items={serviceFaqs}
        title={
          <>
            Questions about <span className="accent">our services.</span>
          </>
        }
      />

      <CtaBand
        primary={{ label: "Get Started", href: "/contact" }}
        secondary={{ label: "Ask about availability", href: "/contact#availability" }}
      />
    </>
  );
}
