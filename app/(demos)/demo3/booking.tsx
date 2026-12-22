"use client";
import { useEffect, useRef, useState } from "react";
import { availability, clinic, evening, fee, groups, periods, services } from "./clinic";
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
  variant?: "primary" | "slot" | "secondary";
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
  const [answer, setAnswer] = useState<"" | "confirm" | "suggest">("");
  const query = useRef("");
  const treatment = services[service];
  const roman = language === "ur";
  // The chat asks about evenings, so it only offers evening times.
  const openings = (days[day]?.slots ?? []).filter(
    (t) => !language || evening.includes(t),
  );
  const cost = treatment.price
    ? `${treatment.minutes}\u00a0minutes, ${fee(treatment.price)}`
    : "Reception will tell you the price and how long to allow";

  // The booking page keeps its choices in the URL, so refresh, Back and shared
  // links return to the same place. Dialogs leave the URL alone.
  function remember(pick: { service: number; day: number; time?: string }, push = false) {
    if (!inline) return;
    const params = new URLSearchParams({
      treatment: services[pick.service].id,
      day: days[pick.day].key,
    });
    if (pick.time) params.set("time", pick.time.replace(/\s/g, ""));
    query.current = "?" + params;
    window.history[push ? "pushState" : "replaceState"](null, "", query.current);
  }
  function start(useSlot = false) {
    const list = availability();
    setDays(list);
    setService(index);
    setLanguage("");
    setAnswer("");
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
    const restore = () => {
      const list = availability();
      const params = new URLSearchParams(window.location.search);
      const asked = list.findIndex(
        (d) => d.key === params.get("day") && d.slots.length > 0,
      );
      const slot = list[asked]?.slots.find(
        (t) => t.replace(/\s/g, "") === params.get("time"),
      );
      const chosen = services.findIndex((t) => t.id === params.get("treatment"));
      query.current = window.location.search;
      setDays(list);
      setDay(asked < 0 ? list.findIndex((d) => d.slots.length > 0) : asked);
      setService(Math.max(chosen, 0));
      setTime(slot ?? "");
      setAnswer("");
      setStep(slot ? "review" : "times");
    };
    const onBack = () => {
      // Jumping to an anchor also fires popstate. Only react to new choices.
      if (window.location.search === query.current) return;
      moved.current = true;
      restore();
    };
    const frame = requestAnimationFrame(restore);
    window.addEventListener("popstate", onBack);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", onBack);
    };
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
      {treatment.price ? (
        <>
          <div>
            <dt>Allow</dt>
            <dd>{treatment.minutes}&nbsp;minutes</dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd>{fee(treatment.price)}</dd>
          </div>
        </>
      ) : (
        <div>
          <dt>Price</dt>
          <dd>Reception will confirm</dd>
        </div>
      )}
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
              lang={lang === "ur" ? "ur-Latn" : undefined}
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
            <div className={s.thread} lang={roman ? "ur-Latn" : undefined}>
              <p className={s.sent}>{messages[language]}</p>
              <p className={s.received}>
                {days[1].closed
                  ? roman
                    ? "Kal Sunday hai, clinic band hai. Monday shaam ke times yeh hain."
                    : "We’re closed tomorrow, Sunday. Here are Monday’s evening times."
                  : roman
                    ? "Ji, kal shaam 5, 6 aur 7 bajay ke times hain. Aap konsa time lena chahenge?"
                    : "Yes, we have times tomorrow evening. Which one suits you?"}
              </p>
            </div>
          )}
          <h2 tabIndex={-1}>Choose a time</h2>
          <label className={s.field}>
            Treatment
            <select
              name="treatment"
              autoComplete="off"
              value={service}
              onChange={(e) => {
                setService(+e.target.value);
                remember({ service: +e.target.value, day });
              }}
            >
              {groups.map((group) => (
                <optgroup key={group} label={group}>
                  {services.map(
                    (t, i) =>
                      t.group === group && (
                        <option key={t.id} value={i}>
                          {t.name}
                        </option>
                      ),
                  )}
                </optgroup>
              ))}
            </select>
          </label>
          <p className={s.note}>
            {cost}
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
                  onClick={() => {
                    setDay(i);
                    remember({ service, day: i });
                  }}
                >
                  <span>{d.label}</span>
                  <b>{d.number}</b>
                  <span>{d.month}</span>
                </button>
              ))}
            </div>
          </fieldset>
          {periods.map(
            ({ name, times }) =>
              times.some((t) => openings.includes(t)) && (
                <fieldset className={s.field} key={name}>
                  <legend>{name}</legend>
                  <div className={s.times}>
                    {times.filter((t) => openings.includes(t)).map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          setTime(t);
                          go("review");
                          remember({ service, day, time: t }, true);
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ),
          )}
          {!openings.length && (
            <p className={s.note}>No times left on this day. Please pick another.</p>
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
          <button
            className={s.textButton}
            onClick={() => {
              go("times");
              remember({ service, day }, true);
            }}
          >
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
              <span>Sana, sample patient</span>
            </p>
            {summary}
            <div>
              <button
                aria-pressed={answer === "confirm"}
                onClick={() => setAnswer("confirm")}
              >
                Confirm
              </button>
              <button
                aria-pressed={answer === "suggest"}
                onClick={() => setAnswer("suggest")}
              >
                Suggest another time
              </button>
            </div>
            <p className={s.answer} role="status">
              {answer === "confirm" &&
                `Sana would get a message confirming ${days[day]?.date}, ${time}.`}
              {answer === "suggest" &&
                "Sana would get a message asking for another time."}
            </p>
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
            if (inline) {
              query.current = "";
              window.history.replaceState(null, "", window.location.pathname);
            }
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
