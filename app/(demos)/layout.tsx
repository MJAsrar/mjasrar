import { Geist } from "next/font/google";
const sans = Geist({ subsets: ["latin"], variable: "--sans" });
export const metadata = { robots: { index: false, follow: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
