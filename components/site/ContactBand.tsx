import Link from "next/link";
import BookCall from "./BookCall";
import { ArrowUpRight } from "./Icons";
import WhatsAppLink from "./WhatsAppLink";

// The closing call to action used at the end of most pages.
// `n` is kept for older call sites; section numbers are no longer shown.
export default function ContactBand({}: { n?: string }) {
  return (
    <section className="st-close" aria-labelledby="contact-title">
      <div className="st-wrap close-grid">
        <div>
          <h2 id="contact-title">What would you like to build?</h2>
          <p>
            Tell us about your project. We’ll reply within one working day with questions or a time to talk.
          </p>
        </div>
        <div className="close-actions">
          <Link className="st-btn" href="/contact">
            Send a brief <ArrowUpRight />
          </Link>
          <WhatsAppLink
            from="contact-band"
            className="st-btn st-btn-ghost"
            text="Hi MJAsrar, I saw your website and I’d like to talk about a project."
          >
            WhatsApp us
          </WhatsAppLink>
          <BookCall from="contact-band" className="st-btn st-btn-ghost" />
        </div>
      </div>
    </section>
  );
}
