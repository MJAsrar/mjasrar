"use client";
import { useEffect, useRef, useState } from "react";
import { availability, clinic, evening, groups, treatments } from "./clinic";
import Icon from "./icons";
import s from "./demo.module.css";
type Step = "chat" | "times" | "review" | "done" | "staff";
const messages = {
  en: "Can I come tomorrow evening?",
  ur: "Kal shaam ka time mil sakta hai?",
};
export default function Booking({
  inline = false,
  slot,
  chat = false,
  index = 0,
  variant = "primary",
  children,
}: {
  inline?: boolean;
  slot?: { date: string; time: string };
  chat?: boolean;
  index?: number;
  variant?: "primary" | "slot" | "link";
  children?: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const [days, setDays] = useState<ReturnType<typeof availability>>([]);
  const [day, setDay] = useState(0);
  const [service, setService] = useState(index);
  const [step, setStep] = useState<Step>("times");
  const [time, setTime] = useState("");
  const [language, setLanguage] = useState<"" | keyof typeof messages>("");
  const treatment = treatments[service];
  const roman = language === "ur";
  // The chat asks about evenings, so it only offers evening times.
  const openings = (days[day]?.slots ?? []).filter(
    (t) => !language || evening.includes(t),
  );
  const periods = [
    ["Afternoon", openings.filter((t) => !evening.includes(t))],
    ["Evening", openings.filter((t) => evening.includes(t))],
  ] as const;

  function start(useSlot = false) {
    const list = availability();
    setDays(list);
    setService(index);
    setLanguage("");
    const match =
      useSlot && slot
        ? list.findIndex(
            (d) => d.date === slot.date && d.slots.includes(slot.time),
          )
        : -1;
    if (match >= 0 && slot) {
      setDay(match);
      setTime(slot.time);
      setStep("review");
      return;
    }
    setDay(list.findIndex((d) => d.slots.length));
    setTime("");
    setStep(chat ? "chat" : "times");
  }
  function go(next: Step) {
    moved.current = true;
    setStep(next);
  }
  // Move focus to the new step so keyboard and screen reader users follow along.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    panel.current?.querySelector("h2")?.focus();
  }, [step]);
  useEffect(() => {
    if (!inline) return;
    const frame = requestAnimationFrame(() => {
      const list = availability();
      setDays(list);
      setDay(list.findIndex((d) => d.slots.length > 0));
    });
    return () => cancelAnimationFrame(frame);
  }, [inline]);

  const summary = (
    <dl className={s.summary}>
      <div>
        <dt>Treatment</dt>
        <dd>{treatment.name}</dd>
      </div>
      <div>
        <dt>When</dt>
        <dd>
          {days[day]?.date}, {time}
        </dd>
      </div>
      <div>
        <dt>Allow</dt>
        <dd>{treatment.minutes} minutes</dd>
      </div>
      <div>
        <dt>Sample fee</dt>
        <dd>Rs {treatment.price}</dd>
      </div>
    </dl>
  );
  const content = (
    <div ref={panel} className={s.steps}>
      {step === "chat" && (
        <>
          <h2 tabIndex={-1}>Message reception</h2>
          <p>Pick a message to see how the reply would work.</p>
          {(["en", "ur"] as const).map((lang) => (
            <button
              className={s.reply}
              key={lang}
              onClick={() => {
                setLanguage(lang);
                setDay(days.findIndex((d, i) => i > 0 && d.slots.length > 0));
                go("times");
              }}
            >
              {messages[lang]}
            </button>
          ))}
          <button className={s.textButton} onClick={() => go("staff")}>
            Ask for a staff member
          </button>
        </>
      )}
      {step === "staff" && (
        <>
          <h2 tabIndex={-1}>A person takes over</h2>
          <p>
            On the live site, reception would get this chat and reply from here.
            Nothing has been sent.
          </p>
        </>
      )}
      {step === "times" && days.length > 0 && (
        <>
          {language && (
            <div className={s.thread}>
              <p className={s.sent}>{messages[language]}</p>
              <p className={s.received}>
                {days[1].closed
                  ? roman
                    ? "Kal Sunday hai, clinic band hai. Monday shaam ke times yeh hain."
                    : "We’re closed tomorrow, Sunday. Here are Monday’s evening times."
                  : roman
                    ? "Ji, kal shaam 5 se 8 bajay tak times hain. Aap konsa time lena chahenge?"
                    : "Yes, we have times tomorrow evening. Which one suits you?"}
              </p>
            </div>
          )}
          <h2 tabIndex={-1}>Choose a time</h2>
          <label className={s.field}>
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
          <p className={s.note}>
            {treatment.minutes} minutes, Rs {treatment.price} (sample fee)
          </p>
          <fieldset className={s.field}>
            <legend>Day (closed Sundays)</legend>
            <div className={s.days}>
              {days.map((d, i) => (
                <button
                  key={d.date}
                  aria-pressed={i === day}
                  aria-label={d.date + (d.slots.length ? "" : ", no times")}
                  disabled={!d.slots.length}
                  onClick={() => setDay(i)}
                >
                  <span>{d.label}</span>
                  <b>{d.number}</b>
                  <span>{d.month}</span>
                </button>
              ))}
            </div>
          </fieldset>
          {periods.map(
            ([name, times]) =>
              times.length > 0 && (
                <fieldset className={s.field} key={name}>
                  <legend>{name}</legend>
                  <div className={s.times}>
                    {times.map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          setTime(t);
                          go("review");
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ),
          )}
        </>
      )}
      {step === "review" && (
        <>
          <h2 tabIndex={-1}>Check your visit</h2>
          {summary}
          <button className={s.primary} onClick={() => go("done")}>
            Request this time
          </button>
          <button className={s.textButton} onClick={() => go("times")}>
            Change treatment or time
          </button>
        </>
      )}
      {step === "done" && (
        <>
          <h2 tabIndex={-1}>What reception receives</h2>
          <div className={s.inbox}>
            <p>
              <strong>New visit request</strong>
              <span>Ayesha, sample patient</span>
            </p>
            {summary}
            <div aria-hidden="true">
              <span>Confirm</span>
              <span>Suggest another time</span>
            </div>
          </div>
          <p className={s.note}>
            This is a demo. No appointment was booked or sent. To book for real,
            call{" "}
            <a className={s.inlineLink} href={clinic.tel}>
              {clinic.phone}
            </a>
            .
          </p>
        </>
      )}
      {((step !== "chat" && step !== "times") || language) && (
        <button
          className={s.textButton}
          onClick={() => {
            moved.current = true;
            start();
          }}
        >
          Start over
        </button>
      )}
    </div>
  );
  if (inline) return <div className={s.planner}>{content}</div>;
  return (
    <>
      <button
        className={s[variant]}
        onClick={() => {
          start(true);
          dialog.current?.showModal();
        }}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={chat ? "WhatsApp chat demo" : "Booking demo"}
        className={s.modal}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <div className={s.sheet}>
          <div className={s.bar}>
            <span>{chat ? "WhatsApp chat demo" : "Booking demo"}</span>
            <button aria-label="Close" onClick={() => dialog.current?.close()}>
              <Icon type="close" />
            </button>
          </div>
          {content}
        </div>
      </dialog>
    </>
  );
}
