"use client";

import { navbarConfig } from "@/data/Header";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { GitHubStarsButton } from "../ui/shadcn-io/github-stars-button";

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div className="w-5 h-4 flex flex-col justify-between relative" aria-hidden="true">
      <span
        className={cn(
          "block h-0.5 bg-foreground rounded-full transition-all duration-200 origin-center",
          open && "rotate-45 translate-y-[7.5px]"
        )}
      />
      <span
        className={cn(
          "block h-0.5 bg-foreground rounded-full transition-all duration-150",
          open && "opacity-0 scale-x-0"
        )}
      />
      <span
        className={cn(
          "block h-0.5 bg-foreground rounded-full transition-all duration-200 origin-center",
          open && "-rotate-45 -translate-y-[7.5px]"
        )}
      />
    </div>
  );
}

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const altText = pathname === "/" ? "Blync" : "Dashboard";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const close = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden transition-opacity duration-200"
          onClick={close}
          aria-hidden="true"
        />
      )}

      <header className="fixed top-4 inset-x-0 z-50 flex flex-col items-center px-4">
        <div
          className={cn(
            "w-full md:max-w-7xl flex items-center justify-between px-5 h-14 md:h-16 rounded-full border transition-colors duration-300",
            scrolled || mobileOpen
              ? "bg-background/95 backdrop-blur-xl border-border/60 shadow-lg shadow-black/10"
              : "bg-background/20 backdrop-blur-md border-border/20"
          )}
        >
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="relative w-10 h-10 md:w-12 md:h-12 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={navbarConfig.logo.src}
                alt="Blync logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="font-bold text-base md:text-xl tracking-tight text-foreground">
              {altText}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navbarConfig.navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative text-sm font-medium py-1.5 px-3 rounded-lg transition-colors duration-200",
                    isActive
                      ? "text-foreground bg-white/10"
                      : "text-foreground/60 hover:text-foreground hover:bg-white/5"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden md:flex">
              <GitHubStarsButton username="blyncgames" repo="BlyncWeb" />
            </div>

            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full hover:bg-muted transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <HamburgerIcon open={mobileOpen} />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden absolute top-[72px] inset-x-4 rounded-2xl bg-background/95 backdrop-blur-xl border border-border/50 shadow-2xl overflow-hidden">
            <nav className="flex flex-col p-3 gap-1">
              {navbarConfig.navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={close}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-150",
                      isActive
                        ? "bg-white/10 text-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <span className="w-1 h-4 bg-foreground rounded-full shrink-0" />
                    )}
                    <span className={cn(!isActive && "ml-4")}>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="px-4 pb-4 pt-1 border-t border-border/40 flex flex-col gap-6">
              <GitHubStarsButton
                username="blyncgames"
                repo="BlyncWeb"
                className="w-full justify-center"
              />
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export default React.memo(Navbar);
