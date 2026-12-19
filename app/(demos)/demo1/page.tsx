import Image from "next/image";
import Link from "next/link";
import { clinic, treatments } from "./clinic";
import Evenings from "./evenings";
import Icon from "./icons";
import { Location, Reviewed, ReviewLink, TextLink } from "./shared";
import Status from "./status";
import s from "./demo.module.css";
const featured = [
  "root-canal",
  "check-up",
  "cleaning",
  "extraction",
  "implants",
  "braces",
].map((slug) => treatments.find((t) => t.slug === slug)!);
export default function Page() {
  return (
    <>
      <div className={s.hero}>
        <Image
          src="/demos/dental/consult.webp"
          alt=""
          fill
          sizes="100vw"
          preload
        />
        <div className={s.wrap}>
          <div className={s.copy}>
            <a
              className={s.rating}
              target="_blank"
              rel="noreferrer"
              href={clinic.listing}
            >
              <Icon type="star" size={18} />
              {clinic.rating} from {clinic.reviews} Google reviews
            </a>
            <h1>
              Finish work,
              <br />
              then fix that&nbsp;tooth
            </h1>
            <p>
              We’re on Main PWD Road, open until 8 pm from Monday to Saturday.
              Come in for a toothache, a cleaning or a crown.
            </p>
            <div className={s.actions}>
              <a className={s.gold} href={clinic.tel}>
                <Icon type="phone" />
                Call {clinic.phone}
              </a>
              <Link className={s.outline} href="/demo1/book">
                Book a visit
              </Link>
            </div>
            <p className={s.status}>
              <Icon type="time" size={18} />
              <Status />
            </p>
          </div>
          <small>Design concept. Sample photo, not Prestige staff.</small>
        </div>
      </div>
      <Evenings />
      <section className={s.wrap}>
        <h2>What brings you in?</h2>
        <div className={s.directory}>
          {featured.map((t) => (
            <Link key={t.slug} href={"/demo1/treatments/" + t.slug}>
              <span>{t.reason}</span>
              <b>{t.name}</b>
              <Icon type="arrow" size={24} />
            </Link>
          ))}
        </div>
        <div className={s.links}>
          <TextLink href="/demo1/treatments">
            See all {treatments.length} treatments
          </TextLink>
          <TextLink href="/demo1/pricing">Compare fees</TextLink>
        </div>
      </section>
      <div className={s.tint}>
        <section className={s.wrap}>
          <div className={s.grid}>
            <div>
              <h2>Patients recommend {clinic.dentist}</h2>
              <p>
                The clinic is rated {clinic.rating} out of 5 on Google.
                Reviewers describe clear explanations and comfortable treatment
                during these visits.
              </p>
              <div className={s.links}>
                <ReviewLink />
                <TextLink href="/demo1/dentists">About the dentist</TextLink>
              </div>
            </div>
            <Reviewed />
          </div>
        </section>
      </div>
      <section className={s.wrap}>
        <div className={s.grid}>
          <div>
            <h2>Your first visit</h2>
            <p>
              Bring any recent X-rays and tell the dentist what bothers you
              most. Ask to go through your options and what each one costs
              before treatment starts.
            </p>
            <TextLink href="/demo1/first-visit">Plan your first visit</TextLink>
          </div>
          <Image
            src="/demos/dental/studio.webp"
            width={1200}
            height={800}
            sizes="(max-width:760px) 91vw, 45vw"
            alt="Sample photo of a dental treatment room"
          />
        </div>
      </section>
      <Location />
    </>
  );
}
