import type { Metadata, Viewport } from "next";
import "../../globals.css";
import { fontVariables } from "../../fonts";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata("ar");
export const viewport: Viewport = { themeColor: "#26262a" };

export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
