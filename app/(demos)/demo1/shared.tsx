import Link from "next/link";
import Booking from "./booking";
import { clinic, reviewed, treatments } from "./clinic";
import Icon from "./icons";
import Status from "./status";
import s from "./demo.module.css";
const mapSource =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3324.4175006917685!2d73.13961359999999!3d33.5685077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfed184d5d95e3%3A0x547646ce82ace71e!2sPrestige%20Dental%20Services!5e0!3m2!1sen!2s!4v1797711354680!5m2!1sen!2s";
const faq = [
  [
    "What should I bring to my first visit?",
    "Bring any recent dental X-rays or treatment notes you already have, and a list of medicines you take.",
  ],
  [
    "Can I come in after work?",
    "Yes. The clinic is open until 8\u00a0pm from Monday to Saturday. Call ahead to check that an evening time is free.",
  ],
  [
    "Is the clinic open on Sunday?",
    "No. It opens again on Monday at 2\u00a0pm.",
  ],
  [
    "What does the fee cover?",
    "The fees on this site are samples. Ask reception for the current price, and whether X-rays are included.",
  ],
];
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className={s.textLink} href={href}>
      {children}
      <Icon type="arrow" size={18} />
    </Link>
  );
}
export function Reviewed() {
  return (
    <ul className={s.reviewed}>
      {reviewed.map((slug) => {
        const t = treatments.find((t) => t.slug === slug)!;
        return (
          <li key={slug}>
            <Link href={"/demo1/treatments/" + slug}>
              {t.name}
              <Icon type="arrow" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
export function ReviewLink() {
  return (
    <a
      className={s.textLink}
      href={clinic.listing}
      target="_blank"
      rel="noreferrer"
    >
      Read all {clinic.reviews} Google reviews
      <Icon type="out" size={18} />
    </a>
  );
}
export function Questions() {
  return (
    <section className={s.wrap} id="questions">
      <div className={s.grid}>
        <h2>Before you come in</h2>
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
  );
}
export function Closing({ index = 0 }: { index?: number }) {
  return (
    <div className={s.closing}>
      <div className={s.wrap}>
        <div>
          <h2>Ready to come in?</h2>
          <p>{clinic.hours}, on Main PWD Road.</p>
        </div>
        <div className={s.actions}>
          <a className={s.gold} href={clinic.tel}>
            <Icon type="phone" />
            Call {clinic.phone}
          </a>
          <Booking variant="link" index={index}>
            Choose a time
          </Booking>
        </div>
      </div>
    </div>
  );
}
export function Location({ page = false }: { page?: boolean }) {
  const Title = page ? "h1" : "h2";
  return (
    <div className={s.dark}>
      <section className={s.wrap} id="visit">
        <div className={s.grid}>
          <div>
            <Title>Find us on Main PWD Road</Title>
            <ul className={s.facts}>
              <li>
                <Icon type="pin" />
                <span>
                  1st Floor, Humayun Arcade, Main PWD Road
                  <br />
                  Block C, PWD Society, Islamabad
                </span>
              </li>
              <li>
                <Icon type="time" />
                <span>
                  {clinic.hours}. Closed Sunday.
                  <br />
                  <b>
                    <Status />
                  </b>
                </span>
              </li>
              <li>
                <Icon type="phone" />
                <a href={clinic.tel}>{clinic.phone}</a>
              </li>
            </ul>
            <div className={s.actions}>
              <a
                className={s.gold}
                href={clinic.directions}
                target="_blank"
                rel="noreferrer"
              >
                Get directions
                <Icon type="out" />
              </a>
              <Booking chat variant="link">
                <Icon type="chat" />
                Ask on WhatsApp
              </Booking>
            </div>
          </div>
          <iframe
            title="Google map showing Prestige Dental Services on Main PWD Road"
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className={s.mapFrame}
            src={mapSource}
          />
        </div>
      </section>
    </div>
  );
}
