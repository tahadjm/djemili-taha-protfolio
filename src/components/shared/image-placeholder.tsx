import { cn } from "@/lib/utils";

export function ImagePlaceholder({
  label,
  index = 1,
  className,
  tone = "light",
}: {
  label: string;
  index?: number;
  className?: string;
  tone?: "light" | "dark" | "brand";
}) {
  const toneClasses =
    tone === "brand"
      ? "bg-brand text-brand-foreground"
      : tone === "dark"
        ? "bg-ink text-foreground"
        : "bg-secondary text-foreground";
  return (
    <div className={cn("relative overflow-hidden isolate", toneClasses, className)}>
      <div className="absolute inset-0 grid-bg-dark opacity-40" />
      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] opacity-70">
          <span>Image / {String(index).padStart(2, "0")}</span>
          <span>Placeholder</span>
        </div>
        <div className="font-display text-3xl sm:text-5xl leading-[0.95]">{label}</div>
      </div>
    </div>
  );
}
