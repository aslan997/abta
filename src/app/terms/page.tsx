import { LegalPage } from "@/components/sections/shared/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata({
    title: "Terms of Use",
    description: "Placeholder terms of use for the Everwell Behavioral Care demonstration website.",
    path: "/terms",
  }),
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="The terms that would govern use of this website. Placeholder content only."
    >
      <h2>About this website</h2>
      <p>
        This website presents a fictional brand, Everwell Behavioral Care, for demonstration
        purposes. Names, locations, profiles and contact details are illustrative and do not refer
        to a real organization.
      </p>

      <h2>Not medical advice</h2>
      <p>
        Content on this website is general and educational. It is not medical advice and should not
        be relied on to make decisions about any individual&rsquo;s care. Always seek guidance
        from qualified healthcare professionals.
      </p>

      <h2>No guarantees</h2>
      <p>
        Descriptions of services and approaches are illustrative and do not represent promises of
        availability, insurance coverage or particular outcomes.
      </p>

      <h2>Imagery</h2>
      <p>
        Photographs are used under the Unsplash License for demonstration purposes and do not depict
        real clients, staff or facilities.
      </p>
    </LegalPage>
  );
}
