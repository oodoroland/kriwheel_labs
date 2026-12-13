import Image from "next/image";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/cn";

const sizeClasses = {
  /** Inline with small text (chat bubbles in illustrations). */
  sm: "size-7 text-eyebrow",
  md: "size-12 text-small",
  lg: "size-14 text-body lg:size-16",
  xl: "size-16 text-body-lg lg:size-20",
} as const;

type AvatarProps = {
  /** Used for the initials fallback. */
  name: string;
  image?: ImageAsset;
  size?: keyof typeof sizeClasses;
  className?: string;
};

/** First letters of the first two words: "Mika R." → "MR". */
export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .map((word) => word.replace(/[^\p{L}]/gu, "").charAt(0))
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/**
 * Round portrait, or the person's initials when there is no photo.
 * Decorative: always render the person's name as text next to it.
 */
export function Avatar({ name, image, size = "md", className }: AvatarProps) {
  const classes = cn("shrink-0 rounded-full", sizeClasses[size], className);

  if (image) {
    return (
      <Image
        src={image.src}
        alt=""
        width={image.width}
        height={image.height}
        className={cn(classes, "object-cover")}
      />
    );
  }

  return (
    <span aria-hidden="true" className={cn(classes, "flex items-center justify-center bg-lavender font-semibold text-purple")}>
      {initialsOf(name)}
    </span>
  );
}
