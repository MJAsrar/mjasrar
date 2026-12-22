import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY, COMPANY_SOCIAL, TEAM, WORK } from "@/lib/site";
import ProjectLink from "@/components/site/ProjectLink";
import WhatsAppLink from "@/components/site/WhatsAppLink";
import Icon from "@/components/site/AgencyIcon";
import Orbit from "@/components/home/Orbit";
import Showcase, { type ShowcaseProject } from "@/components/home/Showcase";
import shared from "@/components/site/agency.module.css";
import styles from "@/components/home/home.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const capabilities = [
  {
    icon: "window",
    name: "Web design & development",
    text: "Help customers compare your services, book appointments and reach you on WhatsApp. We design for small screens first and give you a site you can update.",
    href: "/services#web",
    link: "Explore websites",
  },
  {
    icon: "code",
    name: "Custom software",
    text: "Replace a patchwork of spreadsheets with a portal, dashboard or desktop application built around your team. We can keep essential tasks working even when the internet goes down.",
    href: "/services#software",
    link: "Explore software",
  },
  {
    icon: "spark",
    name: "AI & automation",
    text: "Answer common questions, route sales enquiries and search your own documents. We test on real examples and leave sensitive decisions with your team.",
    href: "/services#agents",
    link: "Explore automation",
  },
  {
    icon: "cloud",
    name: "Cloud & integrations",
    text: "Connect the systems you already use. We deploy applications, set up monitoring and backups, and give you the documentation and account access to run them.",
    href: "/services#cloud",
    link: "Explore cloud services",
  },
] as const;

function clientProject(slug: string, art: "till" | "nexus", name: string, category: string): ShowcaseProject {
  const project = WORK.find((w) => w.kind === "client" && w.slug === slug);
  if (!project) throw new Error(`Missing featured project: ${slug}`);
  return { name, category, art, href: `/work/${slug}`, summary: project.summary };
}

const featured = [
  clientProject("offline-pos", "till", "Offline point of sale", "Retail software"),
  {
    name: "Prestige Dental",
    category: "Website design · Concept",
    art: "website",
    href: "/demo1",
    summary:
      "A website concept for a local clinic. Patients can compare treatments, explore the practice and find directions on their phones. The imagery is illustrative.",
  },
  clientProject("nexus", "nexus", "Nexus", "Offline desktop software"),
] satisfies ShowcaseProject[];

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
    <div className={shared.frame}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <section className={styles.hero} aria-labelledby="hero-title">
        <div>
          <h1 id="hero-title">
            Digital solutions.
            <br />
            <span>Real growth.</span>
          </h1>
          <p>
            MJAsrar is a technology agency in Islamabad. We build websites that bring in enquiries, custom software for
            your team and AI tools that handle routine work.
          </p>
          <div className={styles.actions}>
            <ProjectLink from="home-hero" className={shared.talk}>
              Talk to our team <Icon name="ne" />
            </ProjectLink>
            <a className={shared.inline} href="#work">
              See our work <Icon name="down" />
            </a>
          </div>
        </div>
        <Orbit />
      </section>
      <Showcase projects={featured} />
      <section className={styles.split} aria-labelledby="our-services">
        <div className={styles.heading}>
          <h2 id="our-services">
            What we do<span>.</span>
          </h2>
          <Link className={shared.inline} href="/services">
            All services <Icon name="ne" />
          </Link>
        </div>
        <div>
          {capabilities.map((item) => (
            <details key={item.name} name="capabilities">
              <summary>
                <Icon name={item.icon} />
                {item.name}
                <Icon name="plus" />
              </summary>
              <div>
                <p>{item.text}</p>
                <Link href={item.href} className={shared.inline}>
                  {item.link} <Icon name="ne" />
                </Link>
              </div>
            </details>
          ))}
        </div>
      </section>
      <section className={styles.split} aria-labelledby="our-agency">
        <h2 id="our-agency">
          Our agency<span>.</span>
        </h2>
        <div className={styles.about}>
          <p>Three founders in Islamabad, working with businesses around the world.</p>
          <p>
            Work directly with Junaid Asrar, Hashir Khan and Dilawar Rasool. We agree on scope and price up front, show
            you a working prototype and stay involved after launch.
          </p>
          <WhatsAppLink
            className={shared.inline}
            from="home-about"
            text="Hi Junaid, I’d like to talk about a project with MJAsrar."
          >
            Talk to Junaid <Icon name="ne" />
          </WhatsAppLink>
        </div>
      </section>
    </div>
  );
}
