import type { ImgHTMLAttributes } from "react";

/** Project artwork. Every image in public/images has an 800px version named "<name>-800.webp". */
export function ProjectImage({
  src,
  ...props
}: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & { src: string }) {
  return (
    <img
      loading="lazy"
      width={1600}
      height={1100}
      {...props}
      srcSet={`${src.replace(/\.webp$/, "-800.webp")} 800w, ${src} 1600w`}
      src={src}
    />
  );
}
