import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Booking from "../../booking";
import { clinic, fee, reviewed, treatments } from "../../clinic";
import Icon from "../../icons";
import { Closing, TextLink } from "../../shared";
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
  const index = treatments.indexOf(t);
  return (
    <>
      <section className={s.wrap}>
        <Link className={s.back} href="/demo1/treatments">
          <Icon type="back" size={18} />
          All treatments
        </Link>
        <div className={s.grid}>
          <div className={s.lead}>
            <h1>{t.heading}</h1>
            <p>{t.intro}</p>
            <dl className={s.terms}>
              <div>
                <dt>Treatment</dt>
                <dd>{t.name}</dd>
              </div>
              <div>
                <dt>Allow</dt>
                <dd>{t.minutes}&nbsp;minutes</dd>
              </div>
              <div>
                <dt>Sample fee</dt>
                <dd>{fee(t.price)}</dd>
              </div>
            </dl>
            <div className={s.actions}>
              <Booking index={index}>Choose a time</Booking>
              <a className={s.textLink} href={clinic.tel}>
                <Icon type="phone" size={18} />
                {clinic.phone}
              </a>
            </div>
            {reviewed.includes(t.slug) && (
              <p className={s.mention}>
                <Icon type="star" size={18} />
                Patients mention this treatment in their Google reviews.
              </p>
            )}
          </div>
          <Image
            width={960}
            height={730}
            sizes="(max-width:760px) 91vw,44vw"
            src={"/demos/dental/" + t.image + ".webp"}
            alt=""
          />
        </div>
      </section>
      <div className={s.tint}>
        <section className={s.wrap}>
          <div className={s.grid}>
            <h2>What happens</h2>
            <ol className={s.process}>
              {t.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </section>
      </div>
      <section className={s.wrap}>
        <div className={s.pair}>
          <div>
            <h2>Ask your dentist</h2>
            <ul className={s.list}>
              {t.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            <TextLink href="/demo1/first-visit">What to bring</TextLink>
          </div>
          <div>
            <h2>Related treatments</h2>
            <ul className={s.list}>
              {treatments
                .filter((x) => x.group === t.group && x !== t)
                .slice(0, 3)
                .map((x) => (
                  <li key={x.slug}>
                    <Link href={"/demo1/treatments/" + x.slug}>
                      {x.name}
                      <Icon type="arrow" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>
      <Closing index={index} />
    </>
  );
}
