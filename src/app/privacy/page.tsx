import { LegalPage } from "@/components/sections/shared/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata({
    title: "Privacy Policy",
    description: "Placeholder privacy policy for the Everwell Behavioral Care demonstration website.",
    path: "/privacy",
  }),
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How this demonstration website handles information. Placeholder content only."
    >
      <h2>Demonstration status</h2>
      <p>
        Everwell Behavioral Care is a fictional organization, and this website exists to
        demonstrate design and development capabilities. It is not a healthcare provider and does
        not deliver services.
      </p>

      <h2>Information submitted through forms</h2>
      <p>
        The contact form on this website runs in demonstration mode. Entries are validated in your
        browser but are not transmitted, emailed or stored by the website.
      </p>
      <p>
        The form is intended for general enquiries only. It must never be used to share protected
        health information, including:
      </p>
      <ul>
        <li>Diagnoses, medical histories or treatment records</li>
        <li>Insurance identification numbers</li>
        <li>Clinical documents or other sensitive personal information</li>
      </ul>

      <h2>Before real-world use</h2>
      <p>
        Any production version of this website would require a complete privacy policy reviewed by
        qualified counsel, an approved and secure data-handling process, and appropriate consent,
        retention and security practices.
      </p>
    </LegalPage>
  );
}
