import Link from "next/link";
import Image from "next/image";
import { groups, treatments } from "../clinic";
import s from "../demo.module.css";
export const metadata = { title: "Treatments" };
const photos = ["care", "studio", "patient"];
export default function Treatments() {
  return (
    <section className={s.wrap}>
      <div className={s.lead}>
        <small>Dental care at Prestige</small>
        <h1>Treatments</h1>
        <p>
          Not sure which one you need? Start with a{" "}
          <Link className={s.textLink} href="/demo1/treatments/check-up">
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
      <Link className={s.textLink} href="/demo1/pricing">
        Compare fees and appointment lengths →
      </Link>
    </section>
  );
}
