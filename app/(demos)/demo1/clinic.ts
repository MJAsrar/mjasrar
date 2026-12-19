export const treatments = [
  {
    name: "Dental check-up",
    price: "2,000",
    minutes: 30,
    detail:
      "Meet your dentist, discuss your concerns and leave with an itemised estimate before deciding on treatment.",
  },
  {
    name: "Scaling & polishing",
    price: "6,000",
    minutes: 45,
    detail:
      "A routine cleaning appointment. Your dentist will discuss what’s included before getting started.",
  },
  {
    name: "Whitening consultation",
    price: "2,500",
    minutes: 30,
    detail:
      "Talk through your goals, options and costs. The consultation fee excludes whitening treatment.",
  },
];
export const schedule = "Monday – Saturday · 11 am – 9 pm";
export function availability(now = new Date()) {
  const local = new Date(
    now
      .toLocaleString("sv-SE", { timeZone: "Asia/Karachi" })
      .replace(" ", "T") + "Z",
  );
  return Array.from({ length: 8 }, (_, i) => {
    const d = new Date(local);
    d.setUTCDate(local.getUTCDate() + i);
    const date = d.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    });
    const slots =
      d.getUTCDay() === 0
        ? []
        : [11, 14, 17, 18, 19, 20]
            .filter((h) => i > 0 || h > local.getUTCHours())
            .map((h) => (h === 11 ? "11 am" : h - 12 + " pm"));
    return { date, slots, closed: d.getUTCDay() === 0 };
  });
}
