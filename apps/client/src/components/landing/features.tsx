import type { ReactNode } from "react";
import { GitMerge, Layers, Lock, Move, KeyRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { FEATURE_MODELS, SAMPLE_KEYS } from "./content";
import { FeatureTag, FrameSection, SectionHeader } from "./primitives";

/* Zoomed-out canvas illustration, in % of the art area so it scales with the card */
const MINI_NODES = [
  { id: "a", left: 5, top: 40, selected: false },
  { id: "b", left: 23, top: 18, selected: false },
  { id: "c", left: 23, top: 62, selected: false },
  { id: "d", left: 41, top: 8, selected: false },
  { id: "e", left: 41, top: 40, selected: true },
  { id: "f", left: 59, top: 22, selected: false },
  { id: "g", left: 59, top: 58, selected: false },
  { id: "h", left: 77, top: 38, selected: false },
];

/* Edges touching the selected node carry its context, so they use the accent */
const MINI_EDGES = [
  { d: "M18 47.5 C 20.5 47.5, 20.5 25.5, 23 25.5", context: false },
  { d: "M18 47.5 C 20.5 47.5, 20.5 69.5, 23 69.5", context: false },
  { d: "M36 25.5 C 38.5 25.5, 38.5 15.5, 41 15.5", context: false },
  { d: "M36 25.5 C 38.5 25.5, 38.5 47.5, 41 47.5", context: true },
  { d: "M36 69.5 C 38.5 69.5, 38.5 47.5, 41 47.5", context: true },
  { d: "M54 47.5 C 56.5 47.5, 56.5 29.5, 59 29.5", context: true },
  { d: "M54 47.5 C 56.5 47.5, 56.5 65.5, 59 65.5", context: true },
  { d: "M72 29.5 C 74.5 29.5, 74.5 45.5, 77 45.5", context: false },
  { d: "M72 65.5 C 74.5 65.5, 74.5 45.5, 77 45.5", context: false },
];

const smallDots =
  "bg-inf-panel-2 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1.4px)] [background-size:9px_9px]";

export function Features() {
  return (
    <FrameSection id="product" aria-labelledby="product-title" className="flex flex-col items-center px-6 py-[120px]">
      <SectionHeader
        id="product-title"
        label="02 / The canvas"
        title="Every idea gets its own node"
        lede="Built for developers and researchers who need more than a linear chat."
      />

      <div className="mt-14 flex w-full max-w-[1112px] flex-col gap-6">
        <CanvasCard />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
          <FeatureCard
            icon={<GitMerge className="size-3.5" strokeWidth={1.5} />}
            tag="Context chain"
            title="Context flows downstream"
            body="Connect two nodes and the second one reads the first conversation. Branch, then merge, without pasting anything."
          >
            <ContextChainArt />
          </FeatureCard>
          <FeatureCard
            icon={<Layers className="size-3.5" strokeWidth={1.5} />}
            tag="Multi-model"
            title="Pick a model per node"
            body="Run GPT-5 in one node and Llama 3.3 70B in the next, on the same canvas, then compare them side by side."
          >
            <ModelsArt />
          </FeatureCard>
          <FeatureCard
            id="byo-keys"
            icon={<KeyRound className="size-3.5" strokeWidth={1.5} />}
            tag="BYO keys"
            title="Your keys, your bill"
            body="Add your OpenAI or Groq key once. It’s encrypted at rest, and you pay the provider directly with no markup."
          >
            <KeysArt />
          </FeatureCard>
        </div>
      </div>
    </FrameSection>
  );
}

function CanvasCard() {
  return (
    <article className="flex flex-wrap bg-inf-panel">
      <div className="flex max-w-full flex-[1_1_340px] flex-col justify-between gap-10 p-7">
        <div className="flex flex-col">
          <FeatureTag icon={<Move className="size-3.5" strokeWidth={1.5} />}>Infinite canvas</FeatureTag>
          <h3 className="mt-4 max-w-[280px] text-xl font-normal leading-[1.3] tracking-[-0.01em] text-white">
            Lay out a problem the way you’d sketch it
          </h3>
        </div>
        <p className="max-w-[320px] text-[13px] leading-normal text-inf-fg-3">
          Drag, drop and connect chat nodes on an infinite plane. Zoom out to see the whole argument, zoom in to keep
          working.
        </p>
      </div>

      <div
        aria-hidden="true"
        className="relative min-h-[440px] min-w-0 flex-[999_1_560px] overflow-hidden bg-inf-panel-2 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1.3px)] [background-size:16px_16px]"
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
          {MINI_EDGES.map((edge) => (
            <path
              key={edge.d}
              d={edge.d}
              stroke={edge.context ? "var(--color-inf-accent)" : "#4a4a4a"}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        {MINI_NODES.map((node) => (
          <div
            key={node.id}
            className={cn(
              "absolute flex h-[15%] w-[13%] flex-col gap-1.5 rounded border bg-[#262626] p-2",
              node.selected ? "border-white/[0.34] shadow-[0_0_0_3px_rgba(255,255,255,0.06)]" : "border-inf-line-3"
            )}
            style={{ left: `${node.left}%`, top: `${node.top}%` }}
          >
            <div className="h-1 w-[55%] rounded-sm bg-[#6a6a6a]" />
            <div className="h-[3px] w-[90%] rounded-sm bg-[#3e3e3e]" />
            <div className="h-[3px] w-[72%] rounded-sm bg-[#3e3e3e]" />
          </div>
        ))}

        <div className="absolute bottom-4 left-4 flex h-[26px] items-center rounded-[3px] border border-[#333] bg-[#161616] font-geist-mono text-[11px] text-inf-fg-2">
          <span className="px-[9px]">−</span>
          <span className="border-x border-[#333] px-1.5 leading-6 text-neutral-300">38%</span>
          <span className="px-[9px]">+</span>
        </div>
        <div className="absolute bottom-4 right-4 h-[76px] w-[120px] rounded-[3px] border border-[#333] bg-inf-raised">
          <div className="absolute left-[18px] top-3.5 h-[46px] w-[76px] rounded-sm border border-[#4a4a4a]" />
          <div className="absolute left-[26px] top-[30px] h-2 w-2.5 bg-[#4a4a4a]" />
          <div className="absolute left-[46px] top-[22px] h-2 w-2.5 bg-[#d4d4d4]" />
          <div className="absolute left-[66px] top-9 h-2 w-2.5 bg-[#4a4a4a]" />
        </div>
      </div>
    </article>
  );
}

function FeatureCard({
  id,
  icon,
  tag,
  title,
  body,
  children,
}: {
  id?: string;
  icon: ReactNode;
  tag: string;
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <article id={id} className="flex scroll-mt-6 flex-col bg-inf-panel p-6">
      <FeatureTag icon={icon}>{tag}</FeatureTag>
      <h3 className="mt-4 text-base font-normal leading-[1.3] text-white">{title}</h3>
      <p className="mt-2 text-[13px] leading-normal text-inf-fg-3">{body}</p>
      <div aria-hidden="true" className="relative mt-6 h-60 border border-inf-line-2">
        {children}
      </div>
    </article>
  );
}

function ContextChainArt() {
  return (
    <div className={cn("flex h-full flex-col items-center p-5", smallDots)}>
      <div className="flex h-16 w-[72%] flex-col gap-2 rounded border border-inf-line-3 bg-[#242424] p-2.5">
        <span className="font-geist-mono text-[10px] leading-[14px] text-neutral-300">Root · GPT-5</span>
        <div className="h-1 w-[90%] rounded-sm bg-[#4a4a4a]" />
        <div className="h-1 w-[60%] rounded-sm bg-[#4a4a4a]" />
      </div>
      <div className="relative h-10 w-px bg-inf-accent">
        <span className="absolute -bottom-[3px] left-1/2 -ml-1 size-[7px] rounded-full bg-inf-accent" />
      </div>
      <div className="flex h-[84px] w-[72%] flex-col gap-2 rounded border border-inf-line-3 bg-[#242424] p-2.5">
        <span className="font-geist-mono text-[10px] leading-[14px] text-neutral-300">Branch · Llama 3.3 70B</span>
        <span className="inline-flex h-5 items-center self-start rounded-[3px] border border-inf-accent/40 bg-inf-accent/[0.12] px-1.5 font-geist-mono text-[9.5px] text-[#89b6f1]">
          ↳ reads Root · 6 msgs
        </span>
        <div className="h-1 w-[70%] rounded-sm bg-[#4a4a4a]" />
      </div>
    </div>
  );
}

function ModelsArt() {
  return (
    <div className={cn("h-full p-[18px]", smallDots)}>
      <div className="flex h-full flex-col items-center justify-center gap-3 border border-dashed border-[#4a4a4a] px-3.5">
        {FEATURE_MODELS.map((model) => (
          <div
            key={model.name}
            className="relative flex h-8 w-full max-w-[260px] items-center gap-2.5 bg-[#2a2a2a] px-2.5 font-geist-mono text-[11.5px] text-neutral-200"
          >
            <span className="absolute -left-0.5 -top-0.5 size-[5px] border-l border-t border-[#bdbdbd]" />
            <span className="absolute -right-0.5 -top-0.5 size-[5px] border-r border-t border-[#bdbdbd]" />
            <span className="absolute -bottom-0.5 -left-0.5 size-[5px] border-b border-l border-[#bdbdbd]" />
            <span className="absolute -bottom-0.5 -right-0.5 size-[5px] border-b border-r border-[#bdbdbd]" />
            <span className="size-[5px] bg-inf-fg-3" />
            {model.name}
            <span className="ml-auto text-[10px] text-inf-fg-3">{model.provider}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function KeysArt() {
  return (
    <div className="relative h-full overflow-hidden bg-inf-panel-2 p-[18px]">
      <img
        src="/landing/key-texture.png"
        alt=""
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 size-full object-cover opacity-[0.18]"
      />
      <div className="relative flex h-full flex-col justify-center gap-4 border border-dashed border-[#4a4a4a] px-[18px]">
        {SAMPLE_KEYS.map((key) => (
          <div key={key.name} className="flex flex-col gap-1.5">
            <span className="font-geist-mono text-[10px] leading-[14px] text-inf-fg-2">{key.name}</span>
            <div className="flex h-[34px] items-center justify-between gap-2 rounded-[3px] border border-[#333] bg-inf-raised pl-2.5 pr-1.5 font-geist-mono text-[11.5px] text-neutral-300">
              <span className="min-w-0 truncate whitespace-nowrap">{key.masked}</span>
              <span className="inline-flex h-5 shrink-0 items-center gap-[5px] rounded-[3px] border border-[#333] px-1.5 text-[9.5px] text-inf-fg-2">
                <Lock className="size-[9px]" strokeWidth={2.5} />
                encrypted
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
