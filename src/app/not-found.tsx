import type { Metadata } from "next";

import { PageHero } from "@/components/sections/shared/PageHero";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title={
        <>
          This page has <span className="accent">wandered off.</span>
        </>
      }
      intro={<p>The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.</p>}
    >
      <ButtonLink href="/" withArrow>
        Back to home
      </ButtonLink>
      <ButtonLink href="/contact" variant="secondary">
        Contact us
      </ButtonLink>
    </PageHero>
  );
}
