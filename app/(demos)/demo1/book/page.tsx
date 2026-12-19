import Link from "next/link";
import Booking from "../booking";
import s from "../demo.module.css";
export const metadata = { title: "Book a visit" };
export default function Book() {
  return (
    <section className={s.wrap}>
      <div className={s.grid}>
        <div className={s.lead}>
          <small>Prestige Dental Services</small>
          <h1>Book a visit</h1>
          <p>
            Choose a consultation and a time in Islamabad. You can review the
            fee and change your selection before the final step.
          </p>
          <Link className={s.textLink} href="/demo1/contact">
            Main PWD Road ↗
          </Link>
          <p className={s.note}>
            Booking preview only. Times and fees are examples. No personal
            details are collected and no appointment is sent.
          </p>
        </div>
        <Booking inline />
      </div>
    </section>
  );
}
