const paths = {
  ne: "M5 19 19 5M5 5h14v14",
  down: "M12 2v19m-7-7 7 7 7-7",
  next: "M2 12h20m-8-8 8 8-8 8",
  back: "M22 12H2m8-8-8 8 8 8",
  chevron: "m5 9 7 7 7-7",
  plus: "M4 12h16M12 4v16",
  close: "M5 5l14 14M5 19 19 5",
  menu: "M2 8h20M2 16h20",
  bubble: "M5 17A9 9 0 1 1 9 20.5L3 22z M8 10h8M8 14h4",
  cube: "M12 1 22 6.5v11L12 23 2 17.5v-11zM12 23V12l10-5.5M12 12 2 6.5M7 4l10 5.5",
  pen: "M3 21l5-1 13-13-4-4L4 16zM14 6l4 4M13 21h8",
  mail: "M2 5h20v14H2zM2 6l10 7 10-7",
  calendar: "M3 5h18v16H3zM3 10h18M7 3v4M17 3v4",
  window: "M2 4h20v16H2zM2 9h20M5 6.5h.5m2 0H8",
  code: "M7 6 1 12l6 6M17 6l6 6-6 6M14 3l-4 18",
  spark: "M3 12c6 0 9-3 9-9 0 6 3 9 9 9-6 0-9 3-9 9 0-6-3-9-9-9ZM18 5h4m-2-2v4",
  cloud: "M6 18h12a4.5 4.5 0 0 0 .8-8.9A7 7 0 0 0 5.4 8.5 4.8 4.8 0 0 0 6 18Z",
};

export default function AgencyIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      width="1.18em"
      height="1.18em"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
