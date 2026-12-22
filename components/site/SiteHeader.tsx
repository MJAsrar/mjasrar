"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { NAV, type ProductLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import Icon from "./AgencyIcon";
import Mark from "./Mark";
import ProjectLink from "./ProjectLink";
import ThemeToggle from "./ThemeToggle";
import WhatsAppLink from "./WhatsAppLink";
import styles from "./agency.module.css";

export const FOCUSED = ["/whatsapp-assistant", "/websites"];

function Navigation({ products, pathname }: { products: ProductLink[]; pathname: string }) {
  const [expanded, setExpanded] = useState(false);
  const [mobile, setMobile] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const hamburger = useRef<HTMLButtonElement>(null);

  function close() {
    setExpanded(false);
    setMobile(false);
  }
  useEffect(() => {
    if (!expanded && !mobile) return;
    function dismiss(e: Event) {
      const target = e.target as Node;
      if (!list.current?.contains(target)) setExpanded(false);
      if (!nav.current?.contains(target) && !hamburger.current?.contains(target)) setMobile(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (expanded) {
        setExpanded(false);
        trigger.current?.focus();
      } else if (mobile) {
        setMobile(false);
        hamburger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded, mobile]);
  return (
    <>
      <button
        ref={hamburger}
        className={styles.hamburger}
        aria-label={mobile ? "Close navigation" : "Open navigation"}
        aria-expanded={mobile}
        aria-controls="agency-nav"
        onClick={() => (mobile ? close() : setMobile(true))}
      >
        <Icon name={mobile ? "close" : "menu"} />
      </button>
      <nav ref={nav} id="agency-nav" className={styles.nav} aria-label="Main" data-open={mobile}>
        {NAV.map((n) => (
          <Fragment key={n.href}>
            <Link
              href={n.href}
              aria-current={pathname === n.href || pathname.startsWith(n.href + "/") ? "page" : undefined}
              onClick={close}
            >
              {n.label}
            </Link>
            {n.href === "/work" && (
              <div className={styles.product} ref={list}>
                <button
                  ref={trigger}
                  aria-expanded={expanded}
                  aria-controls="product-links"
                  onClick={() => setExpanded(!expanded)}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowDown") return;
                    e.preventDefault();
                    setExpanded(true);
                    requestAnimationFrame(() => list.current?.querySelector("a")?.focus());
                  }}
                >
                  Products <Icon name="chevron" />
                </button>
                <div
                  id="product-links"
                  className={styles.menu}
                  hidden={!expanded}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
                    e.preventDefault();
                    const links = Array.from(e.currentTarget.querySelectorAll("a"));
                    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
                    links[(index + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length]?.focus();
                  }}
                >
                  {products.map((p) => (
                    <a
                      key={p.slug}
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        trackEvent("Product opened", "product_click", { product: p.slug, from: "header" });
                        close();
                      }}
                    >
                      <Icon name={p.icon} />
                      <span>
                        {p.name}
                        <small>{p.description}</small>
                      </span>
                      <Icon name="ne" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </Fragment>
        ))}
        <div className={styles.mobileTheme}>
          Appearance <ThemeToggle />
        </div>
      </nav>
    </>
  );
}

export default function SiteHeader({ products }: { products: ProductLink[] }) {
  const pathname = usePathname();
  if (FOCUSED.includes(pathname)) {
    return (
      <header className="st-head">
        <div className="st-wrap st-head-row">
          <Link href="/" className="st-brand" aria-label="MJAsrar home">
            <Mark size={26} />
            <span>MJAsrar</span>
          </Link>
          <span className="st-head-end">
            <ThemeToggle />
          </span>
          <WhatsAppLink from="header" className="st-btn st-btn-sm">
            WhatsApp us
          </WhatsAppLink>
        </div>
      </header>
    );
  }
  return (
    <header className={"agency-header " + styles.header}>
      <div className={styles.bar}>
        <Link href="/" className={styles.logo} aria-label="MJAsrar home">
          <Image src="/brand/mjasrar-logo.svg" alt="MJAsrar" width={148} height={37} unoptimized />
        </Link>
        <Navigation key={pathname} products={products} pathname={pathname} />
        <div className={styles.end}>
          <span className={styles.theme}>
            <ThemeToggle />
          </span>
          <ProjectLink from="header" className={styles.talk}>
            Start a project <Icon name="ne" />
          </ProjectLink>
        </div>
      </div>
    </header>
  );
}
