import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { CountUp } from "@/components/ui/count-up";

export function MediaShowcase() {
  return (
    <Section tone="soft">
      <Heading level={2} size="h3">
        BrowserFrame, DemoVideo and CountUp
      </Heading>
      <Text className="mt-2 max-w-reading">
        BrowserFrame wraps screenshots or a DemoVideo (plays only on screen, pause button, no autoplay
        under reduced motion). CountUp counts once on entering view.
      </Text>
      <div className="mt-6 grid items-center gap-8 md:grid-cols-2">
        <BrowserFrame address="example.com">
          <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-purple to-midnight text-small text-white/80">
            16:10 media area
          </div>
        </BrowserFrame>
        <p className="text-display font-bold text-midnight tabular-nums">
          +<CountUp value={42} />%
        </p>
      </div>
    </Section>
  );
}
