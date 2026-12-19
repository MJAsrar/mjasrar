import Image from "next/image";
import { Closing, Questions, TextLink } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: "Your first visit" };
const steps = [
  [
    "Before you leave home",
    "Call reception to confirm your time. Bring recent X-rays, records or an existing quote if you have them.",
  ],
  [
    "With the dentist",
    "Describe what’s bothering you and what you’d like to change. Mention any medicines you take.",
  ],
  [
    "Before you decide",
    "Ask for a written estimate and the date of your next visit.",
  ],
];
export default function First() {
  return (
    <>
      <section className={s.wrap}>
        <div className={s.grid}>
          <div className={s.lead}>
            <h1>Your first visit</h1>
            <dl className={s.answers}>
              {steps.map(([when, what]) => (
                <div key={when}>
                  <dt>{when}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
            <TextLink href="/demo1/contact">Find the clinic</TextLink>
          </div>
          <Image
            src="/demos/dental/studio.webp"
            width={900}
            height={700}
            sizes="(max-width:760px) 91vw,44vw"
            alt="Sample photo of a dental treatment room"
          />
        </div>
      </section>
      <div className={s.tint}>
        <Questions />
      </div>
      <Closing />
    </>
  );
}
