"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { COMPANY, type PROJECT_SOURCES } from "@/lib/site";
import Icon from "./AgencyIcon";
import WhatsAppLink from "./WhatsAppLink";
import BookCall from "./BookCall";
import styles from "./agency.module.css";

type Source = (typeof PROJECT_SOURCES)[number];

function ContactOptions({ from, close }: { from: Source; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label="Start a project"
      onClose={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      <div className={styles.contact}>
        <button className={styles.close} aria-label="Close contact options" onClick={() => dialog.current?.close()}>
          <Icon name="close" />
        </button>
        <h2>
          Start a project<span>.</span>
        </h2>
        <p>Tell us what you have in mind. Junaid answers our WhatsApp directly.</p>
        <Link href={`/contact?from=${from}`} onNavigate={() => dialog.current?.close()}>
          <Icon name="pen" />
          <span>
            Send a project brief<small>Describe your project and timeline</small>
          </span>
          <Icon name="ne" />
        </Link>
        <WhatsAppLink
          from={from}
          className={styles.channel}
          text="Hi Junaid, I’d like to talk about a project with MJAsrar."
        >
          <span>
            WhatsApp<small>+92 339 2220951</small>
          </span>
          <Icon name="ne" />
        </WhatsAppLink>
        <a href={`mailto:${COMPANY.email}`}>
          <Icon name="mail" />
          <span>
            Email<small>{COMPANY.email}</small>
          </span>
          <Icon name="ne" />
        </a>
        <BookCall from={from} className={styles.channel}>
          <Icon name="calendar" />
          <span>
            Book a call<small>Choose a time on Google Calendar</small>
          </span>
        </BookCall>
      </div>
    </dialog>
  );
}

export default function ProjectLink({
  from,
  children,
  className,
}: {
  from: Source;
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a
        href={`/contact?from=${from}`}
        className={className}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>
      {open && <ContactOptions from={from} close={() => setOpen(false)} />}
    </>
  );
}
