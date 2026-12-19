import Link from "next/link";
import { Dentists } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: "Our dentists" };
const profile = [
  ["Name and role", "Who the dentist is and the treatments they focus on."],
  ["Qualifications", "Degrees, training and years in practice."],
  ["PMDC registration", "A number patients can check for themselves."],
  ["Days at the clinic", "So patients can book with the dentist they prefer."],
];
export default function Page() {
  return (
    <>
      <Dentists page />
      <div className={s.tint}>
        <section className={s.wrap}>
          <div className={s.grid}>
            <div>
              <h2>What each profile will show</h2>
              <Link className={s.textLink} href="/demo1/book">
                Book a visit →
              </Link>
            </div>
            <dl className={s.profile}>
              {profile.map(([title, text]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </>
  );
}
