import Booking from "../booking";
import { clinic } from "../clinic";
import Icon from "../icons";
import s from "../demo.module.css";
export const metadata = { title: "Book a visit" };
export default function Book() {
  return (
    <section className={s.wrap + " " + s.bookPage}>
      <div className={s.grid}>
        <div className={s.lead}>
          <h1>Book a visit</h1>
          <p>
            Choose a treatment and a time. You can check everything before you send the
            request.
          </p>
          <ul className={s.facts}>
            <li>
              <Icon type="pin" />
              <span>
                {clinic.street}
                <br />
                {clinic.area}
              </span>
            </li>
            <li>
              <Icon type="time" />
              <span>{clinic.hours}</span>
            </li>
            <li>
              <Icon type="phone" />
              <a href={clinic.tel}>{clinic.phone}</a>
            </li>
          </ul>
          <p className={s.note}>Booking demo with sample times. Nothing is sent.</p>
        </div>
        <Booking inline />
      </div>
    </section>
  );
}
