"use client";
import { useEffect, useState } from "react";
import Booking from "./booking";
import { availability, evening } from "./clinic";
import s from "./demo.module.css";
function nextEvening() {
  return availability()
    .map((d) => ({
      ...d,
      slots: d.slots.filter((t) => evening.includes(t)),
    }))
    .find((d) => d.slots.length);
}
export default function Evenings() {
  const [day, update] = useState<ReturnType<typeof nextEvening>>();
  useEffect(() => {
    const refresh = () => update(nextEvening());
    refresh();
    const timer = setInterval(refresh, 30000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className={s.evening}>
      <div className={s.wrap}>
        <div>
          <strong>Evening check-ups</strong>
          <span>Sample times · Islamabad</span>
        </div>
        <b>{day?.date ?? "Checking times…"}</b>
        <div className={s.slots}>
          {day?.slots.map((time) => (
            <Booking index={0} key={time} slot={{ time, date: day.date }}>
              {time}
            </Booking>
          ))}
        </div>
        <Booking index={0}>All dates ↗</Booking>
      </div>
    </div>
  );
}
