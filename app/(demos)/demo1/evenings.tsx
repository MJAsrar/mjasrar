"use client";
import { useEffect, useState } from "react";
import Booking from "./booking";
import { availability, evening } from "./clinic";
import s from "./demo.module.css";
function nextEvening() {
  return availability()
    .map((d) => ({ ...d, slots: d.slots.filter((t) => evening.includes(t)) }))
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
        <p>
          <strong>Come in after work</strong>
          <span>
            {day ? `Check-up times for ${day.date}` : "Checking times"} (sample)
          </span>
        </p>
        <div className={s.slots}>
          {(day?.slots ?? evening).map((time) => (
            <Booking
              key={time}
              variant="slot"
              slot={day && { time, date: day.date }}
            >
              {time}
            </Booking>
          ))}
        </div>
        <Booking variant="link">See all times</Booking>
      </div>
    </div>
  );
}
