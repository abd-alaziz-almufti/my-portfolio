import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/** A link that leaves the site, and says so with an arrow. */
export default function External({
  href,
  className = "link",
  arrow = false,
  children,
}: {
  href: string;
  className?: string;
  arrow?: boolean;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      {arrow && <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2.4} className="arrow-up" />}
    </a>
  );
}
