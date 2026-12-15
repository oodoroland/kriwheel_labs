import { Check, Globe, Rocket, Smartphone, type LucideIcon } from "lucide-react";
import { AccentMarks, VisualBackdrop } from "./decor";

const platformIcons = { web: Globe, mobile: Smartphone } satisfies Record<string, LucideIcon>;

export type ReleaseVisualProps = {
  version: string;
  liveLabel: string;
  platforms: readonly { icon: keyof typeof platformIcons; label: string }[];
  status: string;
  changelogTitle: string;
  /** Newest first; "next" marks work in progress. */
  changelog: readonly { version: string; label: string; state: "next" | "released" }[];
};

/** Step 04: the release is live on every platform, and the next one is already under way. */
export function ReleaseVisual({ version, liveLabel, platforms, status, changelogTitle, changelog }: ReleaseVisualProps) {
  return (
    <div className="relative isolate flex w-full flex-col">
      <VisualBackdrop className="-inset-x-5 -top-4 bottom-10 rotate-2" />
      <AccentMarks className="-top-9 -right-2 sm:-right-6" />

      <div className="w-4/5 rounded-card border border-border bg-surface p-4 shadow-floating">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-oxblood text-white">
            <Rocket className="size-4" strokeWidth={2} />
          </span>
          <span className="font-display text-body-lg font-bold text-ink">{version}</span>
          <span className="ml-auto rounded-full bg-success/15 px-2.5 py-0.5 text-eyebrow font-semibold tracking-normal text-success">
            {liveLabel}
          </span>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {platforms.map((platform) => {
            const Icon = platformIcons[platform.icon];
            return (
              <li
                key={platform.label}
                className="flex items-center gap-1.5 rounded-full bg-lavender px-2.5 py-1 text-eyebrow font-normal tracking-normal text-ink"
              >
                <Icon aria-hidden="true" className="size-3.5 text-purple" strokeWidth={2} />
                {platform.label}
              </li>
            );
          })}
        </ul>
        <p className="mt-3 flex items-center gap-2 border-t border-border pt-3 pb-4 text-eyebrow font-normal tracking-normal text-ink-body">
          <span aria-hidden="true" className="size-2 rounded-full bg-success" />
          {status}
        </p>
      </div>

      <div className="relative z-10 -mt-6 ml-auto w-3/5 -rotate-2 rounded-card border border-border bg-surface p-3 shadow-floating">
        <p className="text-eyebrow text-ink-muted">{changelogTitle}</p>
        <ul className="mt-2 flex flex-col gap-2">
          {changelog.map((entry) => (
            <li key={entry.version} className="flex items-center gap-2 text-eyebrow font-normal tracking-normal text-ink">
              {entry.state === "released" ? (
                <Check aria-hidden="true" className="size-3.5 shrink-0 text-success" strokeWidth={3} />
              ) : (
                <span aria-hidden="true" className="size-3.5 shrink-0 rounded-full border-2 border-apricot" />
              )}
              <span className="font-semibold">{entry.version}</span>
              <span className="text-ink-body">{entry.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
