"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY, COMPANY_SOCIAL, NAV, SERVICES } from "@/lib/site";
import Mark from "./Mark";
import { FOCUSED } from "./SiteHeader";
import WhatsAppLink from "./WhatsAppLink";

export default function SiteFooter() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  // Offer pages keep visitors on the offer: legal line and WhatsApp only.
  if (FOCUSED.includes(pathname)) {
    return (
      <footer className="st-foot">
        <div className="st-wrap foot-row">
          <span>
            © {year} {COMPANY.legalName}, {COMPANY.city}
          </span>
          <WhatsAppLink from="footer" className="st-link">
            WhatsApp us
          </WhatsAppLink>
        </div>
      </footer>
    );
  }

  return (
    <footer className="st-foot st-foot-full">
      <div className="st-wrap">
        <div className="foot-grid">
          <div className="foot-about">
            <Link href="/" className="st-brand" aria-label="MJAsrar home">
              <Mark size={24} />
              <span>MJAsrar</span>
            </Link>
            <p>
              A team of three in {COMPANY.city} building AI assistants and software for businesses worldwide. Projects from
              $300.
            </p>
          </div>
          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`}>{s.short}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </li>
              <li>
                <WhatsAppLink
                  from="footer"
                  className=""
                  text="Hi MJAsrar, I saw your website and I’d like to talk about a project."
                >
                  WhatsApp
                </WhatsAppLink>
              </li>
              {COMPANY_SOCIAL.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="foot-legal">
          <div className="foot-row">
            <span>
              © {year} {COMPANY.legalName}
            </span>
            <span>
              {COMPANY.city}, {COMPANY.country} · {COMPANY.timezone}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
