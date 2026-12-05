import Link from "next/link";
import AgentDemo from "@/components/site/AgentDemo";
import ContactBand from "@/components/site/ContactBand";
import { ArrowUpRight } from "@/components/site/Icons";
import WhatsAppLink from "@/components/site/WhatsAppLink";
import Globe from "@/components/home/Globe";
import HeroBrief from "@/components/home/HeroBrief";
import { COMPANY, COMPANY_SOCIAL, TEAM, TESTIMONIALS } from "@/lib/site";
import "./home.css";


const CHATS = [
  {
    from: "Dubai",
    lang: "Arabic",
    msg: "هل توصلون إلى الشارقة اليوم؟",
    rtl: true,
    gloss: "Do you deliver to Sharjah today?",
    reply: "Yes, today before 6 pm. Shall I book it?",
    status: "Answered",
    time: "23:41",
    tone: "ok",
  },
  {
    from: "Manchester",
    lang: "English",
    msg: "Can I move Friday’s booking to Monday?",
    reply: "Done: Monday at 10:30. Confirmation sent.",
    status: "Answered",
    time: "23:44",
    tone: "ok",
  },
  {
    from: "Karachi",
    lang: "Voice note",
    msg: "“Pichle order ki shikayat hai…”",
    gloss: "A complaint about a previous order.",
    reply: "Passed to a person, who replies first thing in the morning.",
    status: "To a person",
    time: "23:52",
    tone: "human",
  },
];

const FAQ = [
  {
    q: "Where are you, and how do we work together?",
    a: "We’re a team of three in Islamabad (UTC+5), working remotely with clients worldwide. Our day overlaps with mornings in the UK and Europe, the whole Gulf working day and late evenings in the US. Calls, documents and contracts are in English, and you can reach us on WhatsApp.",
  },
  {
    q: "What does a project cost?",
    a: "Projects start from $300. Every project has a fixed price, agreed in writing with the scope before work starts, and each quote estimates the monthly running costs too. One WhatsApp assistant we built costs under $5 a month to host.",
  },
  {
    q: "What happens when the AI gets something wrong?",
    a: "We test on real messages from your customers before launch and give you the accuracy number. When the assistant isn’t sure, it hands over to a person instead of guessing, and conversations are logged so mistakes get found and fixed. Your data stays in accounts you own.",
  },
];

const quote = TESTIMONIALS[0];

