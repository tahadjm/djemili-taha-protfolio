import { motion, useReducedMotion } from "motion/react";
import { type ImgHTMLAttributes, type ReactNode } from "react";
import { MediaImage } from "./media-image";

type AvatarImageSize = "nav" | "sm" | "md" | "lg" | "mobileHero" | "hero";
type AvatarImageShape = "circle" | "rounded";
type AvatarImageFrame = "plain" | "accent";

type AvatarImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "className" | "onError" | "onLoad"
> & {
  src?: string;
  alt: string;
  size?: AvatarImageSize;
  shape?: AvatarImageShape;
  frame?: AvatarImageFrame;
  animated?: boolean;
  glow?: boolean;
  overlay?: ReactNode;
  wrapperClassName?: string;
  imageClassName?: string;
  fallbackLabel?: string;
  onLoad?: ImgHTMLAttributes<HTMLImageElement>["onLoad"];
  onError?: ImgHTMLAttributes<HTMLImageElement>["onError"];
};

function classes(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const sizeClasses: Record<AvatarImageSize, string> = {
  nav: "h-9 w-9",
  sm: "h-11 w-11",
  md: "h-14 w-14",
  lg: "h-20 w-20",
  mobileHero: "h-[4.5rem] w-[4.5rem] sm:h-20 sm:w-20",
  hero: "aspect-[4/5] w-[16rem] xl:w-[17.5rem]",
};

const shapeClasses: Record<AvatarImageShape, string> = {
  circle: "rounded-full",
  rounded: "rounded-[1.5rem]",
};

export function AvatarImage({
  src,
  alt,
  size = "md",
  shape = "circle",
  frame = "plain",
  animated = true,
  glow = false,
  overlay,
  wrapperClassName,
  imageClassName,
  fallbackLabel = "Profile image unavailable",
  loading = "lazy",
  decoding = "async",
  onLoad,
  onError,
  ...imageProps
}: AvatarImageProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const shapeClass = shapeClasses[shape];
  const accentFrame = frame === "accent";
  const shouldAnimate = accentFrame && animated && !reduceMotion;

  return (
    <div className={classes("relative isolate shrink-0", sizeClasses[size], wrapperClassName)}>
      {glow ? (
        <div
          aria-hidden="true"
          className={classes(
            "pointer-events-none absolute -inset-5 -z-20 opacity-70 blur-2xl",
            shapeClass,
            "bg-[radial-gradient(circle_at_25%_20%,rgba(255,228,74,0.16),transparent_48%),radial-gradient(circle_at_78%_78%,rgba(108,128,196,0.2),transparent_48%)]",
          )}
        />
      ) : null}

      {accentFrame ? (
        <>
          <div
            aria-hidden="true"
            className={classes(
              "pointer-events-none absolute -inset-[3px] -z-10 bg-white/[0.06]",
              shapeClass,
            )}
          />

          <motion.div
            aria-hidden="true"
            className={classes(
              "pointer-events-none absolute -inset-[2px] -z-10 opacity-90",
              shapeClass,
              "bg-[conic-gradient(from_20deg,rgba(255,228,74,0.95),rgba(255,255,255,0.28),rgba(108,128,196,0.8),rgba(255,255,255,0.15),rgba(255,228,74,0.95))]",
            )}
            animate={shouldAnimate ? { rotate: 360 } : undefined}
            transition={
              shouldAnimate
                ? {
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                  }
                : undefined
            }
            style={{ willChange: shouldAnimate ? "transform" : undefined }}
          />

          <div
            aria-hidden="true"
            className={classes(
              "pointer-events-none absolute -inset-px -z-10 shadow-[0_18px_55px_rgba(0,0,0,0.3)]",
              shapeClass,
            )}
          />
        </>
      ) : null}

      <div
        className={classes(
          "relative h-full w-full overflow-hidden bg-[#10182a]",
          shapeClass,
          accentFrame ? "ring-1 ring-inset ring-white/12" : "border border-white/15",
        )}
      >
        <MediaImage
          {...imageProps}
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          wrapperClassName="h-full w-full"
          imageClassName={classes("object-cover object-center", imageClassName)}
          loadingClassName="bg-white/[0.05]"
          fallbackClassName="bg-[#10182a] text-white/55"
          fallbackLabel={fallbackLabel}
          onLoad={onLoad}
          onError={onError}
        />

        <div
          aria-hidden="true"
          className={classes(
            "pointer-events-none absolute inset-0",
            shapeClass,
            "ring-1 ring-inset ring-white/[0.08]",
          )}
        />

        <div
          aria-hidden="true"
          className={classes(
            "pointer-events-none absolute inset-0",
            shapeClass,
            "bg-[linear-gradient(145deg,rgba(255,255,255,0.11),transparent_28%,transparent_72%,rgba(108,128,196,0.08))]",
          )}
        />

        {overlay ? <div className="pointer-events-none absolute inset-0">{overlay}</div> : null}
      </div>
    </div>
  );
}
