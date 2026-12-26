import type { Metadata, Viewport } from "next";
import "../../globals.css";
import { fontVariables } from "../../fonts";
import { ARRIVED } from "../../lib/arrived";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata("ar");
export const viewport: Viewport = { themeColor: "#f3f6f6" };

export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={fontVariables} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: ARRIVED }} />
        {children}
      </body>
    </html>
  );
}
