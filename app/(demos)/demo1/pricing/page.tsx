import Link from "next/link";
import Booking from "../booking";
import { fee, groups, treatments } from "../clinic";
import { Closing } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: "Treatment fees" };
export default function Fees() {
  return (
    <>
      <section className={s.wrap}>
        <div className={s.lead}>
          <h1>Treatment fees</h1>
          <p>
            These are sample fees, not the clinic’s prices. Consultations cover
            the visit only, and any treatment is quoted separately.
          </p>
        </div>
        {groups.map((group) => (
          <div className={s.fees} key={group}>
            <h2>{group}</h2>
            {treatments.map(
              (t, i) =>
                t.group === group && (
                  <div key={t.slug}>
                    <Link href={"/demo1/treatments/" + t.slug}>{t.name}</Link>
                    <span>{t.minutes}&nbsp;min</span>
                    <strong>{fee(t.price)}</strong>
                    <Booking index={i} variant="slot">
                      Choose a time
                    </Booking>
                  </div>
                ),
            )}
          </div>
        ))}
      </section>
      <div className={s.tint}>
        <section className={s.wrap}>
          <div className={s.grid}>
            <h2>Comparing quotes?</h2>
            <p>
              Ask each clinic for a breakdown of X-rays, treatment and follow-up
              costs. For implants, check whether the final crown is included.
            </p>
          </div>
        </section>
      </div>
      <Closing />
    </>
  );
}
