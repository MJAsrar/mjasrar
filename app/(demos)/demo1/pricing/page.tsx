import { treatments } from "../clinic";
import Link from "next/link";
import Booking from "../booking";
import s from "../demo.module.css";
export const metadata = { title: "Treatment fees" };
export default function Fees() {
  return (
    <section className={s.wrap}>
      <div className={s.lead}>
        <small>Planning your visit</small>
        <h1>Treatment fees</h1>
        <p>
          These are example fees. Consultations cover the visit only, and any
          treatment is quoted separately.
        </p>
      </div>
      <div className={s.fees}>
        {treatments.map((t, i) => (
          <div key={t.slug}>
            <Link href={"/demo1/treatments/" + t.slug}>{t.name} ↗</Link>
            <span>{t.minutes} min</span>
            <strong>Rs {t.price}</strong>
            <Booking index={i}>Choose a time</Booking>
          </div>
        ))}
      </div>
      <h2 className={s.after}>Comparing quotes?</h2>
      <p>
        Ask for a breakdown of imaging, treatment and follow-up costs. For
        implants, check whether the final crown is included.
      </p>
      <Link className={s.textLink} href="/demo1/treatments/implants">
        Explore implant consultations →
      </Link>
    </section>
  );
}
