import Image from "next/image";
import Link from "next/link";
import { groups, photos, treatments } from "../clinic";
import { Closing } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: "Treatments" };
export default function Treatments() {
  return (
    <>
      <section className={s.wrap}>
        <div className={s.lead}>
          <h1>Skin, laser and hair treatments</h1>
          <p>
            If you’re not sure what you need, book a visit and describe what bothers
            you. The doctor can suggest where to start.
          </p>
        </div>
        <div className={s.catalog}>
          {groups.map((group) => (
            <div key={group}>
              <Image
                src={"/demos/lavender/" + photos[group] + ".webp"}
                width={1200}
                height={800}
                sizes="(max-width: 760px) 92vw, 44vw"
                alt=""
              />
              <div>
                <h2>{group}</h2>
                <ul className={s.list}>
                  {treatments
                    .filter((t) => t.group === group)
                    .map((t) => (
                      <li key={t.slug}>
                        <Link href={"/demo3/treatments/" + t.slug}>
                          <b>{t.name}</b>
                          <span>{t.reason}</span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Closing />
    </>
  );
}
