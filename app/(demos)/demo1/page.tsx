import Link from "next/link";
import Booking from "./booking";
import { schedule, treatments } from "./clinic";
import Image from "next/image";
import s from "./demo.module.css";
export const metadata = { title: "Neeli Dental Studio · MJAsrar demo" };
function Logo() {
  return (
    <a className={s.logo} href="#home">
      <svg
        viewBox="0 0 50 50"
        width="46"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      >
        <path d="M5 21Q24 56 45 21M9 13Q24 42 41 13M16 7Q25 26 34 7" />
      </svg>
      neeli
      <span>
        Dental
        <br />
        Studio
      </span>
    </a>
  );
}
export default function Dental() {
  return (
    <main id="home" className={s.site}>
      <header>
        <Logo />
        <nav>
          <a href="#care">Treatments</a>
          <a href="#studio">Our studio</a>
          <a href="#visit">Your visit</a>
        </nav>
        <Booking>Book a visit ↗</Booking>
      </header>
      <section className={s.hero}>
        <div className={s.intro}>
          <small>
            <i /> F-7 Markaz, Islamabad
          </small>
          <h1>
            Dental care,
            <br />
            <em>after hours.</em>
          </h1>
          <p>
            From a routine clean to your first check-up, find a time that works
            for you. Evening visits until 9 pm.
          </p>
          <div className={s.actions}>
            <Booking>See appointment times ↗</Booking>
            <Booking chat>Try WhatsApp</Booking>
          </div>
        </div>
        <div className={s.photo}>
          <Image
            src="/demos/dental/patient.webp"
            alt="A smiling patient in a dental chair"
            fill
            preload
            sizes="(max-width: 800px) 100vw, 49vw"
          />
          <span>MJAsrar demo · Fictional clinic</span>
        </div>
      </section>
      <div className={s.tint}>
        <section className={s.split} id="care">
          <div>
            <small>01 / Treatments</small>
            <h2>
              Plan your
              <br />
              <em>visit.</em>
            </h2>
            <p>Sample fees in Pakistani rupees.</p>
          </div>
          <div>
            {treatments.map((t, i) => (
              <details key={t.name}>
                <summary>
                  {t.name}
                  <span>Rs {t.price}</span>
                </summary>
                <p>{t.detail}</p>
                <Booking index={i}>Choose a time · {t.minutes} min ↗</Booking>
              </details>
            ))}
          </div>
        </section>
      </div>
      <section className={s.studio} id="studio">
        <Image
          src="/demos/dental/studio.webp"
          alt="Sunlight falling across a blue dental chair in the demo studio"
          width={1200}
          height={800}
          sizes="(max-width:900px) 90vw, 46vw"
        />
        <div>
          <small>02 / Our studio</small>
          <h2>
            Your first <em>visit.</em>
          </h2>
          <p>
            Meet Dr Sana, the dentist in our fictional F-7 studio. Start with a
            conversation about what brought you in.
          </p>
          <ol>
            <li>Check in at reception five minutes early.</li>
            <li>Talk through your questions with Dr Sana.</li>
            <li>Review the fees before choosing your next step.</li>
          </ol>
        </div>
      </section>
      <div className={s.dark}>
        <section id="visit" className={s.split}>
          <div>
            <small>03 / Visit us</small>
            <h2>
              F-7 Markaz,
              <br />
              <em>Islamabad.</em>
            </h2>
          </div>
          <div>
            <strong>{schedule}</strong>
            <p>
              Closed Sundays. Allow a few extra minutes for street parking in
              the Markaz.
            </p>
            <div className={s.actions}>
              <Booking>Book a visit ↗</Booking>
              <Booking chat>Try WhatsApp</Booking>
            </div>
          </div>
        </section>
      </div>
      <footer>
        <Logo />
        <span>
          Fictional clinic · Sample fees and availability · A demo by{" "}
          <Link href="/">MJAsrar</Link>
        </span>
      </footer>
    </main>
  );
}
