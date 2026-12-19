import Link from "next/link";
import { clinic } from "./clinic";
import { TextLink } from "./shared";
import s from "./demo.module.css";
export default function NotFound() {
  return (
    <section className={s.wrap}>
      <div className={s.lead}>
        <h1>We can’t find that page</h1>
        <p>
          The address may be mistyped. To reach the clinic, call{" "}
          <a className={s.inlineLink} href={clinic.tel}>
            {clinic.phone}
          </a>
          .
        </p>
        <div className={s.actions}>
          <Link className={s.primary} href="/demo1/treatments">
            See treatments
          </Link>
          <TextLink href="/demo1">Go to the home page</TextLink>
        </div>
      </div>
    </section>
  );
}
