import React from "react";
import { Separator } from "../ui/separator";
import Link from "next/link";
import { Brain, Mail } from "lucide-react";
import { footerNavItems } from "@/config/navigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden mt-20">
      <div
        className="absolute inset-x-0 top-0 h-[200px] z-[1] pointer-events-none"
        style={{ background: "linear-gradient(to bottom, black, transparent)" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/75 z-[1]" aria-hidden="true" />

      <div className="relative z-10 container mx-auto px-4 pt-16 pb-10 md:pt-20 md:pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
              <div className="p-2 rounded-lg bg-white/10 group-hover:bg-white/15 transition-colors">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Blync</span>
            </Link>
            <p className="text-sm text-white/50 mb-6 max-w-sm leading-relaxed">
              Master cognitive ability tests with our scientifically designed practice platform. Prepare for Capgemini, Cognizant, and other placement assessments.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm text-white/80">Games</h3>
            <ul className="space-y-3">
              {footerNavItems.games.slice(0, 5).map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/45 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm text-white/80">Company</h3>
            <ul className="space-y-3">
              {footerNavItems.resources.slice(3).map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/45 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm text-white/80">Resources</h3>
            <ul className="space-y-3">
              {footerNavItems.resources.slice(0, 3).map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/45 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm text-white/80">Legal</h3>
            <ul className="space-y-3">
              {footerNavItems.legal.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/45 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="mb-8 bg-white/10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-sm text-white/40">
            © {currentYear} Blync. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-sm text-white/40">
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
