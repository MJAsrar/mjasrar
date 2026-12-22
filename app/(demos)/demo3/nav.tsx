"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import Icon from "./icons";
import s from "./demo.module.css";
const pages = [
  ["treatments", "Treatments"],
  ["prices", "Prices"],
  ["doctor", "Doctor"],
  ["first-visit", "First visit"],
  ["contact", "Find us"],
];
export default function Navigation() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const links = pages.map(([slug, title]) => (
    <Link
      key={slug}
      href={"/demo3/" + slug}
      aria-current={path.startsWith("/demo3/" + slug) ? "page" : undefined}
      onClick={() => menu.current?.close()}
    >
      {title}
    </Link>
  ));
  return (
    <>
      <nav aria-label="Clinic">{links}</nav>
      <Link className={s.bookLink} href="/demo3/book">
        Book a visit
      </Link>
      <button
        className={s.menuButton}
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
      >
        Menu
        <Icon type="menu" />
      </button>
      <dialog
        ref={menu}
        className={s.menu}
        aria-label="Menu"
        onClick={(e) => e.target === menu.current && menu.current.close()}
      >
        <div>
          <button className={s.menuButton} onClick={() => menu.current?.close()}>
            Close
            <Icon type="close" />
          </button>
          {links}
        </div>
      </dialog>
    </>
  );
}
