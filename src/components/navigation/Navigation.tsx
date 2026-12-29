import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants/site";

export function Navigation() {
  return (
    <nav aria-label="Main" className="flex flex-wrap gap-4 bg-charcoal px-6 py-4">
      <Link href="/" className="mr-auto font-semibold">
        {SITE.name}
      </Link>
      {NAV_LINKS.map((link) => (
        <Link key={link} href={`/${link}`} className="capitalize hover:text-accent">
          {link}
        </Link>
      ))}
    </nav>
  );
}
