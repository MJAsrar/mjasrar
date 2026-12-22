"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY, COMPANY_SOCIAL, NAV } from "@/lib/site";
import { FOCUSED } from "./SiteHeader";
import WhatsAppLink from "./WhatsAppLink";
import Icon from "./AgencyIcon";
import ProjectLink from "./ProjectLink";
import styles from "./agency.module.css";

export default function SiteFooter() {
  const pathname = usePathname();
  const year = new Date().getFullYear();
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
    <footer className={styles.footer}>
      <div className={styles.frame}>
        {pathname === "/" && (
          <ProjectLink from="footer" className={styles.finalLink}>
            Start a project <Icon name="ne" />
          </ProjectLink>
        )}
        <div className={styles.footLinks}>
          <Link href="/" aria-label="MJAsrar home">
            MJAsrar
          </Link>
          <nav aria-label="Company">
            {NAV.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact">Contact</Link>
          </nav>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <WhatsAppLink from="footer" className={styles.wa} text="Hi Junaid, I’d like to discuss a project.">
            WhatsApp
          </WhatsAppLink>
        </div>
        <div className={styles.legal}>
          <span>
            © {year} {COMPANY.legalName} · {COMPANY.city}, {COMPANY.country}
          </span>
          {COMPANY_SOCIAL.map((link) => (
            <a href={link.href} key={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
