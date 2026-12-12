import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type ContainerWidth = "page" | "reading";

const widthClasses: Record<ContainerWidth, string> = {
  page: "max-w-page",
  reading: "max-w-reading",
};

type ContainerProps = ComponentProps<"div"> & { width?: ContainerWidth };

/**
 * Centres content with the responsive page gutter (spec §4: 20 / 32 / 64px).
 * box-content: the max width applies to the content, excluding the gutter.
 */
export function Container({ width = "page", className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto box-content px-5 md:px-8 lg:px-16", widthClasses[width], className)}
      {...props}
    />
  );
}
