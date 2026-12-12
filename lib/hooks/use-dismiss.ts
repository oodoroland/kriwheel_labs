"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";

export type DismissReason = "escape" | "outside";

/**
 * Calls onDismiss when the user presses Escape or clicks outside `ref`
 * while `active` is true. Use for dropdowns, popovers and filters.
 */
export function useDismiss(
  ref: RefObject<HTMLElement | null>,
  active: boolean,
  onDismiss: (reason: DismissReason) => void,
) {
  const dismiss = useEffectEvent(onDismiss);

  useEffect(() => {
    if (!active) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss("escape");
    }
    function handlePointerDown(event: PointerEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) dismiss("outside");
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [ref, active]);
}
