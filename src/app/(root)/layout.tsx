
import { Metadata } from "next";
import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import { siteConfig } from "@/config/site";
import type { User } from "@/types/user";

export const metadata: Metadata = {
   title: "Free Game-Based Aptitude Practice for Capgemini & Cognizant | Blync",
   description:
      "Practice Capgemini game-based aptitude tests online. Play Switch, Grid, Digit, Motion, Inductive & Deductive challenges — the exact cognitive games used in Capgemini & Cognizant placement rounds. No signup needed.",
   keywords: [
      "capgemini gaming",
      "capgemini games",
      "capgemini game based aptitude",
      "game based aptitude test",
      "capgemini cognitive ability games",
      "game based aptitude test free practice",
      "aptitude games",
      "capgemini gaming round",
   ],
   alternates: {
      canonical: siteConfig.url,
   },
};


export default async function HomeLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <>
         <Header />
         <main className="">
            {children}
         </main>
         <Footer />
      </>
   );
}
