import { EMAIL } from "../content";

/** The address, with the stroke running from it to the edge of the screen. */
export default function MailLine({ href }: { href: string }) {
  return (
    <a href={href} className="mail">
      <span dir="ltr">{EMAIL}</span>
      <span className="mail-bar" aria-hidden="true" />
    </a>
  );
}
