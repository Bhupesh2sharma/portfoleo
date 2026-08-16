import Image from "next/image";

type ImageFrameProps = {
  /** Path to a real photo, e.g. "/photos/portrait.jpg". Leave empty to show the placeholder. */
  src?: string;
  alt: string;
  /** Short label shown on the empty placeholder. */
  label?: string;
  /** Where to drop the file, shown as a hint on the empty placeholder. */
  hint?: string;
  /** Aspect ratio + sizing utilities, e.g. "aspect-[4/5] w-full". */
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function ImageFrame({
  src,
  alt,
  label = "Photo",
  hint,
  className = "",
  sizes = "100vw",
  priority = false,
}: ImageFrameProps) {
  return (
    <div
      className={`relative overflow-hidden border border-rule bg-placeholder ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover grayscale transition duration-500 hover:grayscale-0"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-full border border-rule-strong/25 font-serif text-lg italic text-muted"
          >
            +
          </span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
            {label.toUpperCase()}
          </span>
          {hint ? (
            <span className="max-w-[16rem] break-all font-mono text-[10px] leading-4 text-muted/70">
              {hint}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}
