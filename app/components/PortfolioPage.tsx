import { ViewTransition } from "react";
import About from "./About";
import AssistantWidget from "./AssistantWidget";
import Contact, { Footer } from "./Contact";
import Experience from "./Experience";
import Hero from "./Hero";
import Motion from "./Motion";
import Navbar from "./Navbar";
import Services from "./Services";
import Skills from "./Skills";
import Work from "./Work";
import { content, type Lang } from "../content";
import { structuredData } from "../lib/seo";

export default function PortfolioPage({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)).replace(/</g, "\\u003c") }}
      />
      <Motion />
      <Navbar name={t.name} nav={t.nav} />
      <ViewTransition enter="page" exit="page" default="none">
        <main id="top">
          <Hero lang={lang} />
          <About lang={lang} />
          <Work lang={lang} />
          <Services lang={lang} />
          <Experience lang={lang} />
          <Skills lang={lang} />
          <Contact lang={lang} title={t.contact.title} text={t.contact.text} />
        </main>
      </ViewTransition>
      <Footer lang={lang} />
      <AssistantWidget lang={lang} t={t.assistant} />
    </>
  );
}
