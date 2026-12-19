"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Navigation() {
  const path = usePathname();
  return (
    <nav aria-label="Clinic">
      {[
        ["treatments", "Treatments"],
        ["pricing", "Fees"],
        ["dentists", "Dentists"],
        ["first-visit", "First visit"],
        ["contact", "Find us"],
      ].map(([slug, title]) => (
        <Link
          key={slug}
          href={"/demo1/" + slug}
          aria-current={path.startsWith("/demo1/" + slug) ? "page" : undefined}
        >
          {title}
        </Link>
      ))}
    </nav>
  );
}
