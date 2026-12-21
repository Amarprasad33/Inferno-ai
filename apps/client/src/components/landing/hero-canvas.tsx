import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUp, Plus, RotateCcw } from "lucide-react";
import { InfernoLogoSmall } from "@/icons";
import { cn } from "@/lib/utils";
import { drawStyle, reveal, useStoryboard } from "./motion";
import { CornerMarks } from "./primitives";
import { dotGrid, focusRing, pressable } from "./styles";

/* ─────────────────────────────────────────────────────────
 * HERO STORYBOARD
 *
 * Read top-to-bottom. Each `at` value is ms after the page mounts.
 *
 *    0ms   page mounts (the hero is above the fold)
 *  100ms   window fades up, y 16 → 0
 *  350ms   Root node appears, scale 0.97 → 1.0
 *  800ms   edges Root → branches draw (dashoffset 1 → 0)
 * 1150ms   branch nodes appear (staggered 90ms)
 * 1650ms   edges branches → Decision draw
 * 2000ms   Decision node appears, selected (soft white outline)
 *
 * Replay resets instantly, then plays again.
 * Reduced motion: renders the final frame with no movement.
 *
 * Driven by CSS transitions, not a JS animation loop: this plays while the
 * page is still loading, when the main thread is busiest. Transitions on
 * transform/opacity run on the compositor and keep their frames.
 * ───────────────────────────────────────────────────────── */

const TIMING = {
  windowIn:    100,  // product window fades up
  rootIn:      350,  // Root node appears
  branchEdges: 800,  // Root → branch edges draw
  branchesIn:  1150, // branch nodes appear (staggered)
  mergeEdges:  1650, // branch → Decision edges draw
  decisionIn:  2000, // Decision node appears, selected
};

const STEPS = [
  TIMING.windowIn,
  TIMING.rootIn,
  TIMING.branchEdges,
  TIMING.branchesIn,
  TIMING.mergeEdges,
  TIMING.decisionIn,
];

/* Product window */
const WINDOW = {
  offsetY: 16, // px it rises from
  scale:   1,  // the window doesn't scale
};

/* Chat nodes */
const NODE = {
  offsetY: 10,   // px each node rises from
  scale:   0.97, // scale before appearing (never from 0)
  stagger: 90,   // ms between the two branch nodes
};

/* The shot is drawn at this size and scaled down to fit narrower screens */
const STAGE = { width: 1100, height: 580 };

/* Edges in canvas coordinates (canvas = stage minus 220px sidebar and 40px top bar) */
const EDGES = [
  { id: "root-token",       d: "M268 275 C 293 275, 293 150, 318 150", stage: 3 },
  { id: "root-sliding",     d: "M268 275 C 293 275, 293 400, 318 400", stage: 3 },
  { id: "token-decision",   d: "M558 150 C 583 150, 583 278, 608 278", stage: 5 },
  { id: "sliding-decision", d: "M558 400 C 583 400, 583 278, 608 278", stage: 5 },
];

/* Connection points; linked ones carry context and use the accent */
const HANDLES = [
  { id: "root-in",       left: 24,  top: 271, stage: 2, linked: false, delay: 0 },
  { id: "root-out",      left: 264, top: 271, stage: 2, linked: true,  delay: 0 },
  { id: "token-in",      left: 314, top: 146, stage: 4, linked: true,  delay: 0 },
  { id: "token-out",     left: 554, top: 146, stage: 4, linked: true,  delay: 0 },
  { id: "sliding-in",    left: 314, top: 396, stage: 4, linked: true,  delay: NODE.stagger },
  { id: "sliding-out",   left: 554, top: 396, stage: 4, linked: true,  delay: NODE.stagger },
  { id: "decision-in",   left: 604, top: 274, stage: 6, linked: true,  delay: 0 },
  { id: "decision-out",  left: 844, top: 274, stage: 6, linked: false, delay: 0 },
];

const SIDEBAR_CANVASES = ["Rate limiter design", "Launch copy v2", "GPT-5 vs Llama 70B", "Onboarding emails", "Untitled"];

const TOKEN_SCRIPT = `local n = redis.call('DECR', k)
if n < 0 then return 0 end
return 1`;

function useStageScale() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / STAGE.width));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, scale };
}

