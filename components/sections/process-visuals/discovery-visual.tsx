import { ClipboardList, SquareCheck } from "lucide-react";
import type { ImageAsset } from "@/content/types";
import { Avatar } from "@/components/ui/avatar";
import { VisualBackdrop } from "./decor";

export type DiscoveryVisualProps = {
  clientAvatar: ImageAsset;
  clientMessage: string;
  reply: string;
  checklistTitle: string;
  checklist: readonly string[];
};

/**
 * Step 01: a first conversation in front of the discovery checklist it fills in.
 * In flow (not absolute) so the chat can never grow over the checklist: it only
 * tucks under the checklist's bottom padding.
 */
export function DiscoveryVisual({ clientAvatar, clientMessage, reply, checklistTitle, checklist }: DiscoveryVisualProps) {
  return (
    <div className="relative isolate flex w-full flex-col">
      <VisualBackdrop className="-inset-x-4 top-1/3 -bottom-6 rotate-3" />

      <div className="ml-auto w-11/20 rotate-3 rounded-card border border-border bg-surface p-3 shadow-floating">
        <p className="flex items-center gap-2 text-eyebrow font-semibold tracking-normal text-ink">
          <ClipboardList aria-hidden="true" className="size-4 shrink-0 text-oxblood" strokeWidth={1.75} />
          {checklistTitle}
        </p>
        <ul className="mt-2.5 flex flex-col gap-2 pr-1 whitespace-nowrap">
          {checklist.map((item) => (
            <li key={item} className="flex items-center gap-2 text-eyebrow font-normal tracking-normal text-ink-body">
              <SquareCheck aria-hidden="true" className="size-3.5 shrink-0 text-oxblood" strokeWidth={2} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 -mt-4 flex w-3/5 flex-col gap-2.5 rounded-card border border-border bg-surface p-3 shadow-floating">
        <div className="flex items-center gap-2">
          <Avatar name="Client" image={clientAvatar} size="sm" />
          <p className="rounded-card bg-lavender px-2.5 py-1.5 text-eyebrow font-normal tracking-normal text-ink">
            {clientMessage}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <p className="rounded-card bg-peach/50 px-2.5 py-1.5 text-eyebrow font-normal tracking-normal text-ink">{reply}</p>
          <Avatar name="Kriwheel Labs" size="sm" />
        </div>
      </div>
    </div>
  );
}
