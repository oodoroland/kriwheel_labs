import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const groups = [
  {
    name: "Brand",
    swatches: [
      { label: "midnight", className: "bg-midnight" },
      { label: "purple", className: "bg-purple" },
      { label: "royal", className: "bg-royal" },
      { label: "apricot", className: "bg-apricot" },
      { label: "peach", className: "bg-peach" },
      { label: "orchid", className: "bg-orchid" },
      { label: "oxblood", className: "bg-oxblood" },
    ],
  },
  {
    name: "Text & surfaces",
    swatches: [
      { label: "ink", className: "bg-ink" },
      { label: "ink-body", className: "bg-ink-body" },
      { label: "ink-muted", className: "bg-ink-muted" },
      { label: "lavender", className: "bg-lavender" },
      { label: "canvas", className: "bg-canvas" },
      { label: "surface", className: "bg-surface" },
      { label: "border", className: "bg-border" },
    ],
  },
  {
    name: "Status",
    swatches: [
      { label: "success", className: "bg-success" },
      { label: "error", className: "bg-error" },
      { label: "warning", className: "bg-warning" },
      { label: "info", className: "bg-info" },
    ],
  },
  {
    name: "Gradients",
    swatches: [
      { label: "gradient-plum", className: "bg-gradient-plum" },
      { label: "gradient-connected", className: "bg-gradient-connected" },
      { label: "gradient-warm", className: "bg-gradient-warm" },
    ],
  },
];

export function ColorSwatches() {
  return (
    <Section tone="surface">
      <Heading level={2}>Colour</Heading>
      <div className="mt-8 flex flex-col gap-10">
        {groups.map((group) => (
          <div key={group.name}>
            <Heading level={3} size="h4">
              {group.name}
            </Heading>
            <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
              {group.swatches.map((swatch) => (
                <li key={swatch.label}>
                  <div className={`h-20 rounded-card border border-border ${swatch.className}`} />
                  <Text size="small" tone="muted" className="mt-2 font-mono">
                    {swatch.label}
                  </Text>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
