import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import InductiveGame from "./InductiveGame";

export const metadata: Metadata = {
  title: "Inductive Challenge | Visual Pattern Reasoning | Cognitive Minds",
  description:
    "Practice inductive reasoning for Capgemini & Cognizant placement tests. Find which figures follow the same rule — pattern recognition under time pressure.",
  alternates: {
    canonical: `${siteConfig.url}/play/inductive-challenge`,
  },
  openGraph: {
    title: "Inductive Challenge | Cognitive Minds",
    description:
      "Visual reasoning game for Capgemini placement prep. Find pairs of figures that follow the same pattern rule.",
    url: `${siteConfig.url}/play/inductive-challenge`,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Inductive Challenge — Cognitive Minds",
      },
    ],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Inductive Challenge",
  operatingSystem: "Web",
  applicationCategory: "EducationalApplication",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: `${siteConfig.url}/play/inductive-challenge`,
  description:
    "Visual inductive reasoning game for Capgemini and Cognizant placement test practice.",
};

export default async function InductiveChallengePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <InductiveGame />
    </>
  );
}
