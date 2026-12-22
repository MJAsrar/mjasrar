import { Location, TextLink } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: "Directions and opening hours" };
export default function Contact() {
  return (
    <>
      <Location page />
      <section className={s.wrap}>
        <div className={s.grid}>
          <h2>Finding the door</h2>
          <div>
            <p>
              Look for Block 12C on College Road, close to Shoe Planet. If your driver
              needs a pin, the Google Maps plus code is{" "}
              <span translate="no">P3C4+MXH Islamabad</span>.
            </p>
            <TextLink href="/demo3/first-visit">What to bring</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
