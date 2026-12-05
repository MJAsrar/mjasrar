import type { Metadata } from "next";
import Link from "next/link";
import ContactBand from "@/components/site/ContactBand";
import { Check } from "@/components/site/Icons";
import EngagementTabs from "@/components/site/EngagementTabs";
import SectionHead from "@/components/site/SectionHead";
import { PROCESS, SERVICE_GROUPS, WORK } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI agents, WhatsApp chatbots, document search (RAG), voice AI, computer vision, web applications, offline-first desktop software, and hosting and support.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>What we build, and what you get.</h1>
          <p className="page-lead">
            We take projects from first conversation to production and keep them running afterwards. Every project has a
            fixed price agreed before work starts, and projects start from $300.
          </p>
        </div>
      </header>

      <section className="sec">
        <div className="wrap svc-page">
          <nav className="svc-index" aria-label="Services on this page">
            {SERVICE_GROUPS.map((g) => (
              <div key={g.name}>
                <p className="label">{g.name}</p>
                <ul>
                  {g.services.map((s) => (
                    <li key={s.slug}>
                      <a href={`#${s.slug}`}>{s.short}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div>
            {SERVICE_GROUPS.map((g) => (
              <div className="svc-group" key={g.name}>
                <div className="svc-group-head">
                  <h2>{g.name}</h2>
                  <p>{g.intro}</p>
                </div>
                {g.services.map((s) => {
                  const related = WORK.filter((w) => w.services.includes(s.slug));
                  return (
                    <section key={s.slug} id={s.slug} className="svc-detail" aria-labelledby={`${s.slug}-title`}>
                      <h3 id={`${s.slug}-title`}>{s.name}</h3>
                      <p>{s.body}</p>
                      <div className="svc-cols">
                        <div>
                          <h4 className="label">What you get</h4>
                          <ul className="checks-list">
                            {s.deliverables.map((d) => (
                              <li key={d}>
                                <Check />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="label">Typical uses</h4>
                          <ul className="checks-list">
                            {s.examples.map((d) => (
                              <li key={d}>
                                <Check />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="svc-foot">
                        <ul className="tags" aria-label="Usually built with">
                          {s.stack.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                        {s.slug === "chatbots" && (
                          <p className="svc-related">
                            <Link className="u-link" href="/whatsapp-assistant">
                              The WhatsApp sales assistant, in detail
                            </Link>
                          </p>
                        )}
                        {related.length > 0 && (
                          <p className="svc-related">
                            <span>Related work</span>
                            {related.map((w) => (
                              <Link key={w.slug} className="u-link" href={`/work/${w.slug}`}>
                                {w.short}
                              </Link>
                            ))}
                          </p>
                        )}
                      </div>
                    </section>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-tint" aria-labelledby="engage-title">
        <div className="wrap">
          <SectionHead n="" label="" id="engage-title" title="Ways to work with us.">
            Start with a short sprint, a full project or ongoing support. Projects start from $300.
          </SectionHead>
          <EngagementTabs />
        </div>
      </section>

      <section className="sec" aria-labelledby="method-title">
        <div className="wrap">
          <SectionHead n="" label="" id="method-title" title="How a project runs.">
            You see working software early, and nothing goes live until it has been tested on your data.
          </SectionHead>
          <ol className="method">
            {PROCESS.map((p, i) => (
              <li key={p.title}>
                <span className="method-dot" aria-hidden="true" />
                <span className="method-step">Step {i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="tags">
                  {p.outputs.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
