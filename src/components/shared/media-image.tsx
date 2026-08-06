import { ImageIcon } from "lucide-react";
import { type ImgHTMLAttributes, type ReactNode, useEffect, useRef, useState } from "react";

type MediaImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "className" | "onError" | "onLoad"
> & {
  wrapperClassName?: string;
  imageClassName?: string;
  loadingClassName?: string;
  fallbackClassName?: string;
  fallbackLabel?: string;
  fallback?: ReactNode;
  loadingFallback?: ReactNode;
  onLoad?: ImgHTMLAttributes<HTMLImageElement>["onLoad"];
  onError?: ImgHTMLAttributes<HTMLImageElement>["onError"];
};

type ImageState = "loading" | "loaded" | "error";

function classes(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function MediaImage({
  src,
  alt = "",
  wrapperClassName,
  imageClassName,
  loadingClassName,
  fallbackClassName,
  fallbackLabel = "Image unavailable",
  fallback,
  loadingFallback,
  onLoad,
  onError,
  ...imageProps
}: MediaImageProps) {
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [state, setState] = useState<ImageState>(src ? "loading" : "error");

  useEffect(() => {
    if (!src) {
      setState("error");
      return;
    }

    setState("loading");

    const image = imageRef.current;

    if (image?.complete) {
      setState(image.naturalWidth > 0 ? "loaded" : "error");
    }
  }, [src]);

  return (
    <div
      className={classes("relative overflow-hidden", wrapperClassName)}
      aria-busy={state === "loading"}
    >
      {src && state !== "error" ? (
        <img
          {...imageProps}
          ref={imageRef}
          src={src}
          alt={alt}
          className={classes(
            "block h-full w-full transition-opacity duration-300",
            state === "loaded" ? "opacity-100" : "opacity-0",
            imageClassName,
          )}
          onLoad={(event) => {
            setState("loaded");
            onLoad?.(event);
          }}
          onError={(event) => {
            setState("error");
            onError?.(event);
          }}
        />
      ) : null}

      {state === "loading" ? (
        <div className="absolute inset-0" aria-hidden="true">
          {loadingFallback ?? (
            <div
              className={classes("h-full w-full animate-pulse bg-white/[0.06]", loadingClassName)}
            />
          )}
        </div>
      ) : null}

      {state === "error" ? (
        <div
          role="img"
          aria-label={fallbackLabel}
          className={classes(
            "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/[0.04] px-4 text-center text-white/55",
            fallbackClassName,
          )}
        >
          {fallback ?? (
            <>
              <ImageIcon aria-hidden="true" size={24} strokeWidth={1.5} />
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em]">
                {fallbackLabel}
              </span>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
