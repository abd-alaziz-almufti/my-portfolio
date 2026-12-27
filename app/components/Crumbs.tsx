import { Fragment } from "react";
import Link from "next/link";

type Step = { name: string; href: string };

/** The way back up, from the home page to the page being read. */
export default function Crumbs({ label, trail, here }: { label: string; trail: Step[]; here: string }) {
  return (
    <nav aria-label={label}>
      <ol className="crumbs">
        {trail.map((step) => (
          <Fragment key={step.href}>
            <li>
              <Link href={step.href}>{step.name}</Link>
            </li>
            <li aria-hidden="true">/</li>
          </Fragment>
        ))}
        <li aria-current="page">{here}</li>
      </ol>
    </nav>
  );
}
