import { logo } from "@/lib/media";

/**
 * Responsive logo. The browser picks the smallest variant that covers the
 * rendered width at the device's pixel ratio (160/320/640 from the asset pipeline),
 * so the 52px header logo no longer downloads the 320px file.
 */
export default function Logo({
  width = 52,
  className,
  alt = "Kido Hoops Academy logo",
  lazy = false,
}: {
  width?: number;
  className?: string;
  alt?: string;
  lazy?: boolean;
}) {
  const srcset = (ext: string) => logo.widths.map((w) => `${logo.base}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/webp" srcSet={srcset("webp")} sizes={`${width}px`} />
      <img
        src={logo.png}
        srcSet={srcset("png")}
        sizes={`${width}px`}
        width={width}
        height={Math.round((width * logo.h) / logo.w)}
        alt={alt}
        className={className}
        loading={lazy ? "lazy" : undefined}
        decoding={lazy ? "async" : undefined}
      />
    </picture>
  );
}