export function HeroCanvas() {
  const { ref, scale } = useStageScale();
  const { stage, instant, replay } = useStoryboard(STEPS);

  const nodeStyle = (visibleAt: number, delay = 0) => reveal(stage >= visibleAt, NODE, { delay, instant });
  const edgeStyle = (visibleAt: number) => drawStyle(stage >= visibleAt, instant);

  return (
    <div className="relative mt-16 flex w-full max-w-[1100px] flex-col items-end">
      <figure
        ref={ref}
        aria-label="An Inferno canvas: a Root chat branches into two models, and both branches feed a Decision node"
        className="relative m-0 w-full text-left"
        style={{ height: STAGE.height * scale }}
      >
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: STAGE.width, height: STAGE.height, transform: `scale(${scale})` }}
        >
          <div
            className="absolute inset-0 flex flex-col border border-[#2a2a2a] bg-[#111]"
            style={reveal(stage >= 1, WINDOW, { instant })}
          >
            <CornerMarks />
            <WindowBar />

            <div className="flex min-h-0 flex-1">
              <Sidebar />

              <div className={cn("relative flex-1 overflow-hidden bg-[#0e0e0e]", dotGrid)}>
                <CanvasToolbar />

                <svg width="880" height="540" viewBox="0 0 880 540" fill="none" className="absolute left-0 top-0">
                  {EDGES.map((edge) => (
                    <path
                      key={edge.id}
                      d={edge.d}
                      stroke="#297be6"
                      strokeOpacity={0.8}
                      strokeWidth={1.25}
                      pathLength={1}
                      strokeDasharray="1"
                      style={edgeStyle(edge.stage)}
                    />
                  ))}
                </svg>

                <MiniNode title="Root" model="GPT-5" left={28} top={170} height={210} style={nodeStyle(2)}>
                  <UserBubble>Design a rate limiter for our API gateway. 10k req/s across 3 regions.</UserBubble>
                  <Reply>Token bucket per API key in Redis, refilled every 100 ms. Sync regions async and accept a small overshoot.</Reply>
                </MiniNode>

                <MiniNode
                  title="Token bucket"
                  model="Llama 3.3 70B"
                  context="Root"
                  left={318}
                  top={40}
                  height={220}
                  style={nodeStyle(4)}
                >
                  <UserBubble>Show me the Redis Lua script.</UserBubble>
                  <pre className="m-0 overflow-hidden whitespace-pre rounded border border-[#232323] bg-[#0f0f0f] px-2.5 py-2 font-geist-mono text-[10.5px] leading-4 text-[#cfcfcf]">
                    {TOKEN_SCRIPT}
                  </pre>
                </MiniNode>

                <MiniNode
                  title="Sliding window"
                  model="GPT-OSS 120B"
                  context="Root"
                  left={318}
                  top={290}
                  height={220}
                  style={nodeStyle(4, NODE.stagger)}
                >
                  <UserBubble>What does sliding window cost at this scale?</UserBubble>
                  <Reply>One entry per request, so memory grows with traffic. Keep it for login and payments.</Reply>
                </MiniNode>

                <MiniNode
                  title="Decision"
                  model="GPT-5"
                  context="2 nodes"
                  left={608}
                  top={158}
                  height={240}
                  selected
                  style={nodeStyle(6)}
                  footer={<Composer />}
                >
                  <UserBubble>Which one ships first?</UserBubble>
                  <Reply>Token bucket on the gateway now. Add sliding window to login and payments next.</Reply>
                </MiniNode>

                {HANDLES.map((h) => (
                  <span
                    key={h.id}
                    className="absolute size-2 rounded-full border bg-[#0e0e0e]"
                    style={{
                      left: h.left,
                      top: h.top,
                      borderColor: h.linked ? "#297be6" : "#3a3a3a",
                      ...nodeStyle(h.stage, h.delay),
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </figure>

      <button
        type="button"
        onClick={replay}
        className={cn(
          "mt-3 inline-flex h-6 items-center gap-1.5 rounded-[3px] px-2 font-geist-mono text-[11px] text-inf-fg-3 hover:text-inf-fg",
          pressable,
          focusRing
        )}
      >
        <RotateCcw aria-hidden="true" className="size-3" />
        Replay
      </button>
    </div>
  );
}

/* ── Pieces of the product shot ─────────────────────────── */

function WindowBar() {
  return (
    <div className="flex h-10 shrink-0 items-center justify-between border-b border-[#232323] px-3.5 font-geist-mono text-[11px] text-inf-fg-3">
      <span>
        inferno / <span className="text-neutral-300">rate-limiter-design</span>
      </span>
      <span className="flex items-center gap-3">
        4 nodes · 4 links
        <span className="flex size-5 items-center justify-center rounded-full bg-[#2a2a2a] font-geist text-[10px] text-neutral-300">
          A
        </span>
      </span>
    </div>
  );
}

function Sidebar() {
  return (
    <div className="flex w-[220px] shrink-0 flex-col gap-3 border-r border-[#232323] bg-[#131313] px-3 py-3.5">
      <div className="flex items-center gap-2 px-1">
        <InfernoLogoSmall className="h-[17px] w-[18px] text-white" />
        <span className="text-[13px] font-medium text-inf-fg">Inferno</span>
      </div>
      <div className="flex h-[30px] items-center gap-2 rounded border border-[#2c2c2c] bg-[#181818] px-2.5 text-xs text-neutral-300">
        <Plus className="size-3" strokeWidth={2} />
        New canvas
      </div>
      <span className="mt-1.5 px-1 font-geist-mono text-[10px] uppercase tracking-[0.06em] text-inf-fg-3">Canvases</span>
      <div className="flex flex-col gap-0.5 text-xs">
        {SIDEBAR_CANVASES.map((title, i) => (
          <div
            key={title}
            className={cn("flex h-7 items-center rounded px-2", i === 0 ? "bg-[#1f1f1f] text-inf-fg" : "text-inf-fg-2")}
          >
            {title}
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-2 border-t border-[#232323] px-1 pt-2.5">
        <span className="flex size-[22px] items-center justify-center rounded-full bg-[#2a2a2a] text-[10px] text-neutral-300">
          A
        </span>
        <span className="text-xs text-neutral-300">Amar</span>
        <span className="ml-auto font-geist-mono text-[10px] text-inf-fg-3">Free</span>
      </div>
    </div>
  );
}

function CanvasToolbar() {
  return (
    <div className="absolute left-3 top-3 flex h-[30px] items-center rounded border border-[#2a2a2a] bg-[#161616] text-xs text-neutral-300">
      <span className="flex items-center gap-1.5 px-2.5">
        <Plus className="size-3" strokeWidth={2} />
        Add node
      </span>
      <span className="h-4 w-px bg-[#2a2a2a]" />
      <span className="px-2.5 font-geist-mono text-[11px] text-inf-fg-2">100%</span>
    </div>
  );
}

function MiniNode({
  title,
  model,
  context,
  left,
  top,
  height,
  selected = false,
  style,
  footer,
  children,
}: {
  title: string;
  model: string;
  context?: string;
  left: number;
  top: number;
  height: number;
  selected?: boolean;
  /** Reveal style for the current stage (opacity, transform, transition) */
  style: CSSProperties;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "absolute flex w-[240px] flex-col overflow-hidden rounded-md border bg-[#161616] text-xs leading-[17px] text-neutral-300",
        selected
          ? "border-white/[0.34] shadow-[0_0_0_3px_rgba(255,255,255,0.06)]"
          : "border-[#2a2a2a]"
      )}
      style={{ left, top, height, ...style }}
    >
      <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-[#232323] pl-3 pr-2.5">
        <span className="font-medium text-inf-fg">{title}</span>
        <span className="inline-flex h-5 items-center gap-1.5 rounded-[3px] border border-inf-line-2 px-[7px] font-geist-mono text-[10px] text-[#bdbdbd]">
          <span className="size-[5px] bg-inf-fg-3" />
          {model}
        </span>
      </div>
      <div className="flex flex-col gap-2.5 p-3">
        {context ? <ContextChip>↳ context: {context}</ContextChip> : null}
        {children}
      </div>
      {footer}
    </div>
  );
}

function ContextChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-[22px] items-center self-start rounded-[3px] border border-inf-accent/40 bg-inf-accent/[0.12] px-2 font-geist-mono text-[10px] text-[#89b6f1]">
      {children}
    </span>
  );
}

function UserBubble({ children }: { children: ReactNode }) {
  return <div className="max-w-[85%] self-end rounded bg-[#262626] px-[9px] py-1.5 text-[#ededed]">{children}</div>;
}

function Reply({ children }: { children: ReactNode }) {
  return <p className="m-0 text-inf-fg-2">{children}</p>;
}

function Composer() {
  return (
    <div className="mx-3 mb-3 mt-auto flex h-8 shrink-0 items-center justify-between rounded border border-[#2a2a2a] bg-[#121212] pl-2.5 pr-1 text-[11.5px] text-inf-fg-3">
      <span>Ask a follow-up…</span>
      <span className="flex size-6 items-center justify-center rounded-[3px] bg-[#ededed]">
        <ArrowUp className="size-3 text-inf-bg" strokeWidth={2.5} />
      </span>
    </div>
  );
}
