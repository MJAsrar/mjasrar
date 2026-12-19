import { Location, TextLink } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: "Directions and opening hours" };
export default function Contact() {
  return (
    <>
      <Location page />
      <section className={s.wrap}>
        <div className={s.grid}>
          <h2>Finding the entrance</h2>
          <div>
            <p>
              Look for Humayun Arcade on Main PWD Road in Block C, then go up to
              the first floor. The Google Maps plus code is{" "}
              <strong translate="no">H49Q+CR Islamabad</strong>.
            </p>
            <TextLink href="/demo1/first-visit">What to bring</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
