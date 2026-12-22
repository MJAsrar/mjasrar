import Link from "next/link";
import Booking from "./booking";
import { clinic, facials, fee, serviceIndex, topics } from "./clinic";
import Icon from "./icons";
import Status from "./status";
import s from "./demo.module.css";
const mapSource =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.5!2d73.0574226!3d33.7216459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf4389e1a791%3A0x62f2de2c7aa0fef1!2sLavender%20Aesthetics!5e0!3m2!1sen!2s";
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
      <Icon type="arrow" />
    </Link>
  );
}
export function ReviewLink() {
  return (
    <a className={s.textLink} href={clinic.listing} target="_blank" rel="noreferrer">
      Read all {clinic.reviews} reviews
      <Icon type="out" />
    </a>
  );
}
// One mark per step, so a longer facial looks longer.
export function Marks({ count }: { count: number }) {
  return (
    <span className={s.marks} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  );
}
export function PriceCard() {
  return (
    <ul className={s.priceCard}>
      {facials.map((f) => (
        <li key={f.id}>
          <b>{f.name}</b>
          <Marks count={f.steps} />
          <span>
            {f.steps} steps, {f.minutes}&nbsp;minutes
          </span>
          <strong>{fee(f.price)}</strong>
          <Booking index={serviceIndex(f.id)} variant="slot">
            Book<span className={s.hidden}> {f.name}</span>
          </Booking>
        </li>
      ))}
    </ul>
  );
}
export function Topics() {
  const most = topics[0].count;
  return (
    <ul className={s.topics}>
      {topics.map((t) => (
        <li key={t.label}>
          {t.slug ? (
            <Link href={"/demo3/treatments/" + t.slug}>{t.label}</Link>
          ) : (
            <span>{t.label}</span>
          )}
          <span>{t.count}</span>
          <i aria-hidden="true" style={{ width: (t.count / most) * 100 + "%" }} />
        </li>
      ))}
    </ul>
  );
}
export function Closing({ index = 0 }: { index?: number }) {
  return (
    <div className={s.dark}>
      <div className={s.wrap + " " + s.closing}>
        <h2>Come in this week</h2>
        <div className={s.actions}>
          <Booking index={index}>Choose a time</Booking>
          <a className={s.secondary} href={clinic.tel}>
            <Icon type="phone" />
            {clinic.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
export function Location({ page = false }: { page?: boolean }) {
  const Title = page ? "h1" : "h2";
  return (
    <div className={s.dark}>
      <section className={s.wrap}>
        <div className={s.grid}>
          <div>
            <Title>
              On College Road
              <br />
              in Jinnah Super
            </Title>
            <ul className={s.facts}>
              <li>
                <Icon type="pin" />
                <span>
                  {clinic.street}
                  <br />
                  {clinic.area}, near Shoe Planet
                </span>
              </li>
              <li>
                <Icon type="time" />
                <span>
                  {clinic.hours}
                  <br />
                  <Status />
                </span>
              </li>
              <li>
                <Icon type="phone" />
                <a href={clinic.tel}>{clinic.phone}</a>
              </li>
            </ul>
            <div className={s.actions}>
              <a
                className={s.primary}
                href={clinic.directions}
                target="_blank"
                rel="noreferrer"
              >
                Get directions
                <Icon type="out" />
              </a>
              <Booking chat variant="secondary">
                <Icon type="chat" />
                Ask on WhatsApp
              </Booking>
            </div>
          </div>
          <iframe
            title="Google map showing Lavender Aesthetics in Jinnah Super Market"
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
