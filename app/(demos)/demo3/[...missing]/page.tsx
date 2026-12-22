import { notFound } from "next/navigation";
// Without this, unknown clinic addresses show the MJAsrar 404 page.
export default function Missing() {
  notFound();
}
