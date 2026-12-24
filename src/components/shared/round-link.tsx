import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { cn } from "@/lib/utils";

type Props = { to: string; children: ReactNode; className?: string };

function SmartLink({ to, children, className }: Props) {
  if (/^https?:/.test(to)) {
    return (
      <a href={to} target="_blank" rel="noopener" className={className}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (to.startsWith("/") && !to.endsWith(".pdf")) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={to} className={className}>
      {children}
    </a>
  );
}

/** The large circular call to action. */
export function RoundLink({ to, children, className }: Props) {
  return (
    <Magnetic className="w-fit">
      <SmartLink
        to={to}
        className={cn(
          "fill grid size-36 place-items-center rounded-full bg-marigold p-4 text-center text-base text-ink sm:size-44",
          className,
        )}
      >
        <span>{children}</span>
      </SmartLink>
    </Magnetic>
  );
}

export function PillLink({ to, children, className }: Props) {
  return (
    <Magnetic className="w-fit max-w-full" strength={0.2}>
      <SmartLink
        to={to}
        className={cn(
          "fill inline-flex min-h-14 max-w-full items-center justify-center rounded-full border border-input px-7 py-4 text-base",
          className,
        )}
      >
        <span className="truncate">{children}</span>
      </SmartLink>
    </Magnetic>
  );
}
