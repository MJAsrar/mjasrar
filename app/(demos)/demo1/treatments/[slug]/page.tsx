import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { treatments } from "../../clinic";
import Booking from "../../booking";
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
  return (
    <>
      <section className={s.wrap}>
        <div className={s.grid}>
          <div className={s.lead}>
            <Link href="/demo1/treatments">← Treatments</Link>
            <h1>{t.heading}</h1>
            <p>{t.intro}</p>
            <p>
              <strong>
                Rs {t.price} · {t.minutes} minutes
              </strong>
              <br />
              Sample fee
            </p>
            <Booking index={treatments.indexOf(t)}>Choose a time →</Booking>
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
      <section className={s.wrap}>
        <div className={s.grid}>
          <h2>What happens</h2>
          <ol className={s.steps}>
            {t.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>
      <div className={s.tint}>
        <section className={s.wrap}>
          <div className={s.grid}>
            <h2>Three questions to bring along</h2>
            <div>
              {t.questions.map((q) => (
                <p className={s.question} key={q}>
                  {q}
                </p>
              ))}
              <Link href="/demo1/first-visit" className={s.textLink}>
                First visit checklist →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
