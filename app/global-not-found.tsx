import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Logo from "./components/Logo";
import { content, type Lang } from "./content";
import { fontVariables } from "./fonts";
import { servicePath } from "./services";

export const metadata: Metadata = {
  title: `404 | ${content.en.name}`,
  description: content.en.notFound.text,
};

/** One page for every wrong address, so it speaks both languages. */
export default function NotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className="deep lost">
          <div className="wrap">
            <Link href="/" className="brand" aria-label={content.en.name}>
              <Logo />
              {content.en.name}
            </Link>
            <p className="lost-code">
              <span className="plate">404</span>
            </p>
            <div className="lost-words">
              <Words lang="en" />
              <Words lang="ar" />
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}

function Words({ lang }: { lang: Lang }) {
  const t = content[lang];
  const home = lang === "ar" ? "/ar" : "/";
  const places = [
    { name: t.casePage.home, href: home },
    { name: t.servicePage.crumb, href: servicePath(lang) },
    { name: t.work.title, href: `${home}#work` },
    { name: t.nav.items[5].name, href: `${home}#contact` },
  ];
  const Title = lang === "en" ? "h1" : "h2";
  return (
    <section lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <Title className="h3">{t.notFound.title}</Title>
      <p className="muted mt-3">{t.notFound.text}</p>
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        {places.map((place) => (
          <li key={place.href}>
            <Link href={place.href} className="link">
              {place.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
