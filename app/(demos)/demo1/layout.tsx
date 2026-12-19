import Link from "next/link";
import Navigation from "./nav";
import { clinic } from "./clinic";
import Icon from "./icons";
import s from "./demo.module.css";
export const metadata = {
  title: {
    default: "Prestige Dental Services | PWD, Islamabad",
    template: "%s | Prestige Dental Services",
  },
  description:
    "Dental clinic on Main PWD Road, Islamabad. Open Monday to Saturday, 2 pm to 8 pm.",
  robots: { index: false, follow: false },
};
export const viewport = { themeColor: "#102f34", viewportFit: "cover" as const };
function Logo() {
  return (
    <Link href="/demo1" className={s.logo} translate="no">
      Prestige
      <span>
        Dental
        <br />
        Services
      </span>
    </Link>
  );
}
export default function ClinicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={s.site}>
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <div className={s.dark}>
        <header className={s.wrap}>
          <Logo />
          <Navigation />
          <Link className={s.bookLink} href="/demo1/book">
            Book a visit
          </Link>
        </header>
      </div>
      <main id="main">{children}</main>
      <div className={s.callBar} role="region" aria-label="Call or book">
        <a href={clinic.tel}>
          <Icon type="phone" />
          Call
        </a>
        <Link href="/demo1/book">Book a visit</Link>
      </div>
      <footer className={s.wrap}>
        <Logo />
        <div className={s.footLinks}>
          <a href={clinic.tel}>{clinic.phone}</a>
          <Link href="/demo1/treatments">Treatments</Link>
          <Link href="/demo1/pricing">Fees</Link>
          <Link href="/demo1/first-visit#questions">Questions</Link>
          <Link href="/demo1/contact">Directions</Link>
        </div>
        <p className={s.disclosure}>
          Independent design concept by <Link href="/">MJAsrar</Link>, not yet
          approved by the clinic. Photos, fees and appointment times are
          samples. No requests are sent to the clinic.
        </p>
      </footer>
    </div>
  );
}
