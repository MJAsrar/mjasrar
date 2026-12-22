import Image from "next/image";
import { clinic } from "../clinic";
import { Closing, ReviewLink, TextLink, Topics } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: clinic.doctor };
const ask = [
  "Will the doctor do my treatment, or someone else on the team?",
  "What is your PMDC registration number?",
  "How often do you do this treatment?",
  "What could go wrong, and who do I call if it does?",
];
export default function Doctor() {
  return (
    <>
      <section className={s.wrap}>
        <div className={s.grid + " " + s.top}>
          <div className={s.lead}>
            <h1 translate="no">{clinic.doctor}</h1>
            <p>
              Lavender Aesthetics is {clinic.doctor}’s clinic. Start with a
              conversation about your skin or hair, and decide on a treatment after
              that.
            </p>
            <p className={s.note}>
              The doctor’s photo, qualifications and registration number will be added
              with the clinic.
            </p>
            <TextLink href="/demo3/book">Book a visit</TextLink>
          </div>
          <Image
            src="/demos/lavender/consult.webp"
            width={1200}
            height={800}
            sizes="(max-width: 760px) 92vw, 46vw"
            alt="Sample picture of a clinic consulting room"
          />
        </div>
      </section>
      <div className={s.tint}>
        <section className={s.wrap}>
          <div className={s.grid}>
            <div>
              <h2>Fair questions before any procedure</h2>
              <p>A good clinic will be happy to answer all of these.</p>
            </div>
            <ul className={s.list}>
              {ask.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
      <section className={s.wrap}>
        <div className={s.grid}>
          <div>
            <h2>What patients mention</h2>
            <p>
              Topics from the clinic’s {clinic.reviews} Google reviews, with how often
              each one comes up.
            </p>
            <ReviewLink />
          </div>
          <Topics />
        </div>
      </section>
      <Closing />
    </>
  );
}
