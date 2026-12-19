import { Location } from "../shared";
import Link from "next/link";
import s from "../demo.module.css";
export const metadata = { title: "Directions and opening hours" };
export default function Contact() {
  return (
    <>
      <h1 className={s.sr}>Directions and opening hours</h1>
      <Location />
      <section className={s.wrap}>
        <div className={s.grid}>
          <h2>Finding the entrance</h2>
          <div>
            <p>
              Look for Humayun Arcade on Main PWD Road in Block C. Prestige
              Dental Services is on the first floor. The Google Maps plus code
              is <strong>H49Q+CR Islamabad</strong>.
            </p>
            <Link className={s.textLink} href="/demo1/first-visit">
              What to bring →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
