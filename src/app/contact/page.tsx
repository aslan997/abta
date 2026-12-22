import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactExperience } from "@/components/contact/ContactExperience";
import { PageHero } from "@/components/sections/shared/PageHero";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { placeholderContact, site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Contact & Get Started",
  description:
    "Get in touch with Everwell Behavioral Care. Send a general enquiry about our ABA services, availability in your area or careers.",
  path: "/contact",
});

const contactDetails = [
  { icon: Phone, label: "Phone", value: placeholderContact.phone },
  { icon: Mail, label: "Email", value: placeholderContact.email },
  { icon: Clock, label: "Hours", value: placeholderContact.hours },
  { icon: MapPin, label: "Service area", value: `Families across ${site.region}` },
];

const nextSteps = [
  "We read your message and note any questions you have.",
  "A member of our team reaches out to arrange a relaxed first conversation.",
  "Together, we talk through options and what next steps could look like.",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & get started"
        title={
          <>
            Let&rsquo;s start with a <span className="accent">conversation.</span>
          </>
        }
        intro={
          <p>
            Reaching out is often the hardest step, and you don&rsquo;t need to have everything
            figured out. Choose the option that fits best, and send us a short, general message.
          </p>
        }
      />

      <section className={styles.section} aria-label="Enquiry options and form">
        <div className="container">
          <ContactExperience>
            <div className={styles.info}>
              <h2 className={styles.infoTitle}>Contact details</h2>
              <dl className={styles.details}>
                {contactDetails.map(({ icon: Icon, label, value }) => (
                  <div key={label} className={styles.detail}>
                    <dt>
                      <Icon aria-hidden="true" />
                      {label}
                    </dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <DemoNotice title="Placeholder contact information">
                These details are fictional placeholders for this demonstration website and are
                not monitored.
              </DemoNotice>

              <h2 className={styles.infoTitle}>What happens next</h2>
              <ol role="list" className={styles.steps}>
                {nextSteps.map((step, index) => (
                  <li key={step}>
                    <span aria-hidden="true">{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
              <p className={styles.note}>
                In a real deployment, this is how follow-up could work. In this demo, no message is
                sent.
              </p>
            </div>
          </ContactExperience>
        </div>
      </section>
    </>
  );
}
