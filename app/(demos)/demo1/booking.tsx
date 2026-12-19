"use client";
import { useState, useRef, useEffect } from "react";
import { availability, evening, groups, treatments } from "./clinic";
import s from "./demo.module.css";
type Step = "chat" | "times" | "review" | "done" | "staff";
export default function Booking({
  inline = false,
  slot,
  chat = false,
  index = 0,
  children,
}: {
  inline?: boolean;
  slot?: { date: string; time: string };
  chat?: boolean;
  index?: number;
  children?: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [days, setDays] = useState<ReturnType<typeof availability>>([]);
  const [day, setDay] = useState(0);
  const [service, setService] = useState(index);
  const [step, setStep] = useState<Step>("times");
  const [time, setTime] = useState("");
  const [language, setLanguage] = useState("");
  const treatment = treatments[service];
  function start(useSlot = false) {
    const list = availability();
    setDays(list);
    const match =
      useSlot && slot
        ? list.findIndex(
            (d) => d.date === slot.date && d.slots.includes(slot.time),
          )
        : -1;
    if (match >= 0 && slot) {
      setDay(match);
      setTime(slot.time);
      setService(index);
      setStep("review");
      return;
    }
    setDay(list.findIndex((d) => d.slots.length));
    setTime("");
    setLanguage("");
    setService(index);
    setStep(chat ? "chat" : "times");
  }
  // The chat asks about evenings, so it only offers evening times.
  const openings = (days[day]?.slots ?? []).filter(
    (t) => !language || evening.includes(t),
  );
  const roman = language === "ur";

  const question = roman
    ? "Kal shaam ka time mil sakta hai?"
    : "Can I come tomorrow evening?";
  useEffect(() => {
    if (!inline) return;
    const frame = requestAnimationFrame(() => {
      const list = availability();
      setDays(list);
      setDay(list.findIndex((d) => d.slots.length > 0));
    });
    return () => cancelAnimationFrame(frame);
  }, [inline]);
  const content = (
    <>
      {" "}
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
                  setDay(days.findIndex((d, i) => i > 0 && d.slots.length > 0));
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
                  {days[1].closed
                    ? roman
                      ? "Kal Sunday hai. Monday ke sample times dekhein."
                      : "We’re closed on Sunday. Here are Monday’s sample times."
                    : roman
                      ? "Demo mein kal shaam 5 se 8 bajay tak slots hain."
                      : "Here are tomorrow’s sample evening times, from 5 to 8 pm."}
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
                {groups.map((group) => (
                  <optgroup key={group} label={group}>
                    {treatments.map(
                      (t, i) =>
                        t.group === group && (
                          <option key={t.slug} value={i}>
                            {t.name}
                          </option>
                        ),
                    )}
                  </optgroup>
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
              {openings.map((t) => (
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
            {!openings.length && (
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
              Ayesha · Sample patient
              <br />
              {treatment.name} · Rs {treatment.price}
              <br />
              {days[day].date} · {time} PKT · {treatment.minutes} min
            </p>
            {step === "review" ? (
              <>
                <button className={s.primary} onClick={() => setStep("done")}>
                  Show reception preview →
                </button>{" "}
                <button className={s.chat} onClick={() => setStep("times")}>
                  Change visit
                </button>
              </>
            ) : (
              <p>Demo complete. No appointment was booked or sent.</p>
            )}
          </>
        )}
      </div>
      {step !== "chat" && (
        <button className={s.reset} onClick={() => start()}>
          Start over
        </button>
      )}
    </>
  );
  if (inline) return <div className={s.planner}>{content}</div>;
  return (
    <>
      <button
        className={chat ? s.chat : s.primary}
        onClick={() => {
          start(true);
          dialog.current?.showModal();
        }}
      >
        {children}
      </button>
      <dialog ref={dialog} aria-label="Appointment demo" className={s.modal}>
        <div className={s.bar}>
          <small>
            Prestige · {chat ? "WhatsApp simulation" : "Sample booking"}
          </small>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            ×
          </button>
        </div>
        {content}
      </dialog>
    </>
  );
}
