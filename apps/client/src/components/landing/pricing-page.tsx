import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { ClosingCta } from "./closing-cta";
import { AUTHOR_URL, REPO_URL } from "./content";
import { MarketingShell, PageHeader } from "./marketing-shell";
import { CornerMarks, FrameSection, SectionHeader } from "./primitives";
import { btnPrimary, eyebrow, focusRing } from "./styles";

const PLAN_FEATURES = [
  "Canvases and nodes, without limits during the beta",
  "A model per node: GPT-5, GPT-4o, Llama 3.3 70B, GPT-OSS 120B and more",
  "Context chains between nodes",
  "Canvases saved to your account",
  "Your own OpenAI or Groq key, encrypted at rest",
];

const inlineLink = cn(
  "text-neutral-200 underline decoration-[#4a4a4a] underline-offset-[3px] transition-colors hover:text-white",
  focusRing
);

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "What does it cost to use?",
    a: "Only what your model provider charges for the tokens you use, billed by them to your key. Inferno adds no markup.",
  },
  {
    q: "Will I be charged later?",
    a: "Not automatically. When paid plans launch, you’ll be offered the option to upgrade. You won’t be charged without saying yes.",
  },
  {
    q: "Which models can I use?",
    a: "OpenAI (GPT-5, GPT-4o) and Groq (Llama 3.3 70B, Llama 3.1 8B, GPT-OSS 120B, Compound and more). More providers are on the way.",
  },
  {
    q: "What happens to my data?",
    a: "Your canvases are stored in our database and tied to your account, so your work is there across sessions. We don’t sell your data, and you stay in control of your content.",
  },
  {
    q: "Is it stable enough for work?",
    a: "The canvas and chat are stable. It’s still an early release, so you may hit occasional visual or performance issues with very large node structures.",
  },
  {
    q: "How do I give feedback?",
    a: (
      <>
        Open an issue on{" "}
        <a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer" className={inlineLink}>
          GitHub
        </a>
        , or reach out to Amar through{" "}
        <a href={AUTHOR_URL} target="_blank" rel="noreferrer" className={inlineLink}>
          amarmelo.com
        </a>
        .
      </>
    ),
  },
];

export function PricingPage() {
  const { data: session } = useSession();
  const signedIn = Boolean(session?.user);

  return (
    <MarketingShell>
      <PageHeader
        label="Pricing"
        title="Free during the public beta"
        lede="Inferno is in active testing, so it’s free while we polish the canvas. You only pay your model provider for what you use, through your own key."
      />

      <FrameSection aria-labelledby="plan-title" className="px-6 py-[120px]">
        <div className="mx-auto grid max-w-[1000px] items-start gap-12 md:grid-cols-[minmax(0,440px)_minmax(0,1fr)]">
          <article className="relative border border-[#2a2a2a] bg-inf-panel p-8">
            <CornerMarks />
            <div className="flex items-center justify-between gap-4">
              <h2 id="plan-title" className="text-base font-normal text-white">
                Public beta
              </h2>
              <span className="inline-flex h-6 items-center gap-2 rounded-[3px] border border-inf-line-2 px-2 font-geist-mono text-[10.5px] text-inf-fg-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-inf-accent" />
                Limited time
              </span>
            </div>
            <p className="mt-6 flex items-baseline gap-1.5">
              <span className="text-[56px] font-normal leading-none tracking-[-0.03em] text-white">$0</span>
              <span className="text-sm text-inf-fg-3">/ month</span>
            </p>
            <p className="mt-3 text-[13px] leading-normal text-inf-fg-2">
              You pay OpenAI or Groq directly for what you use. Inferno adds no markup.
            </p>

            <ul className="mt-7 flex flex-col gap-3 border-t border-inf-line pt-7">
              {PLAN_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-[13px] leading-[1.5] text-neutral-300">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-inf-line-3">
                    <Check aria-hidden="true" className="size-2.5 text-neutral-200" strokeWidth={3} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            {signedIn ? (
              <Link to="/chat" className={cn(btnPrimary(), "mt-8 w-full")}>
                Open your canvas
              </Link>
            ) : (
              <Link to="/signup" className={cn(btnPrimary(), "mt-8 w-full")}>
                Get started
              </Link>
            )}
            <p className="mt-3 text-center font-geist-mono text-[11px] text-inf-fg-3">No credit card required</p>
          </article>

          <aside className="flex flex-col gap-3 md:pt-8">
            <span className={eyebrow}>Why it’s free</span>
            <p className="text-[15px] leading-[1.65] text-inf-fg-2">
              We’re stress-testing the node architecture and learning from how people use the canvas. Paid tiers for
              power users and teams will come later, and early supporters will get special benefits.
            </p>
          </aside>
        </div>
      </FrameSection>

      <FrameSection aria-labelledby="faq-title" className="flex flex-col items-center px-6 py-[120px]">
        <SectionHeader
          id="faq-title"
          label="Questions"
          title="Common questions"
          lede="If yours isn’t here, open an issue on GitHub."
        />
        <div className="mt-14 grid w-full max-w-[1000px] grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-x-16 gap-y-10">
          {FAQS.map((item) => (
            <article key={item.q}>
              <h3 className="text-[15px] font-normal text-white">{item.q}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-inf-fg-3">{item.a}</p>
            </article>
          ))}
        </div>
      </FrameSection>

      <ClosingCta />
    </MarketingShell>
  );
}
