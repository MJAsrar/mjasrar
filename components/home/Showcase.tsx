"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import Icon from "@/components/site/AgencyIcon";
import ProjectArt, { type Art } from "./ProjectArt";
import shared from "@/components/site/agency.module.css";
import styles from "./showcase.module.css";

export type ShowcaseProject = { art: Art; name: string; category: string; summary: string; href: string };

export default function Showcase({ projects }: { projects: ShowcaseProject[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ShowcaseProject>();
  const rail = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  function slide(delta: number) {
    const items = rail.current?.children;
    if (!items) return;
    const target = (index + delta + items.length) % items.length;
    items[target].scrollIntoView({ block: "nearest", inline: "start" });
  }

  return (
    <section className={styles.section} id="work" aria-labelledby="selected-work">
      <div className={styles.head}>
        <h2 id="selected-work">
          Selected work<span>.</span>
        </h2>
        <Link href="/work" className={shared.inline}>
          All work <Icon name="ne" />
        </Link>
        <div className={styles.arrows}>
          <button aria-label="Previous project" onClick={() => slide(-1)}>
            <Icon name="back" />
          </button>
          <button aria-label="Next project" onClick={() => slide(1)}>
            <Icon name="next" />
          </button>
          <span className={styles.sr} aria-live="polite">
            {projects[index].name}, {index + 1} of {projects.length}
          </span>
        </div>
      </div>
      <ul
        ref={rail}
        className={styles.projects}
        onScroll={(e) => {
          const el = e.currentTarget;
          const distance = el.scrollWidth - el.clientWidth;
          if (distance > 0) {
            // Safari allows scrolling beyond the first and last snap points.
            const progress = Math.max(0, Math.min(1, el.scrollLeft / distance));
            setIndex(Math.round(progress * (projects.length - 1)));
          }
        }}
      >
        {projects.map((p) => (
          <li key={p.href}>
            <a
              href={p.href}
              aria-haspopup="dialog"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                event.preventDefault();
                setSelected(p);
                dialog.current?.showModal();
                trackEvent("Project viewed", "project_view", { project: p.href });
              }}
            >
              <ProjectArt art={p.art} />
              <span className={styles.caption}>
                {p.name}
                <Icon name="ne" />
              </span>
              <span className={styles.meta}>{p.category}</span>
            </a>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className={shared.dialog + " " + styles.preview}
        aria-label={selected?.name ?? "Project details"}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <button aria-label="Close project" className={shared.close} onClick={() => dialog.current?.close()}>
            <Icon name="close" />
          </button>
          {selected && (
            <>
              <ProjectArt art={selected.art} />
              <div className={styles.copy}>
                <span className={styles.meta}>{selected.category}</span>
                <h2>{selected.name}</h2>
                <p>{selected.summary}</p>
                <Link className={shared.inline} href={selected.href} onNavigate={() => dialog.current?.close()}>
                  {selected.art === "website" ? "Open website demo" : "Read case study"} <Icon name="ne" />
                </Link>
              </div>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
