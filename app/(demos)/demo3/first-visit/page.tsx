import Image from "next/image";
import { clinic } from "../clinic";
import { Closing, TextLink } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: "Your first visit" };
const plan = [
  [
    "Before you leave home",
    "Take a photo of every cream and medicine you use. If you’ve had laser, peels or injections before, note roughly when.",
  ],
  [
    "At the clinic",
    "Say what bothers you most, in your own words. The doctor looks at your skin or scalp in good light and explains the options.",
  ],
  [
    "Before you decide",
    "Ask for the price of the full course and how long you should wait before judging the result. You can go home and think about it.",
  ],
];
const faq = [
  [
    "Can I come after work?",
    "Yes. The clinic is open until 8\u00a0pm from Monday to Saturday.",
  ],
  [
    "Is it open on Sunday?",
    "No. It opens again on Monday at 11\u00a0am.",
  ],
  [
    "I’m pregnant or breastfeeding. Can I still come?",
    "Tell the clinic before you book. Some treatments should wait, and the doctor can tell you which.",
  ],
  [
    "I have a wedding coming up. When should I start?",
    "As early as you can. Laser and PRP work over several sessions, and your skin needs time to settle before the day.",
  ],
];
export default function First() {
  return (
    <>
      <section className={s.wrap}>
        <div className={s.grid + " " + s.top}>
          <div className={s.lead}>
            <h1>Your first visit</h1>
            <dl className={s.answers}>
              {plan.map(([when, what]) => (
                <div key={when}>
                  <dt>{when}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
            <TextLink href="/demo3/contact">Find the clinic</TextLink>
          </div>
          <Image
            src="/demos/lavender/lounge.webp"
            width={1200}
            height={800}
            sizes="(max-width: 760px) 92vw, 46vw"
            alt="Sample picture of a clinic lounge with orange armchairs and dark panels"
          />
        </div>
      </section>
      <div className={s.tint}>
        <section className={s.wrap} id="questions">
          <div className={s.grid}>
            <div>
              <h2>Questions people ask</h2>
              <p>
                For anything else, call{" "}
                <a className={s.inlineLink} href={clinic.tel}>
                  {clinic.phone}
                </a>
                .
              </p>
            </div>
            <dl className={s.answers}>
              {faq.map(([q, a]) => (
                <div key={q}>
                  <dt>{q}</dt>
                  <dd>{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
      <Closing />
    </>
  );
}
