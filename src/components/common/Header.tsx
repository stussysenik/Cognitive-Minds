import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center justify-between px-4 md:px-6 max-w-7xl mx-auto">
        <Link href="/" className="font-bold text-lg tracking-tight">
          Cognitive Minds
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/games" className="text-muted-foreground hover:text-foreground transition-colors">
            Games
          </Link>
        </nav>
      </div>
    </header>
  );
}
