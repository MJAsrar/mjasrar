import Evenings from "./evenings";
import Link from "next/link";
import Image from "next/image";
import { treatments } from "./clinic";
import s from "./demo.module.css";
import { Dentists, Icon, Location } from "./shared";
const featured = ["root-canal", "check-up", "cleaning", "implants", "braces"].map(
  (slug) => treatments.find((t) => t.slug === slug)!,
);
export default function Page() {
  return (
    <>
      <div className={s.plum}>
        <div className={s.hero}>
          <Image
            src="/demos/dental/consult.webp"
            alt="A dentist listening to a patient during a consultation"
            fill
            sizes="100vw"
            preload
          />
          <div className={s.wrap}>
            <div className={s.copy}>
              <a href="#visit" className={s.location}>
                <Icon type="pin" />
                Humayun Arcade · Main PWD Road
              </a>
              <a
                className={s.rating}
                target="_blank"
                rel="noreferrer"
                href="https://www.google.com/maps/search/?api=1&amp;query=Prestige+Dental+Services&amp;query_place_id=ChIJ45VdTRjt3zgRHuesgs5GdlQ"
              >
                ★ 4.9 on Google ↗
              </a>
              <h1>
                Your dentist on
                <br />
                PWD Road<span>.</span>
              </h1>
              <p>
                Come in about a toothache, a cleaning or a missing tooth. We’re
                on the first floor of Humayun Arcade.
              </p>
              <div className={s.actions}>
                <a className={s.route} href="tel:+923244060777">
                  Call 0324 4060777
                </a>
                <Link href="/demo1/book">Book a visit →</Link>
              </div>
            </div>
          </div>
          <small>Independent preview · Sample treatments, fees and times</small>
        </div>
      </div>
      <Evenings />
      <section id="care" className={s.wrap}>
        <small>Prestige Dental Services</small>
        <h2>What brings you in?</h2>
        <div className={s.directory}>
          {featured.map((t) => (
            <Link key={t.slug} href={"/demo1/treatments/" + t.slug}>
              <span>{t.reason}</span>
              <b>{t.name}</b>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
        <div className={s.links}>
          <Link className={s.textLink} href="/demo1/treatments">
            See all {treatments.length} treatments →
          </Link>
          <Link className={s.textLink} href="/demo1/pricing">
            Compare fees →
          </Link>
        </div>
      </section>
      <section id="about" className={s.wrap}>
        <div className={s.grid}>
          <div>
            <small>New patients</small>
            <h2>Your first visit</h2>
            <p>
              Start with the one thing you want to change, whether it’s eating
              comfortably or feeling confident when you smile. Bring any recent
              X-rays and ask your dentist to walk you through your options.
            </p>
            <Link className={s.textLink} href="/demo1/first-visit">
              Plan your first visit →
            </Link>
          </div>
          <Image
            src="/demos/dental/studio.webp"
            width={1200}
            height={800}
            sizes="(max-width:800px) 92vw, 45vw"
            alt="Daylight in the demonstration clinic’s treatment room"
          />
        </div>
      </section>
      <div className={s.tint}>
        <Dentists />
      </div>
      <Location />
    </>
  );
}
