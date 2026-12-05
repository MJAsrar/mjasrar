import type { ReactNode } from "react";

// Section heading with an optional note under it. `n` and `label` are kept for
// call sites but no longer shown: numbering only belongs on real sequences.
export default function SectionHead({
  title,
  id,
  children,
}: {
  n: string;
  label: string;
  title: ReactNode;
  id: string;
  children?: ReactNode;
}) {
  return (
    <div className="sec-head">
      <div>
        <h2 id={id}>{title}</h2>
      </div>
      {children && <p className="sec-note">{children}</p>}
    </div>
  );
}
