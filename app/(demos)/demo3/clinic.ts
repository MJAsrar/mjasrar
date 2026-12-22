// Checked against the clinic's Google listing, reviews and signs on 22 Dec 2026.
export const clinic = {
  name: "Lavender Aesthetics",
  phone: "0333 4270007",
  tel: "tel:+923334270007",
  hours: "Monday to Saturday, 11\u00a0am to 8\u00a0pm",
  rating: "4.7",
  reviews: 558,
  doctor: "Dr. Shyfa Niazi",
  street: "Unit 6, Block 12C, College Road",
  area: "Jinnah Super Market, F-7, Islamabad",
  listing:
    "https://www.google.com/maps/search/?api=1&query=Lavender+Aesthetics&query_place_id=ChIJkafhiUO_3zgR8f6geizi8mI",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=33.7216459%2C73.0574226&destination_place_id=ChIJkafhiUO_3zgR8f6geizi8mI",
};
// How often each topic comes up in the clinic's Google reviews.
export const topics = [
  { label: "Cooperative staff", count: 69 },
  { label: "Hair PRP", count: 53, slug: "hair-prp" },
  { label: "HydraFacial", count: 52, slug: "aqua-pure-facials" },
  { label: "Laser treatment", count: 35, slug: "laser-hair-removal" },
  { label: "Face PRP", count: 17, slug: "face-prp" },
];
// From the price card photographed in the clinic in July 2024. Confirm before launch.
export const facials = [
  { id: "aqua-pure-basic", name: "Aqua Pure Basic", steps: 5, minutes: 30, price: 4000 },
  { id: "aqua-pure-silver", name: "Aqua Pure Silver", steps: 5, minutes: 30, price: 5000 },
  { id: "aqua-pure-gold", name: "Aqua Pure Gold", steps: 7, minutes: 40, price: 7000 },
  { id: "glow-facial", name: "Lavender Glow Facial", steps: 7, minutes: 50, price: 8000 },
  { id: "signature-aqua-pure", name: "Signature Aqua Pure", steps: 13, minutes: 80, price: 12000 },
];
export const treatments = [
  {
    slug: "aqua-pure-facials",
    group: "Facials",
    name: "Aqua Pure facials",
    reason: "My skin looks tired",
    image: "facial",
    heading: "Wash the week off your skin",
    intro:
      "A water-based facial that cleans, exfoliates and clears pores with gentle suction, then puts moisture back. There is usually no downtime.",
    steps: [
      "Your skin is checked and cleansed.",
      "A water and serum handpiece lifts dead skin and clears pores.",
      "Hydrating serums go on while your skin is freshly cleaned.",
      "You leave with sunscreen on and advice for the next few days.",
    ],
    ask: ["Which of the five facials suits my skin?", "Can I have it before an event?", "How often should I come back?"],
    after: "Skip heavy makeup for the rest of the day, and wear sunscreen outside.",
  },
  {
    slug: "carbon-facial",
    group: "Facials",
    name: "Carbon laser facial",
    reason: "My skin is oily and my pores show",
    image: "laser",
    heading: "For oily skin and visible pores",
    intro:
      "A thin layer of carbon lotion goes on your face, then a laser passes over it. The carbon lifts away with oil and dead skin.",
    steps: [
      "Your skin is checked and cleansed.",
      "Carbon lotion is spread over your face and left to settle.",
      "You wear eye shields while the laser passes over your skin.",
      "What’s left is cleaned off, and sunscreen goes on.",
    ],
    ask: ["Is it right for my skin tone?", "How many sessions would you suggest?", "Which of my creams should I stop first?"],
    after: "Expect a little warmth or redness. Stay out of strong sun and use sunscreen every day.",
  },
  {
    slug: "bb-glow",
    group: "Facials",
    name: "BB Glow",
    reason: "I want a more even tone without makeup",
    image: "consult",
    heading: "A light, even tint",
    intro:
      "Tinted serum is worked into the very top of the skin with fine needles, for a sheer, even look that fades over time.",
    steps: [
      "Your skin tone is matched and any allergies are noted.",
      "Your face is cleansed and numbed if you need it.",
      "The tinted serum is worked in with a fine-needle device.",
      "A calming mask goes on before you leave.",
    ],
    ask: ["What is in the tint?", "Can I have a patch test first?", "How long will it last on my skin?"],
    after: "Leave your skin alone for the first day: no makeup, no steam and no swimming.",
  },
  {
    slug: "laser-hair-removal",
    group: "Laser",
    name: "Laser hair removal",
    reason: "I’m tired of waxing",
    image: "laser",
    heading: "Fewer waxing appointments",
    intro:
      "Laser light heats the root of each hair to slow its growth. Hair grows in cycles, so it takes a course of sessions. The clinic’s laser combines three wavelengths in one handpiece.",
    steps: [
      "Your skin, hair and medicines are checked, and a small patch is tested.",
      "The area is shaved and cool gel goes on.",
      "You wear eye shields while the handpiece moves over the area.",
      "Your skin is cooled and your next session is planned.",
    ],
    ask: ["How many sessions will this area need?", "Is it safe for my skin tone?", "What if some hair grows back?"],
    after: "Shave between sessions, but don’t wax or pluck. Keep the area out of the sun.",
  },
  {
    slug: "pigmentation-laser",
    group: "Laser",
    name: "Pico and Q-switch laser",
    reason: "I have dark spots or acne marks",
    image: "consult",
    heading: "For dark spots and acne marks",
    intro:
      "Very short pulses of light break up pigment so your body can clear it. The first step matters most: finding out what kind of mark you have.",
    steps: [
      "The doctor looks at your marks and asks how long you’ve had them.",
      "A small patch is tested if your skin needs it.",
      "You wear eye shields while the laser treats each area.",
      "Your skin is cooled, and sunscreen goes on.",
    ],
    ask: ["What kind of pigmentation do I have?", "Could it come back?", "Do I need a cream as well?"],
    after: "Daily sunscreen matters more than anything else here. Marks may look darker before they fade.",
  },
  {
    slug: "hair-prp",
    group: "PRP",
    name: "Hair PRP",
    reason: "My hair is thinning",
    image: "prp",
    heading: "When your hair starts thinning",
    intro:
      "A small sample of your own blood is spun to separate the platelets, which are then injected into your scalp where hair is thinning. Patients mention it in their Google reviews more than any other treatment.",
    steps: [
      "The doctor examines your scalp and asks about your health and family history.",
      "A small blood sample is taken from your arm.",
      "The sample is spun for a few minutes to separate the platelets.",
      "The platelets are injected across the thinning areas.",
    ],
    ask: ["Why is my hair thinning?", "How many sessions before I can judge it?", "Will I need to keep it up?"],
    after: "Your scalp may feel tender. Wait a day before washing your hair.",
  },
  {
    slug: "face-prp",
    group: "PRP",
    name: "Face PRP",
    reason: "I have acne scars or fine lines",
    image: "prp",
    heading: "For acne scars and fine lines",
    intro:
      "Platelets from your own blood are applied to your face, often with microneedling, to help the skin repair itself over the following weeks.",
    steps: [
      "The doctor checks your skin and what you’d like to change.",
      "A small blood sample is taken and spun.",
      "Numbing cream goes on while you wait.",
      "The platelets are worked in with fine needles.",
    ],
    ask: ["Is PRP or laser better for my scars?", "How red will I be, and for how long?", "When will I see a change?"],
    after: "Your face may be red for a day or two. Skip makeup and strong sun until it settles.",
  },
  {
    slug: "hifu-face-lift",
    group: "Lift and contour",
    name: "HIFU face lift",
    reason: "My jawline is softer than it was",
    image: "consult",
    heading: "Firmer skin without surgery",
    intro:
      "Focused ultrasound warms the deeper layers of skin so they tighten slowly. There are no cuts, and changes show over weeks, not on the day.",
    steps: [
      "The doctor checks how much lift is realistic for your skin.",
      "The lines to treat are drawn on, and gel is applied.",
      "The handpiece delivers short pulses along each line.",
      "The gel is wiped off and you can go home.",
    ],
    ask: ["Am I a good candidate for this?", "How uncomfortable is it?", "How long do results usually last?"],
    after: "Mild soreness or swelling can last a few days, but you can usually go back to your routine the same day.",
  },
  {
    slug: "thread-lift",
    group: "Lift and contour",
    name: "Thread lift",
    reason: "I want a lift I can see sooner",
    image: "consult",
    heading: "A lift held by fine threads",
    intro:
      "Dissolving threads are placed under the skin to lift areas that have started to drop. It is a minor procedure, so the consultation comes first.",
    steps: [
      "The doctor examines your face and explains the risks.",
      "The entry points are marked and numbed.",
      "Fine threads are placed and gently tightened.",
      "You get written aftercare and a follow-up date.",
    ],
    ask: ["Who will do the procedure?", "What can go wrong, and what happens then?", "How long until the threads dissolve?"],
    after: "Expect some swelling and bruising. Sleep on your back and avoid opening your mouth wide for a couple of weeks.",
  },
  {
    slug: "lip-fillers",
    group: "Lift and contour",
    name: "Lip fillers",
    reason: "I want a little more shape to my lips",
    image: "consult",
    heading: "A little more shape",
    intro:
      "Gel filler is placed in small amounts to add shape or balance. Starting with less is easier to live with, and you can add more later.",
    steps: [
      "You talk through the shape you want, with a mirror.",
      "Your lips are cleaned and numbed.",
      "Small amounts of filler are placed, and you check as you go.",
      "You get aftercare advice and a review date.",
    ],
    ask: ["Which filler do you use, and can it be dissolved?", "How much would you suggest for me?", "What should I do if something feels wrong?"],
    after: "Swelling is normal for a few days. Call the clinic straight away if you have strong pain or your skin turns pale.",
  },
];
export const serviceIndex = (id: string) =>
  Math.max(
    services.findIndex((s) => s.id === id),
    0,
  );
