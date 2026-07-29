import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

type MaxWidthWrapperProps<T extends ElementType = "div"> = {
  as?: T;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

export function MaxWidthWrapper<T extends ElementType = "div">({
  as,
  className,
  ...props
}: MaxWidthWrapperProps<T>) {
  const Component = (as ?? "div") as ElementType;

  return (
    <Component
      className={cn("mx-auto w-full max-w-[1400px] px-6 sm:px-10", className)}
      {...props}
    />
  );
}
