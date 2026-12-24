import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A laptop drawn in CSS. Children fill its 16:10 screen, and it scales with its own width. */
export function Laptop({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("laptop", className)}>
      <div className="laptop-lid">
        <div className="laptop-screen">{children}</div>
      </div>
      <div className="laptop-base" />
    </div>
  );
}

/** A phone drawn in CSS around a portrait screenshot. */
export function Phone({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn("phone", className)}>
      <img src={src} alt={alt} width={600} height={1298} loading="lazy" className="phone-screen" />
    </div>
  );
}
