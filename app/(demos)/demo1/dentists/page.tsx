import { clinic } from "../clinic";
import { Closing, Reviewed, ReviewLink } from "../shared";
import s from "../demo.module.css";
export const metadata = { title: clinic.dentist };
const pending = ["Qualifications", "PMDC registration", "Experience", "Languages"];
export default function Page() {
  return (
    <>
      <section className={s.wrap}>
        <div className={s.grid}>
          <div className={s.lead}>
            <h1 translate="no">{clinic.dentist}</h1>
            <p>
              Patients name {clinic.dentist} in their Google reviews for the
              treatments below, and mention clear explanations and a comfortable
              visit.
            </p>
            <Reviewed />
            <ReviewLink />
          </div>
          <div className={s.portrait}>
            <p>{clinic.dentist}’s photo goes here</p>
          </div>
        </div>
      </section>
      <div className={s.tint}>
        <section className={s.wrap}>
          <div className={s.grid}>
            <div>
              <h2>To add with the clinic</h2>
              <p>
                These details come from the dentist, so they’ve been left blank
                in this concept.
              </p>
            </div>
            <ul className={s.list}>
              {pending.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
      <Closing />
    </>
  );
}
