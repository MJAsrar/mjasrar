import type { Metadata } from "next";
import ContactBand from "@/components/site/ContactBand";
import { ArrowUpRight } from "@/components/site/Icons";
import SectionHead from "@/components/site/SectionHead";
import { COMPANY, FOUNDER_LINKS, PRINCIPLES, TEAM } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Junaid Asrar, Hashir Khan and Dilawar Rasool, the founders of MJAsrar, an independent technology agency in Islamabad.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Meet the people <span>behind MJAsrar.</span></h1>
          <p className="page-lead">
            We’re three founders in Islamabad building websites, software and AI tools for businesses around the world. You work directly with us from the first call through launch and support.
          </p>
        </div>
      </header>

      <section className="sec" aria-labelledby="principles-title">
        <div className="wrap">
          <SectionHead n="01" label="Principles" id="principles-title" title="How we work.">
            What you can expect when we work together.
          </SectionHead>
          <ul className="principles">
            {PRINCIPLES.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec-tint" aria-labelledby="founder-title">
        <div className="wrap split">
          <div>
            <h2 id="founder-title">The team.</h2>
            <ul className="team-list">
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
          <div className="founder-body">
            <p>
              When you start a project, we map out how your customers and team will use it. We share early designs, build a working version and walk you through the finished system.
            </p>
            <p>
              Junaid Asrar is an AI engineer who studied computer science at FAST–NUCES Islamabad and has built production AI
              for autonomous agents, document search and real-time computer vision.
            </p>
            <p>
              Competitive programming shaped Junaid’s approach to problems, with an ICPC regionals qualification in 2025 and
              second place in the All-Pakistan Speed Programming competition. Junaid also served as President of FAST
              Computing Society, the largest society at FAST Islamabad.
            </p>
            <div className="actions">
              <a className="btn" href={COMPANY.portfolio}>
                Junaid’s portfolio <ArrowUpRight />
              </a>
              {FOUNDER_LINKS.map((l) => (
                <a key={l.href} className="btn btn-ghost" href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="company-title">
        <div className="wrap split">
          <div>
            <h2 id="company-title">Company details.</h2>
          </div>
          <dl className="facts">
            <div>
              <dt>Name</dt>
              <dd>{COMPANY.legalName}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{COMPANY.registration}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>
                {COMPANY.city}, {COMPANY.country} ({COMPANY.timezone})
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
