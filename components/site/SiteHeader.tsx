"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { NAV } from "@/lib/site";
import Mark from "./Mark";
import ThemeToggle from "./ThemeToggle";
import WhatsAppLink from "./WhatsAppLink";

// Landing pages that paid traffic arrives on: no site menu, so visitors stay on the
// offer, and the header button opens WhatsApp instead of the contact page.
export const FOCUSED = ["/whatsapp-assistant", "/websites"];

export default function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  // Close the mobile menu after navigating.
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const focused = FOCUSED.includes(pathname);

  return (
    <header className="st-head">
      <div className="st-wrap st-head-row">
        <Link href="/" className="st-brand" aria-label="MJAsrar home">
          <Mark size={26} />
          <span>MJAsrar</span>
        </Link>
        {!focused && (
          <nav className="st-nav" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
        )}
        <span className="st-head-end">
          <ThemeToggle />
        </span>
        {focused ? (
          <WhatsAppLink from="header" className="st-btn st-btn-sm">
            WhatsApp us
          </WhatsAppLink>
        ) : (
          <>
            <Link href="/contact" className="st-btn st-btn-sm st-head-cta">
              Start a project
            </Link>
            <details className="st-menu" ref={menu}>
              <summary>Menu</summary>
              <nav aria-label="Main">
                {NAV.map((n) => (
                  <Link key={n.href} href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined}>
                    {n.label}
                  </Link>
                ))}
                <Link href="/contact">Start a project</Link>
              </nav>
            </details>
          </>
        )}
      </div>
    </header>
  );
}
