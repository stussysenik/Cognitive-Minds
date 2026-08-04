import type { Metadata } from "next";
import { siteConfig, gamesConfig } from "@/config/site";
import Link from "next/link";
import GamesCard from "@/components/games/GamesCard";

export const metadata: Metadata = {
  title: "Free Cognitive Games Online — Brain Training & Aptitude Practice",
  description:
    "Play free cognitive games online. Practice memory, deductive reasoning, pattern recognition & number sequences. Perfect for Capgemini & Cognizant placement prep. Free, no download.",
  keywords: [
    "free cognitive games online",
    "memory games online free",
    "brain training games",
    "placement aptitude games",
    "capgemini game practice",
  ],
  alternates: { canonical: `${siteConfig.url}/games` },
  openGraph: {
    title: "Free Cognitive Games Online | Cognitive Minds",
    description:
      "Play free cognitive games for Capgemini & Cognizant placement prep. Memory, deductive, pattern games.",
    url: `${siteConfig.url}/games`,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Cognitive Minds — Free Cognitive Games Online",
      },
    ],
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Free Cognitive Games Online",
  description:
    "Free online cognitive games for Capgemini & Cognizant placement aptitude test practice.",
  url: `${siteConfig.url}/games`,
  numberOfItems: gamesConfig.length,
  itemListElement: gamesConfig.map((game, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: game.name,
    url: `${siteConfig.url}/games/${game.category}/${game.slug}`,
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
    { "@type": "ListItem", position: 2, name: "Games", item: `${siteConfig.url}/games` },
  ],
};

export default function GamesHubPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12 mt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-10">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden className="text-border">/</li>
          <li className="text-foreground font-medium">Games</li>
        </ol>
      </nav>
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5 leading-[1.1]">
        Cognitive Games
      </h1>
      <p className="relative text-sm text-muted-foreground max-w-xl leading-relaxed mb-10">
        Practice all{" "}
        <span className="text-foreground font-semibold">{gamesConfig.length} cognitive games</span>{" "}
        used in Capgemini & Cognizant game-based aptitude rounds.
        Free online, no download. Each game matches the real assessment format.
      </p>
      <GamesCard />
    </main>
  );
}