export const groups = [...new Set(treatments.map((t) => t.group))];
export const photos: Record<string, string> = {
  Facials: "facial",
  Laser: "laser",
  PRP: "prp",
  "Lift and contour": "mirror",
};
// What can be booked: each facial by name, then the other treatments.
export const services = [
  ...facials.map((f) => ({ id: f.id, group: "Facials", name: f.name, minutes: f.minutes, price: f.price })),
  ...treatments
    .filter((t) => t.slug !== "aqua-pure-facials")
    .map((t) => ({ id: t.slug, group: t.group, name: t.name, minutes: undefined, price: undefined })),
];
export type Service = (typeof services)[number];
const rupees = new Intl.NumberFormat("en-GB");
export const fee = (amount: number) => "Rs\u00a0" + rupees.format(amount);

const OPENS = 11;
const CLOSES = 20;
const clock = (h: number) => (h > 12 ? h - 12 : h) + (h < 12 ? "\u00a0am" : "\u00a0pm");
export const periods = [
  { name: "Before 2\u00a0pm", times: [11, 12, 13].map(clock) },
  { name: "Afternoon", times: [14, 15, 16].map(clock) },
  { name: "Evening", times: [17, 18, 19].map(clock) },
];
export const evening = periods[2].times;
function islamabad(now: Date) {
  return new Date(
    now.toLocaleString("sv-SE", { timeZone: "Asia/Karachi" }).replace(" ", "T") + "Z",
  );
}
export function openStatus(now = new Date()) {
  const local = islamabad(now);
  const day = local.getUTCDay();
  const hour = local.getUTCHours();
  if (day !== 0 && hour >= OPENS && hour < CLOSES) return "Open now until 8\u00a0pm";
  if (day !== 0 && hour < OPENS) return "Opens today at 11\u00a0am";
  return day === 6 ? "Opens Monday at 11\u00a0am" : "Opens tomorrow at 11\u00a0am";
}
export function availability(now = new Date()) {
  const local = islamabad(now);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(local);
    d.setUTCDate(local.getUTCDate() + i);
    const part = (options: Intl.DateTimeFormatOptions) =>
      d.toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
    const closed = d.getUTCDay() === 0;
    return {
      key: d.toISOString().slice(0, 10),
      date: part({ weekday: "short", day: "numeric", month: "short" }),
      label: i === 0 ? "Today" : part({ weekday: "short" }),
      number: part({ day: "numeric" }),
      month: part({ month: "short" }),
      closed,
      slots: closed
        ? []
        : Array.from({ length: CLOSES - OPENS }, (_, n) => OPENS + n)
            .filter((h) => i > 0 || h > local.getUTCHours())
            .map(clock),
    };
  });
}
