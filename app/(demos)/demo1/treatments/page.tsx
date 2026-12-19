import Image from "next/image";
import Link from "next/link";
import { groups, treatments } from "../clinic";
import { Closing, TextLink } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: "Treatments" };
const photos = ["care", "studio", "patient"];
export default function Treatments() {
  return (
    <>
      <section className={s.wrap}>
        <div className={s.lead}>
          <h1>Treatments</h1>
          <p>
            Not sure which one you need? Start with a{" "}
            <Link className={s.inlineLink} href="/demo1/treatments/check-up">
              dental check-up
            </Link>
            .
          </p>
        </div>
        <div className={s.catalog}>
          {groups.map((group, i) => (
            <div key={group}>
              <Image
                src={"/demos/dental/" + photos[i] + ".webp"}
                width={640}
                height={480}
                sizes="(max-width:900px) 91vw,30vw"
                alt=""
              />
              <h2>{group}</h2>
              {treatments
                .filter((t) => t.group === group)
                .map((t) => (
                  <Link key={t.slug} href={"/demo1/treatments/" + t.slug}>
                    <b>{t.name}</b>
                    <span>{t.reason}</span>
                  </Link>
                ))}
            </div>
          ))}
        </div>
        <TextLink href="/demo1/pricing">
          Compare fees and appointment lengths
        </TextLink>
      </section>
      <Closing />
    </>
  );
}
