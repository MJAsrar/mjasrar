import { Instrument_Sans } from "next/font/google";
import Link from "next/link";
import { clinic } from "./clinic";
import Icon from "./icons";
import Navigation from "./nav";
import s from "./demo.module.css";
const face = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--face",
});
export const metadata = {
  title: {
    default: "Lavender Aesthetics | Skin, laser and hair clinic in F-7, Islamabad",
    template: "%s | Lavender Aesthetics",
  },
  description:
    "Facials, laser and PRP in Jinnah Super, F-7, Islamabad. Open Monday to Saturday, 11 am to 8 pm.",
  robots: { index: false, follow: false },
};
export const viewport = { themeColor: "#1b191c", viewportFit: "cover" as const };
export default function ClinicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={face.variable + " " + s.site}>
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <header className={s.header}>
        <div className={s.wrap}>
          <Link href="/demo3" className={s.logo} translate="no">
            Lavender Aesthetics
          </Link>
          <Navigation />
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className={s.footer}>
        <div className={s.wrap}>
          <Link href="/demo3" className={s.logo} translate="no">
            Lavender Aesthetics
          </Link>
          <ul>
            <li>
              <a href={clinic.tel}>{clinic.phone}</a>
            </li>
            <li>
              <Link href="/demo3/treatments">Treatments</Link>
            </li>
            <li>
              <Link href="/demo3/prices">Prices</Link>
            </li>
            <li>
              <Link href="/demo3/first-visit">First visit</Link>
            </li>
            <li>
              <Link href="/demo3/contact">Directions</Link>
            </li>
          </ul>
          <p>
            Independent design concept by <Link href="/">MJAsrar</Link>, not yet
            approved by the clinic. The film, pictures, treatment list and
            appointment times are samples, and prices come from a 2024 price card.
            No requests are sent to the clinic.
          </p>
        </div>
      </footer>
      <div className={s.callBar} role="region" aria-label="Call or book">
        <a href={clinic.tel}>
          <Icon type="phone" />
          Call
        </a>
        <Link href="/demo3/book">Book a visit</Link>
      </div>
    </div>
  );
}
