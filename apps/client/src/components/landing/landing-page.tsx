import { ClosingCta } from "./closing-cta";
import { Features } from "./features";
import { Hero } from "./hero";
import { MarketingShell } from "./marketing-shell";
import { ModelStrip } from "./model-strip";
import { Problem } from "./problem";

export function LandingPage() {
  return (
    <MarketingShell>
      <Hero />
      <ModelStrip />
      <Problem />
      <Features />
      <ClosingCta />
    </MarketingShell>
  );
}
