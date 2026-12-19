import Link from "next/link";
import Navigation from "./nav";
import s from "./demo.module.css";
export const metadata = {
  title: {
    default: "Prestige Dental Services | PWD, Islamabad",
    template: "%s | Prestige Dental Services",
  },
  robots: { index: false, follow: false },
};
function Logo() {
  return (
    <Link href="/demo1" className={s.logo}>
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
      <div className={s.plum}>
        <header className={s.wrap}>
          <Logo />
          <Navigation />
          <Link className={s.bookLink} href="/demo1/book">
            Book a visit ↗
          </Link>
        </header>
      </div>
      <main>{children}</main>
      <div className={s.callBar}>
        <a href="tel:+923244060777">Call the clinic</a>
        <Link href="/demo1/book">Book a visit</Link>
      </div>
      <footer className={s.wrap}>
        <Logo />
        <div className={s.footLinks}>
          <a href="tel:+923244060777">0324 4060777</a>
          <Link href="/demo1/treatments/implants">Dental implants</Link>
          <Link href="/demo1/treatments/gum-care">Gum care</Link>
          <Link href="/demo1/dentists">Dentists</Link>
          <Link href="/demo1/first-visit#questions">FAQs</Link>
          <Link href="/demo1/contact">Directions</Link>
        </div>
        <span className={s.disclosure}>
          Independent concept by <Link href="/">MJAsrar</Link>. Illustrative
          photos, treatments, fees and appointments. No requests are sent to the
          clinic.
        </span>
      </footer>
    </div>
  );
}
