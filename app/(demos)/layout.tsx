import { Manrope, Newsreader } from "next/font/google";
const sans = Manrope({ subsets: ["latin"], variable: "--sans" });
const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--serif",
});
export const metadata = { robots: { index: false, follow: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable + " " + serif.variable}>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
