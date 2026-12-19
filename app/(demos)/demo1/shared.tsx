import Image from "next/image";
import Booking from "./booking";
import { schedule } from "./clinic";
import s from "./demo.module.css";
const directions =
  "https://www.google.com/maps/dir/?api=1&destination=33.5685077%2C73.1396136&destination_place_id=ChIJ45VdTRjt3zgRHuesgs5GdlQ";
const mapSource =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3324.4175006917685!2d73.13961359999999!3d33.5685077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfed184d5d95e3%3A0x547646ce82ace71e!2sPrestige%20Dental%20Services!5e0!3m2!1sen!2s!4v1797711354680!5m2!1sen!2s";
const faq = [
  [
    "What should I bring to my first visit?",
    "Bring any recent dental X-rays or treatment notes you already have. If you don’t have any, bring a list of your questions.",
  ],
  [
    "Can I come in after work?",
    "Call 0324 4060777 to confirm evening availability. Google lists the clinic as opening at 2 pm on Monday and closed on Sunday.",
  ],
  [
    "What does the consultation fee cover?",
    "These are sample fees. Ask the clinic for current prices and whether imaging is included.",
  ],
  [
    "Can I book an appointment here?",
    "This is an independent design preview for Prestige Dental Services. You can try the appointment form and WhatsApp conversation without sharing personal information. Nothing is sent.",
  ],
];
export function Icon({ type }: { type: string }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={
          type === "pin"
            ? "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0"
            : type === "time"
              ? "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2"
              : type === "calendar"
                ? "M3 6h18v15H3zM7 3v5m10-5v5M3 11h18M9 16l2 2 4-4"
                : "M21 11a9 9 0 0 1-13 8l-6 2 2-6a9 9 0 1 1 17-4M8 11h.1m4 0h.1m4 0h.1"
        }
      />
    </svg>
  );
}
export function Dentists({ page = false }: { page?: boolean }) {
  const Title = page ? "h1" : "h2";
  return (
    <section className={s.wrap} id="dentists">
      <div className={s.grid}>
        <div className={page ? s.lead : undefined}>
          <small>Who you’ll see</small>
          <Title>Meet your dentists</Title>
          <p>
            Patients want to know who will be treating them. Your dentists’
            names, qualifications and PMDC registration go here.
          </p>
        </div>
        <figure className={s.figure}>
          <Image
            src="/demos/dental/team.webp"
            width={1200}
            height={800}
            sizes="(max-width:760px) 91vw,50vw"
            alt="Placeholder photo of two dentists in a clinic"
          />
          <figcaption>
            Placeholder photo. These are not Prestige’s dentists.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
export function Questions() {
  return (
    <section className={s.wrap} id="questions">
      <div className={s.grid}>
        <div>
          <small>Before you arrive</small>
          <h2>Common questions</h2>
        </div>
        <div>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Location() {
  return (
    <div className={s.plum}>
      <section className={s.wrap} id="visit">
        <div className={s.grid}>
          <div>
            <small>Getting here</small>
            <h2>Prestige Dental Services</h2>
            <p>
              1st Floor, Humayun Arcade, Main PWD Road
              <br />
              Block C, PWD Society, Islamabad
            </p>
            <p>
              {schedule}
              <br />
              Call{" "}
              <a className={s.map} href="tel:+923244060777">
                0324 4060777
              </a>{" "}
              to confirm your visit.
            </p>
            <div className={s.actions}>
              <a
                className={s.route}
                href={directions}
                target="_blank"
                rel="noreferrer"
              >
                <Icon type="pin" />
                Get directions ↗
              </a>
              <Booking chat>
                <Icon type="chat" />
                Ask on WhatsApp
              </Booking>
            </div>
          </div>
          <iframe
            title="Google Maps — Prestige Dental Services, Main PWD Road"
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
