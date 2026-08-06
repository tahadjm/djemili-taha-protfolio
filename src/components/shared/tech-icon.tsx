import { useState } from "react";
import { TechStack } from "@/types";
import { getTechIconUrl } from "@/data/tech-meta";
import { cn } from "@/lib/utils";

export function TechIcon({
  tech,
  color,
  className,
}: {
  tech: TechStack;
  /** hex color, no leading # (simpleicons.org convention) */
  color: string;
  className?: string;
}) {
  const [error, setError] = useState(false);
  const src = getTechIconUrl(tech, color);

  if (!src || error) return null;

  return (
    <img
      src={src}
      alt=""
      width={16}
      height={16}
      loading="lazy"
      onError={() => setError(true)}
      className={cn("h-4 w-4 shrink-0", className)}
    />
  );
}
