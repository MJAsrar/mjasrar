import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Booking from "../../booking";
import { clinic, serviceIndex, topics, treatments } from "../../clinic";
import Icon from "../../icons";
import { Closing, Marks, PriceCard, TextLink } from "../../shared";
import s from "../../demo.module.css";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return treatments.map(({ slug }) => ({ slug }));
}
async function getVisit({ params }: Props) {
  const { slug } = await params;
  return treatments.find((t) => t.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return { title: (await getVisit(props)).name };
}
export default async function Treatment(props: Props) {
  const t = await getVisit(props);
  const facial = t.slug === "aqua-pure-facials";
  const index = serviceIndex(t.slug);
  const topic = topics.find((x) => x.slug === t.slug);
  return (
    <>
      <section className={s.wrap}>
        <Link className={s.back} href="/demo3/treatments">
          <Icon type="back" />
          All treatments
        </Link>
        <div className={s.grid + " " + s.top}>
          <div className={s.lead}>
            <h1>{t.name}</h1>
            <p className={s.intro}>{t.heading}</p>
            <p>{t.intro}</p>
            {!facial && (
              <p>
                The price depends on the area and how many sessions you need, so
                reception will confirm it before you come in.
              </p>
            )}
            <div className={s.actions}>
              <Booking index={index}>Choose a time</Booking>
              <a className={s.secondary} href={clinic.tel}>
                <Icon type="phone" />
                {clinic.phone}
              </a>
            </div>
            {topic && (
              <p className={s.note}>
                {topic.label} comes up in {topic.count} of the clinic’s{" "}
                {clinic.reviews} Google reviews.
              </p>
            )}
          </div>
          <Image
            width={1200}
            height={800}
            sizes="(max-width: 760px) 92vw, 46vw"
            src={"/demos/lavender/" + t.image + ".webp"}
            alt=""
          />
        </div>
      </section>
      {facial && (
        <section className={s.wrap + " " + s.follow}>
          <div className={s.grid}>
            <div>
              <h2>Choose by time and price</h2>
              <p>Each mark is one step of the facial.</p>
            </div>
            <PriceCard />
          </div>
        </section>
      )}
      <div className={s.tint}>
        <section className={s.wrap}>
          <div className={s.grid}>
            <h2>What happens</h2>
            <ol className={s.process}>
              {t.steps.map((step, i) => (
                <li key={step}>
                  <Marks count={i + 1} />
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
      <section className={s.wrap}>
        <div className={s.pair}>
          <div>
            <h2>Worth asking first</h2>
            <ul className={s.list}>
              {t.ask.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Afterwards</h2>
            <p>{t.after}</p>
            <p>This is general information. Follow what the clinic tells you.</p>
            <TextLink href="/demo3/first-visit">Plan your first visit</TextLink>
          </div>
        </div>
      </section>
      <Closing index={index} />
    </>
  );
}
