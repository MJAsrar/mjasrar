"use client";

import { useEffect, useState } from "react";
import WhatsAppLink from "./WhatsAppLink";

// The floating WhatsApp button on offer pages. It stays hidden while the hero,
// which has its own WhatsApp buttons, is on screen.
export default function WaFloat({ from, text }: { from: string; text?: string }) {
  // Hidden until the observer reports; both offer pages have a hero.
  const [show, setShow] = useState<boolean | null>(null);

  useEffect(() => {
    const hero = document.querySelector(".lp-hero");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0.05 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div className="wa-float-wrap" data-show={show ?? false}>
      <WhatsAppLink from={from} className="wa-float" label="Chat with us on WhatsApp" text={text}>
        <span>Chat with us</span>
      </WhatsAppLink>
    </div>
  );
}
