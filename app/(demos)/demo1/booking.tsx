"use client";
import { useState, useRef } from "react";
import { availability, treatments } from "./clinic";
import s from "./demo.module.css";
type Step = "chat" | "times" | "review" | "done" | "staff";
export default function Booking({
  chat = false,
  index = 0,
  children,
}: {
  chat?: boolean;
  index?: number;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [days, setDays] = useState<ReturnType<typeof availability>>([]);
  const [day, setDay] = useState(0);
  const [service, setService] = useState(index);
  const [step, setStep] = useState<Step>("times");
  const [time, setTime] = useState("");
  const [language, setLanguage] = useState("");
  const treatment = treatments[service];
  function start() {
    const list = availability();
    setDays(list);
    setDay(list.findIndex((d) => d.slots.length));
    setTime("");
    setLanguage("");
    setService(index);
    setStep(chat ? "chat" : "times");
  }
  const roman = language === "ur";
  const nextDay = days[1];
  const question = roman
    ? "Kal shaam ka time mil sakta hai?"
    : "Can I come tomorrow evening?";
  return (
    <>
      <button
        className={chat ? s.chat : s.primary}
        onClick={() => {
          start();
          dialog.current?.showModal();
        }}
      >
        {children}
      </button>
      <dialog ref={dialog} aria-label="Appointment demo" className={s.modal}>
        <div className={s.bar}>
          <small>Neeli · {chat ? "WhatsApp simulation" : "Booking demo"}</small>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            ×
          </button>
        </div>
        <div aria-live="polite" key={step}>
          {step === "chat" && (
            <>
              <h2>Ask reception</h2>
              <p>
                Choose a sample message. This simulation stays on this device.
              </p>
              {["en", "ur"].map((lang) => (
                <button
                  className={s.reply}
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    setDay(
                      days.findIndex((d, i) => i > 0 && d.slots.length > 0),
                    );
                    setStep("times");
                  }}
                >
                  {lang === "en"
                    ? "Can I come tomorrow evening?"
                    : "Kal shaam ka time mil sakta hai?"}
                </button>
              ))}
              <button className={s.chat} onClick={() => setStep("staff")}>
                Ask for a staff member
              </button>
            </>
          )}
          {step === "staff" && (
            <>
              <h2>Staff handoff</h2>
              <p>
                In a live chat, a receptionist would take over here. No message
                has been sent.
              </p>
            </>
          )}
          {step === "times" && days.length > 0 && (
            <>
              {language && (
                <>
                  <p className={s.bubble}>{question}</p>
                  <p>
                    {roman
                      ? nextDay.closed
                        ? "Kal Sunday hai, clinic band hai. Monday ko shaam ke times dekhain."
                        : "Jee, kal shaam 5 se 8 bajay tak slots hain."
                      : nextDay.closed
                        ? "We’re closed tomorrow. Here are Monday’s times."
                        : "Yes, we have openings from 5 to 8 pm tomorrow."}
                  </p>
                </>
              )}
              <h2>Choose a time</h2>
              <label>
                Treatment
                <select
                  value={service}
                  onChange={(e) => setService(+e.target.value)}
                >
                  {treatments.map((t, i) => (
                    <option key={t.name} value={i}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </label>
              <p>
                Rs {treatment.price} · {treatment.minutes} min · Sample fee
              </p>
              <label>
                Date in Islamabad
                <select value={day} onChange={(e) => setDay(+e.target.value)}>
                  {days.map((d, i) => (
                    <option key={d.date} value={i}>
                      {d.date}
                      {i === 0 ? " (today)" : ""}
                      {d.closed ? " · Closed" : ""}
                    </option>
                  ))}
                </select>
              </label>
              <div className={s.times}>
                {days[day].slots.map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setTime(t);
                      setStep("review");
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {!days[day].slots.length && (
                <p>
                  {days[day].closed
                    ? "Closed on Sundays."
                    : "No more openings today."}{" "}
                  Choose another date.
                </p>
              )}
            </>
          )}
          {(step === "review" || step === "done") && (
            <>
              <h2>
                {step === "done" ? "Reception preview" : "Review your visit"}
              </h2>
              <p className={s.summary}>
                Sample patient · Ayesha
                <br />
                {treatment.name} · Rs {treatment.price}
                <br />
                {days[day].date} · {time} PKT · {treatment.minutes} min
              </p>
              {step === "review" ? (
                <>
                  <button className={s.primary} onClick={() => setStep("done")}>
                    Preview request ↗
                  </button>{" "}
                  <button className={s.chat} onClick={() => setStep("times")}>
                    Change time
                  </button>
                </>
              ) : (
                <p>Demo complete. No appointment was booked or sent.</p>
              )}
            </>
          )}
        </div>
        {step !== "chat" && (
          <button className={s.reset} onClick={start}>
            Start over
          </button>
        )}
      </dialog>
    </>
  );
}
