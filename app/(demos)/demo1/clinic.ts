// Checked against the clinic's Google listing and reviews on 20 Dec 2026.
export const clinic = {
  phone: "0324 4060777",
  tel: "tel:+923244060777",
  hours: "Monday to Saturday, 2\u00a0pm to 8\u00a0pm",
  rating: "4.9",
  reviews: 13,
  // Reviewers spell the name Sonera and Sunaira. Confirm before launch.
  dentist: "Dr. Sonera",
  listing:
    "https://www.google.com/maps/search/?api=1&query=Prestige+Dental+Services&query_place_id=ChIJ45VdTRjt3zgRHuesgs5GdlQ",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=33.5685077%2C73.1396136&destination_place_id=ChIJ45VdTRjt3zgRHuesgs5GdlQ",
};
// Treatments patients mention in their Google reviews.
export const reviewed = ["cleaning", "root-canal", "crowns", "extraction"];
// Sample treatments, fees and times. Replace with the clinic's own before launch.
export const treatments = [
  {
    slug: "check-up",
    group: "Check and clean",
    reason: "I need a routine visit",
    image: "consult",
    heading: "A place to start",
    intro: "Tell your dentist what has changed since your last visit. If you have several concerns, start with the one that affects your day most.",
    steps: ["Your dentist asks about your concerns, medical history and any medicines you take.", "They examine your teeth and gums, and take an X-ray if one is needed.", "You go through the findings, options and costs together."],
    questions: ["What needs attention first?", "What can wait until a later visit?", "What would each option cost?"],
    name: "Dental check-up",
    price: 2000,
    minutes: 30,
  },
  {
    slug: "cleaning",
    group: "Check and clean",
    reason: "I’m due a cleaning",
    image: "care",
    heading: "Scaling and polishing",
    intro: "Brushing can’t remove tartar once it has hardened. Scaling lifts it from around the gum line, and polishing smooths away surface stains.",
    steps: ["Your dentist checks your gums and looks for tartar.", "Tartar is removed from each tooth, including along the gum line.", "Your teeth are polished and you’re shown the spots that need more attention at home."],
    questions: ["How often should I come back for a cleaning?", "Will my teeth feel sensitive afterwards?", "Am I missing any areas when I brush?"],
    name: "Scaling and polishing",
    price: 5000,
    minutes: 45,
  },
  {
    slug: "gum-care",
    group: "Check and clean",
    reason: "My gums bleed or feel sore",
    image: "care",
    heading: "A closer look at your gums",
    intro: "Bleeding when you brush is worth getting checked. Mention when it started and whether anything has changed since your last cleaning.",
    steps: ["Your dentist asks what you’ve noticed and when it began.", "They measure the space between your gums and teeth to check for gum disease.", "You agree on a plan, which may include a deeper cleaning and a follow-up."],
    questions: ["What did the measurements show?", "How will we track changes over time?", "Will I need a separate cleaning visit?"],
    name: "Gum assessment",
    price: 2500,
    minutes: 45,
  },
  {
    slug: "root-canal",
    group: "Repair and replace",
    reason: "I have a toothache",
    image: "studio",
    heading: "Help with a painful tooth",
    intro: "A toothache has several possible causes, so the first step is finding the right one. If the nerve is infected, a root canal can often save the tooth.",
    steps: ["Your dentist tests the tooth and takes an X-ray to find the cause.", "The area is numbed, then the infected tissue inside the tooth is removed and cleaned out.", "The tooth is sealed. Back teeth often need a crown to protect them."],
    questions: ["Is there another way to save this tooth?", "How many visits will it take?", "Does the price include the crown?"],
    name: "Root canal treatment",
    price: 15000,
    minutes: 60,
  },
  {
    slug: "fillings",
    group: "Repair and replace",
    reason: "I have a cavity or chipped tooth",
    image: "studio",
    heading: "Repair a cavity or a chip",
    intro: "Tooth-coloured filling material is matched to your own shade and shaped to your bite. Small cavities are usually simpler to repair than large ones.",
    steps: ["Your dentist checks how deep the damage goes and numbs the area if needed.", "Decay is removed and the tooth is cleaned.", "The filling is placed in layers, hardened with a light and adjusted to your bite."],
    questions: ["Is a filling enough, or does the tooth need a crown?", "How long should this filling last?", "When can I eat normally?"],
    name: "Tooth-coloured filling",
    price: 4000,
    minutes: 45,
  },
  {
    slug: "crowns",
    group: "Repair and replace",
    reason: "My tooth is broken or weak",
    image: "patient",
    heading: "Protect a weakened tooth",
    intro: "A crown covers a tooth that has cracked, worn down or had a root canal. A bridge uses the teeth on either side to fill a gap.",
    steps: ["Your dentist checks whether the tooth can support a crown.", "You compare materials, such as zirconia and porcelain fused to metal.", "You get a treatment plan covering the number of visits and the full cost."],
    questions: ["Which material suits this tooth?", "Will I have a temporary crown while I wait?", "What happens if the crown comes loose?"],
    name: "Crowns and bridges",
    price: 2500,
    minutes: 30,
  },
  {
    slug: "extraction",
    group: "Repair and replace",
    reason: "I may need a tooth removed",
    image: "consult",
    heading: "Having a tooth removed",
    intro: "Removing a tooth is usually the last option, after a filling, root canal or crown has been ruled out. Ask what you can do about the gap before you decide.",
    steps: [
      "Your dentist examines the tooth and may take an X-ray of the roots.",
      "The area is numbed. You should feel pressure, but tell your dentist if you feel pain.",
      "You bite on gauze to stop the bleeding and get written aftercare instructions.",
    ],
    questions: [
      "Can this tooth still be saved?",
      "What should I avoid doing for the next few days?",
      "What are my options for filling the gap?",
    ],
    name: "Tooth extraction",
    price: 4000,
    minutes: 45,
  },
  {
    slug: "implants",
    group: "Repair and replace",
    reason: "I want to replace a missing tooth",
    image: "patient",
    heading: "Replacing a missing tooth",
    intro: "An implant consultation is a chance to compare options before making a decision. Bring any previous estimates so you can compare what each one covers.",
    steps: ["Your dentist checks the gap, the teeth beside it and your gums.", "Imaging shows whether there is enough bone to hold an implant.", "You compare an implant with a bridge or denture, including time and cost."],
    questions: ["How would an implant compare with a bridge or denture for me?", "How many appointments would I need, and how far apart?", "Does the quote cover imaging, the final tooth and follow-up visits?"],
    name: "Implant consultation",
    price: 3500,
    minutes: 45,
  },
  {
    slug: "braces",
    group: "Straighten and brighten",
    reason: "I want straighter teeth",
    image: "consult",
    heading: "Straighten your teeth",
    intro: "Braces and clear aligners both move teeth gradually. Which one suits you depends on your bite, your routine and how much movement is needed.",
    steps: ["Your dentist examines your bite and how your teeth fit together.", "Photos, X-rays or a mould may be taken to plan the movement.", "You compare braces and aligners, with the likely length and cost of each."],
    questions: ["How long would treatment take for me?", "How often are the adjustment visits?", "Will I need a retainer afterwards?"],
    name: "Braces consultation",
    price: 2500,
    minutes: 45,
  },
  {
    slug: "whitening",
    group: "Straighten and brighten",
    reason: "I want whiter teeth",
    image: "patient",
    heading: "Brighten your smile",
    intro: "Whitening works on natural teeth. It won’t change the colour of crowns, veneers or fillings, so your dentist checks for those first.",
    steps: ["Your dentist checks for cavities, sore gums and existing dental work.", "Your current shade is recorded and your gums are protected.", "The whitening gel is applied, then you compare the new shade with the old one."],
    questions: ["Will my teeth be sensitive afterwards?", "How long is the result likely to last?", "What should I avoid eating or drinking?"],
    name: "Teeth whitening",
    price: 18000,
    minutes: 60,
  },
];
const rupees = new Intl.NumberFormat("en-GB");
export const fee = (amount: number) => "Rs\u00a0" + rupees.format(amount);
export const groups = [...new Set(treatments.map((t) => t.group))];
export const evening = ["5\u00a0pm", "6\u00a0pm", "7\u00a0pm"];
const OPENS = 14;
const CLOSES = 20;
function islamabad(now: Date) {
  return new Date(
    now
      .toLocaleString("sv-SE", { timeZone: "Asia/Karachi" })
      .replace(" ", "T") + "Z",
  );
}
export function openStatus(now = new Date()) {
  const local = islamabad(now);
  const day = local.getUTCDay();
  const hour = local.getUTCHours();
  if (day !== 0 && hour >= OPENS && hour < CLOSES) return "Open now until 8\u00a0pm";
  if (day !== 0 && hour < OPENS) return "Opens today at 2\u00a0pm";
  return day === 6 ? "Opens Monday at 2\u00a0pm" : "Opens tomorrow at 2\u00a0pm";
}
export function availability(now = new Date()) {
  const local = islamabad(now);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(local);
    d.setUTCDate(local.getUTCDate() + i);
    const part = (options: Intl.DateTimeFormatOptions) =>
      d.toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
    const closed = d.getUTCDay() === 0;
    const slots = closed
      ? []
      : Array.from({ length: CLOSES - OPENS }, (_, n) => OPENS + n)
          .filter((h) => i > 0 || h > local.getUTCHours())
          .map((h) => h - 12 + "\u00a0pm");
    return {
      key: d.toISOString().slice(0, 10),
      date: part({ weekday: "short", day: "numeric", month: "short" }),
      label: i === 0 ? "Today" : part({ weekday: "short" }),
      number: part({ day: "numeric" }),
      month: part({ month: "short" }),
      slots,
      closed,
    };
  });
}
