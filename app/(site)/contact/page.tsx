import type { Metadata } from "next";
import BookCall from "@/components/site/BookCall";
import CopyEmail from "@/components/site/CopyEmail";
import ProjectBrief from "@/components/site/ProjectBrief";
import WhatsAppLink from "@/components/site/WhatsAppLink";
import { COMPANY, PROJECT_SOURCES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Start a website, software or automation project with MJAsrar. Send a brief, book a call or speak to our team on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ from?: string | string[] }> }) {
  const { from } = await searchParams;
  const source = PROJECT_SOURCES.find((s) => s === from) ?? "contact";
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>
            Start a <span>project.</span>
          </h1>
          <p className="page-lead">
            Tell us what you want to build or automate. A few sentences is enough. We reply within one working day, and
            projects start from $300.
          </p>
        </div>
      </header>

      <section className="sec">
        <div className="wrap contact-grid">
          <ProjectBrief source={source} />
          <aside className="contact-aside" aria-label="Other ways to reach us">
            {COMPANY.booking && (
              <div>
                <h2 className="label">Prefer to talk?</h2>
                <p>Pick a time for a 30-minute video call. No preparation needed.</p>
                <p className="aside-cta">
                  <BookCall from="contact-page" />
                </p>
              </div>
            )}
            <div>
              <h2 className="label">WhatsApp</h2>
              <p>Message the team directly. Junaid replies personally.</p>
              <p className="aside-cta">
                <WhatsAppLink
                  from="contact-page"
                  className="btn btn-ghost"
                  text="Hi MJAsrar, I’d like to talk about a project."
                >
                  Message us on WhatsApp
                </WhatsAppLink>
              </p>
            </div>
            <div>
              <h2 className="label">Email</h2>
              <a className="big-email u-link" href={`mailto:${COMPANY.email}`}>
                {COMPANY.email}
              </a>
              <div>
                <CopyEmail />
              </div>
            </div>
            <div>
              <h2 className="label">Studio</h2>
              <p>
                {COMPANY.city}, {COMPANY.country}. Working with clients remotely across time zones ({COMPANY.timezone}).
              </p>
            </div>
            <div>
              <h2 className="label">What happens next</h2>
              <ol>
                <li>We read your brief and reply with questions.</li>
                <li>A call to understand the problem and your systems.</li>
                <li>A written scope, timeline and fixed price.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
