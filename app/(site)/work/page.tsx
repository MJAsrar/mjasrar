import type { Metadata } from "next";
import Link from "next/link";
import ContactBand from "@/components/site/ContactBand";
import ProjectArt from "@/components/home/ProjectArt";
import WorkCover from "@/components/site/WorkCover";
import { WORK, type CaseStudy } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies: a multilingual WhatsApp sales assistant, an offline investigation platform for government, an offline-first point of sale, and our own AI and 3D products.",
  alternates: { canonical: "/work" },
};

function Grid({ items }: { items: CaseStudy[] }) {
  return (
    <ul className="work-grid">
      {items.map((w) => (
        <li key={w.slug}>
          <Link className="work-card" href={`/work/${w.slug}`}>
            {w.slug === "offline-pos" || w.slug === "nexus" ? (
              <ProjectArt art={w.slug === "nexus" ? "nexus" : "till"} />
            ) : (
              <WorkCover w={w} />
            )}
            <p className="label">
              {w.place}
              <span className="status" data-status={w.status}>
                {w.status}
              </span>
            </p>
            <h3>{w.title}</h3>
            <p>{w.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function WorkPage() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>
            Our <span>work.</span>
          </h1>
          <p className="page-lead">
            Explore client projects in retail, government and manufacturing, a website concept for a local clinic and
            the products we build in-house.
          </p>
        </div>
      </header>

      <section className="sec">
        <div className="wrap">
          <div className="work-group">
            <h2 className="work-group-title">Client work</h2>
            <Grid items={WORK.filter((w) => w.kind === "client")} />
          </div>
          <div className="work-group">
            <h2 className="work-group-title">Website concepts</h2>
            <Link className="work-concept" href="/demo1" prefetch={false}>
              <ProjectArt art="website" />
              <div>
                <p className="label">Concept · Healthcare</p>
                <h3>Prestige Dental</h3>
                <p>
                  A mobile website concept for exploring treatments, finding directions and requesting a visit. Includes
                  illustrative imagery.
                </p>
                <span className="st-link">Explore the demo ↗</span>
              </div>
            </Link>
          </div>
          <div className="work-group">
            <h2 className="work-group-title">Our own products</h2>
            <Grid items={WORK.filter((w) => w.kind === "product")} />
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
