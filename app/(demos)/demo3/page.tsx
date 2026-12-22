import Image from "next/image";
import Link from "next/link";
import { clinic, facials, fee, groups, photos, topics, treatments } from "./clinic";
import Film, { Scene } from "./film";
import Icon from "./icons";
import { Location, PriceCard, ReviewLink, TextLink, Topics } from "./shared";
import s from "./demo.module.css";
const first = facials[0];
const last = facials[facials.length - 1];
export default function Page() {
  return (
    <>
      <Film>
        <Scene frame={0}>
          <h1>
            Come in from
            <br />
            Jinnah Super,
            <br />
            go home glowing
          </h1>
          <p>Facials, laser and PRP in F-7, open until 8&nbsp;pm Monday to Saturday</p>
          <div className={s.actions}>
            <Link className={s.primary} href="/demo3/book">
              Book a visit
            </Link>
            <a className={s.secondary} href={clinic.tel}>
              <Icon type="phone" />
              {clinic.phone}
            </a>
          </div>
          <p className={s.hint}>
            <Icon type="down" />
            Scroll to walk in
          </p>
        </Scene>
        <Scene frame={1}>
          <h2>Patients talk about the staff first</h2>
          <p>
            Rated {clinic.rating} from {clinic.reviews} Google reviews, and{" "}
            {topics[0].count} of them mention how cooperative the staff are
          </p>
          <ReviewLink />
        </Scene>
        <Scene frame={2}>
          <h2>Lie back, the next half hour is yours</h2>
          <p>
            Facials run from {first.minutes}&nbsp;minutes at {fee(first.price)} to{" "}
            {last.minutes}&nbsp;minutes at {fee(last.price)}
          </p>
          <TextLink href="/demo3/prices">See all prices</TextLink>
        </Scene>
        <Scene frame={3}>
          <h2>Then look in the mirror</h2>
          <p>Pick a day and a time, and reception will confirm it</p>
          <div className={s.actions}>
            <Link className={s.primary} href="/demo3/book">
              Choose a time
            </Link>
          </div>
        </Scene>
      </Film>
      <section className={s.wrap}>
        <div className={s.grid}>
          <div>
            <h2>Know the price before you lie down</h2>
            <p>Each mark is one step, so you can see what the longer facials add.</p>
            <TextLink href="/demo3/treatments/aqua-pure-facials">
              What happens in a facial
            </TextLink>
          </div>
          <PriceCard />
        </div>
      </section>
      <div className={s.tint}>
        <section className={s.wrap}>
          <h2>What would you like to change?</h2>
          <div className={s.concerns}>
            {groups.map((group) => (
              <div key={group}>
                <Image
                  src={"/demos/lavender/" + photos[group] + ".webp"}
                  width={1200}
                  height={800}
                  sizes="(max-width: 760px) 92vw, 23vw"
                  alt=""
                />
                <h3>{group}</h3>
                <ul>
                  {treatments
                    .filter((t) => t.group === group)
                    .map((t) => (
                      <li key={t.slug}>
                        <Link href={"/demo3/treatments/" + t.slug}>{t.reason}</Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className={s.wrap}>
        <div className={s.grid}>
          <div>
            <h2>What {clinic.reviews} reviews keep mentioning</h2>
            <p>
              The clinic averages {clinic.rating} out of 5 on Google. These are the
              topics that come up most often.
            </p>
            <ReviewLink />
          </div>
          <Topics />
        </div>
      </section>
      <section className={s.wrap + " " + s.follow}>
        <div className={s.grid}>
          <Image
            src="/demos/lavender/lounge.webp"
            width={1200}
            height={800}
            sizes="(max-width: 760px) 92vw, 46vw"
            alt="Sample picture of a clinic lounge with orange armchairs and dark panels"
          />
          <div>
            <h2>First time here?</h2>
            <p>
              Come with a clean face and a list of the creams and medicines you use.
              Ask what each option costs before you agree to anything.
            </p>
            <TextLink href="/demo3/first-visit">Plan your first visit</TextLink>
          </div>
        </div>
      </section>
      <Location />
    </>
  );
}
