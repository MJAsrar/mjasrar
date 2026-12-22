import Link from "next/link";
import Booking from "../booking";
import { serviceIndex, treatments } from "../clinic";
import { Closing, PriceCard } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: "Prices" };
export default function Prices() {
  return (
    <>
      <section className={s.wrap}>
        <div className={s.grid}>
          <div className={s.lead}>
            <h1>Prices</h1>
            <p>
              Each mark is one step of the facial. These prices come from the
              clinic’s 2024 price card, so check with reception before you book.
            </p>
          </div>
          <PriceCard />
        </div>
      </section>
      <div className={s.tint}>
        <section className={s.wrap}>
          <div className={s.grid}>
            <div>
              <h2>Priced for you</h2>
              <p>
                Laser, PRP and lifting treatments cost different amounts depending on
                the area and the number of sessions. Ask for the full course price,
                not only the first visit.
              </p>
            </div>
            <ul className={s.quotes}>
              {treatments
                .filter((t) => t.slug !== "aqua-pure-facials")
                .map((t) => (
                  <li key={t.slug}>
                    <Link href={"/demo3/treatments/" + t.slug}>{t.name}</Link>
                    <Booking index={serviceIndex(t.slug)} variant="slot">
                      Book<span className={s.hidden}> {t.name}</span>
                    </Booking>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      </div>
      <Closing />
    </>
  );
}