export default function HomePage() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: COMPANY.url,
    logo: `${COMPANY.url}/favicon.svg`,
    email: COMPANY.email,
    description: COMPANY.description,
    founder: TEAM.map((t) => ({ "@type": "Person", name: t.name })),
    address: { "@type": "PostalAddress", addressLocality: COMPANY.city, addressCountry: "PK" },
    sameAs: COMPANY_SOCIAL.map((l) => l.href),
  };

  return (
    <div className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />

      <section className="st-hero" aria-labelledby="hero-title">
        <div className="st-wrap st-hero-grid">
          <div className="st-hero-copy">
            <h1 id="hero-title">Every message answered, wherever it’s sent from.</h1>
            <p className="st-lead">
              We’re a team of three building AI assistants and software that reply to your customers in their own
              language, tested on your real messages before launch. Projects from $300, and a person is always reachable.
            </p>
            <HeroBrief />
            <p className="st-alt">
              Prefer to talk?{" "}
              <WhatsAppLink
                from="home-hero"
                className="st-link"
                text="Hi MJAsrar, I saw your website and I’d like to talk about a project."
              >
                Message us on WhatsApp
              </WhatsAppLink>{" "}
              or email{" "}
              <a className="st-link" href={`mailto:${COMPANY.email}`}>
                {COMPANY.email}
              </a>
            </p>
          </div>

          <div className="st-stage" aria-label="Example messages from customers around the world, and what happened to each">
            <Globe />
            {CHATS.map((c, i) => (
              <article key={c.from} className={`chat chat-${i + 1}`} style={{ animationDelay: `${0.25 + i * 0.12}s` }}>
                <header>
                  <span>{c.from}</span>
                  <span>{c.lang}</span>
                </header>
                <p className="chat-in" lang={c.rtl ? "ar" : undefined} dir={c.rtl ? "rtl" : undefined}>
                  {c.msg}
                </p>
                {c.gloss && <p className="chat-gloss">{c.gloss}</p>}
                <p className="chat-out">{c.reply}</p>
                <span className={`pill pill-${c.tone}`}>
                  <i aria-hidden="true" />
                  {c.status} · {c.time}
                </span>
              </article>
            ))}
            <p className="stage-note">Example conversations, written to show how our assistants behave.</p>
          </div>
        </div>
      </section>

      <section className="st-sec" aria-labelledby="proof-title">
        <div className="st-wrap">
          <div className="st-intro">
            <h2 id="proof-title">Shipped, and in use.</h2>
            <p>Client systems for retail, export and government teams, and products of our own.</p>
          </div>
          <div className="bento">
            <article className="tile tile-case">
              <span className="tile-kind">Client work · WhatsApp sales assistant</span>
              <h3>Leads in four languages, sorted before they reach sales.</h3>
              <p>
                A solar street-light manufacturer was paying $80 a month for a chatbot that couldn’t tell bulk buyers from
                retail customers. We replaced it with an assistant that answers from the catalogue in English, Spanish,
                French and Arabic, and passes serious buyers to the sales team.
              </p>
              <dl className="figs">
                <div>
                  <dt>98%</dt>
                  <dd>accuracy across 256 test queries, measured before launch</dd>
                </div>
                <div>
                  <dt>$80 → &lt;$5</dt>
                  <dd>a month: the old subscription against hosting the new system</dd>
                </div>
              </dl>
              <blockquote>
                <p>“{quote.quote}”</p>
                <footer>
                  {quote.who}, {quote.where}
                </footer>
              </blockquote>
              <Link className="st-link" href="/work/whatsapp-sales-assistant">
                Read the case study <ArrowUpRight />
              </Link>
            </article>

            <a className="tile tile-link tile-wide" href="https://recepza.mjasrar.site" target="_blank" rel="noopener noreferrer">
              <span className="tile-kind">Our product · Live</span>
              <h3>Recepza</h3>
              <p>A WhatsApp receptionist for clinics in Pakistan. It answers patients and books appointments, day and night.</p>
              <span className="tile-foot">
                Approved by Meta for the WhatsApp Business Platform <ArrowUpRight />
              </span>
            </a>

            <Link className="tile tile-link tile-wide" href="/work/autopsy">
              <span className="tile-kind">Our product · Live</span>
              <h3>Autopsy</h3>
              <p>A 3D atlas of how cars work. Take one of four cars apart in the browser, start its engine and find faults.</p>
              <span className="tile-foot">
                <b>1,679 → 193</b> draw calls per frame after optimisation
              </span>
            </Link>

            <Link className="tile tile-link" href="/work/nexus">
              <span className="tile-kind">Client work · Government</span>
              <h3>Nexus</h3>
              <p>An offline investigation platform for the National Accountability Bureau. It never touches a network.</p>
            </Link>
            <Link className="tile tile-link" href="/work/offline-pos">
              <span className="tile-kind">Client work · Retail</span>
              <h3>Offline-first till</h3>
              <p>Keeps a shop selling without internet, behind 332 automated tests.</p>
            </Link>
            <Link className="tile tile-link" href="/work/cowriteia">
              <span className="tile-kind">Our product · Live</span>
              <h3>CoWriteIA</h3>
              <p>Three cooperating agents that keep track of characters and plot across a whole novel.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="st-sec st-sec-line" aria-labelledby="demo-title">
        <div className="st-wrap">
          <div className="st-intro">
            <h2 id="demo-title">One voice note, from arrival to reply.</h2>
            <p>
              A customer messages a solar distributor in Urdu, late at night. Choose a step to see what the assistant did,
              and where a person took over.
            </p>
          </div>
          <AgentDemo />
        </div>
      </section>

      <section className="st-sec st-sec-line" aria-labelledby="team-title">
        <div className="st-wrap team-grid">
          <div className="st-intro">
            <h2 id="team-title">Three people you can reach.</h2>
            <p>
              You talk to the people who build your system, on WhatsApp, email or a call. We design, build and look after
              everything ourselves, from the first test set to support after launch.
            </p>
            <Link className="st-link" href="/about">
              About the company <ArrowUpRight />
            </Link>
          </div>
          <ul className="team">
            {TEAM.map((t) => (
              <li key={t.name}>
                <span className="avatar" aria-hidden="true">
                  {t.initials}
                </span>
                <b>{t.name}</b>
                <span>{t.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="st-sec st-sec-line" aria-labelledby="faq-title">
        <div className="st-wrap faq-grid">
          <h2 id="faq-title">Before you get in touch.</h2>
          <dl className="faq">
            {FAQ.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ContactBand />
    </div>
  );
}
