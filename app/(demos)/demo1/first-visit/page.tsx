import Link from "next/link";
import Image from "next/image";
import { Questions } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: "Your first visit" };
export default function First() {
  return (
    <>
      <section className={s.wrap}>
        <div className={s.grid}>
          <div className={s.lead}>
            <small>Patient guide</small>
            <h1>Your first visit</h1>
            <h3>Before you leave</h3>
            <p>
              Confirm your appointment with reception. Bring recent X-rays,
              records or an existing quote if you have them.
            </p>
            <h3>At the clinic</h3>
            <p>
              Describe what’s bothering you and what you’d like to change. Ask
              which options fit your schedule and budget.
            </p>
            <h3>Before you decide</h3>
            <p>
              Ask for a written estimate and the date of your next visit. Keep
              both with your treatment notes.
            </p>
            <Link className={s.textLink} href="/demo1/contact">
              Find the clinic →
            </Link>
          </div>
          <Image
            src="/demos/dental/studio.webp"
            width={900}
            height={700}
            sizes="(max-width:760px) 91vw,44vw"
            alt="Illustrative dental treatment room"
          />
        </div>
      </section>
      <Questions />
    </>
  );
}
