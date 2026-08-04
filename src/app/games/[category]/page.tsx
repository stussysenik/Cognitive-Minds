import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { siteConfig, gamesConfig } from "@/config/site";
import GamesCard from "@/components/games/GamesCard";

// ── Category configuration ──────────────────────────────────────────────────
const CATEGORY_CONFIG = {
  cognitive: {
    title: "All 6 Capgemini Cognitive Games — Free Practice 2026 | Cognitive Minds",
    description:
      "Practice all 6 Capgemini cognitive ability games free. Switch, Digit, Motion, Grid, Inductive & Deductive challenges. No download, no signup. Unlimited practice for 2026 placements.",
    keywords: [
      "capgemini cognitive games",
      "aptitude games",
      "cognitive ability games free",
      "free cognitive games online",
      "placement aptitude practice 2026",
      "switch challenge capgemini",
      "game based aptitude test free",
    ],
    ogTitle: "All 6 Capgemini Cognitive Games — Free Practice 2026 | Cognitive Minds",
    ogDescription:
      "Practice all 6 Capgemini & Cognizant cognitive aptitude games free. No signup, unlimited attempts.",
    ogAlt: "Capgemini Cognitive Games — Cognitive Minds",
    heading: "Cognitive Games",
    heroText: (count: number) => (
      <p className="relative text-sm text-muted-foreground max-w-xl leading-relaxed">
        Practice all{" "}
        <span className="text-foreground font-semibold">{count} cognitive games</span>{" "}
        used in <span className="text-foreground font-semibold">Capgemini &amp; Cognizant</span> game-based
        aptitude rounds. Free online, no download. Each game matches the real assessment format.
      </p>
    ),
    faq: [
      {
        name: "Is the Capgemini game round elimination based?",
        text: "Yes. The Capgemini game-based aptitude test is typically an elimination round. You must clear the cut-off in games like Switch Challenge and Deductive Logic to proceed to the next interview stage.",
      },
      {
        name: "How many games are in the Capgemini cognitive assessment?",
        text: "Usually 4–6 games, most commonly Switch Challenge, Grid Challenge, Digit Challenge, and Deductive/Inductive reasoning puzzles.",
      },
      {
        name: "Are Cognizant GenC games similar to Capgemini?",
        text: "Yes. Both companies often use the same assessment platform (Aon/cut-e). Practicing Switch Challenge and grid-based logic games helps you pass both.",
      },
      {
        name: "Are these cognitive games free to practice?",
        text: "Yes. All cognitive games are completely free.",
      },
    ],
    crossLink: null,
  },
} as const;

type CategoryKey = keyof typeof CATEGORY_CONFIG;
const VALID_CATEGORIES = Object.keys(CATEGORY_CONFIG) as CategoryKey[];

type Props = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return VALID_CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const config = CATEGORY_CONFIG[category as CategoryKey];
  if (!config) return {};

  return {
    title: config.title,
    description: config.description,
    keywords: [...config.keywords],
    alternates: { canonical: `${siteConfig.url}/games/${category}` },
    openGraph: {
      title: config.ogTitle,
      description: config.ogDescription,
      url: `${siteConfig.url}/games/${category}`,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: config.ogAlt,
        },
      ],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const config = CATEGORY_CONFIG[category as CategoryKey];
  if (!config) notFound();

  const categoryGames = gamesConfig.filter((g) => g.category === category);
  const sectionName = category.charAt(0).toUpperCase() + category.slice(1);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faq.map((faq) => ({
      "@type": "Question",
      name: faq.name,
      acceptedAnswer: { "@type": "Answer", text: faq.text },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Games", item: `${siteConfig.url}/games` },
      { "@type": "ListItem", position: 3, name: sectionName, item: `${siteConfig.url}/games/${category}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="max-w-6xl mx-auto px-4 py-12 mt-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-10">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden className="text-border">/</li>
            <li>
              <Link href="/games" className="hover:text-foreground transition-colors">
                Games
              </Link>
            </li>
            <li aria-hidden className="text-border">/</li>
            <li className="text-foreground font-medium">{sectionName}</li>
          </ol>
        </nav>

        {/* Hero */}
        <div className="relative mb-16">
          <h1 className="relative text-4xl md:text-5xl font-bold tracking-tight mb-5 leading-[1.1]">
            {config.heading}
          </h1>
          {config.heroText(categoryGames.length)}

          <div className="relative flex flex-wrap gap-8 mt-8 pt-8 border-t border-border/40">
            {[
              { value: String(categoryGames.length), label: "Games" },
              { value: "Free", label: "Always" },
              { value: "No", label: "Download" },
              { value: "Instant", label: "Results" },
            ].map((s) => (
              <div key={s.label} className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-foreground">{s.value}</span>
                <span className="text-sm text-muted-foreground">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category-specific game cards */}
        <GamesCard />

        {/* FAQ */}
        <section className="border-t border-border/40 pt-12">
          <h2 className="text-2xl font-semibold mb-8">Frequently Asked Questions</h2>
          <dl className="space-y-6">
            {config.faq.map((faq, i) => (
              <div
                key={i}
                className="p-5 rounded-xl border border-border/50 bg-muted/20 hover:border-border/80 transition-colors"
              >
                <dt className="font-semibold text-foreground mb-2">{faq.name}</dt>
                <dd className="text-muted-foreground text-sm leading-relaxed">
                  {faq.text}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </>
  );
}