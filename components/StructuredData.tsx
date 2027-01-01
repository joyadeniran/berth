import { CONTACT_EMAIL } from "@/lib/contact";
import { origin, socials } from "@/lib/studio";

export const agency = {
  "@type": "Organization",
  "@id": origin + "/#organization",
  name: "Berth Tech Agency",
  alternateName: "Berth Agency",
  legalName: "Berth Technologies",
  url: origin,
  logo: origin + "/assets/logo-dark-ink.svg",
  email: CONTACT_EMAIL,
  telephone: "+2348165807581",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  sameAs: socials.map(([, href]) => href),
};

export function StructuredData({ entries }: { entries: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": entries,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
