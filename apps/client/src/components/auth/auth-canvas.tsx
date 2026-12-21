import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { drawStyle, reveal, useStoryboard } from "@/components/landing/motion";
import { CornerMarks } from "@/components/landing/primitives";
import { dotGrid } from "@/components/landing/styles";

/* ─────────────────────────────────────────────────────────
 * AUTH CANVAS STORYBOARD
 *
 * Read top-to-bottom. Each `at` value is ms after the page mounts.
 *
 *    0ms   page mounts
 *  150ms   window fades up, y 12 → 0
 *  450ms   Root node appears, scale 0.97 → 1.0
 *  850ms   edges Root → branches draw (dashoffset 1 → 0)
 * 1150ms   branch nodes appear (staggered 90ms)
 * 1550ms   "context: Root" labels light up in the accent
 *
 * Plays once. Reduced motion: renders the final frame.
 * ───────────────────────────────────────────────────────── */

const TIMING = {
  windowIn:   150,  // window fades up
  rootIn:     450,  // Root node appears
  edges:      850,  // edges draw
  branchesIn: 1150, // branch nodes appear
  contextOn:  1550, // context labels light up
};

const STEPS = [TIMING.windowIn, TIMING.rootIn, TIMING.edges, TIMING.branchesIn, TIMING.contextOn];

/* Window */
const WINDOW = { offsetY: 12, scale: 1 };

/* Nodes */
const NODE = {
  offsetY: 8,    // px each node rises from
  scale:   0.97, // scale before appearing (never from 0)
  stagger: 90,   // ms between the two branches
};

/* Context labels: a colour change, so a plain ease */
const CONTEXT = { ms: 300 };

/* Canvas area is 478 × 306 (window minus borders and the 32px bar) */
const EDGES = [
  { id: "root-token", d: "M200 153 C 238 153, 238 80, 276 80" },
  { id: "root-sliding", d: "M200 153 C 238 153, 238 226, 276 226" },
];

const HANDLES = [
  { id: "root-in", left: 20, top: 149, stage: 2, linked: false, delay: 0 },
  { id: "root-out", left: 196, top: 149, stage: 2, linked: true, delay: 0 },
  { id: "token-in", left: 272, top: 76, stage: 4, linked: true, delay: 0 },
  { id: "token-out", left: 448, top: 76, stage: 4, linked: false, delay: 0 },
  { id: "sliding-in", left: 272, top: 222, stage: 4, linked: true, delay: NODE.stagger },
  { id: "sliding-out", left: 448, top: 222, stage: 4, linked: false, delay: NODE.stagger },
];

export function AuthCanvas() {
  const { stage, instant } = useStoryboard(STEPS);
  const nodeStyle = (visibleAt: number, delay = 0) => reveal(stage >= visibleAt, NODE, { delay, instant });
  const contextLit = stage >= 5;

  return (
    <div aria-hidden="true" className="relative h-[340px] w-[480px] text-neutral-300">
      <div
        className="absolute inset-0 flex flex-col border border-[#2a2a2a] bg-[#111]"
        style={reveal(stage >= 1, WINDOW, { instant })}
      >
        <CornerMarks />
        <div className="flex h-8 shrink-0 items-center justify-between border-b border-[#232323] px-3 font-geist-mono text-[10.5px] text-inf-fg-3">
          <span>
            inferno / <span className="text-neutral-300">rate-limiter-design</span>
          </span>
          <span>3 nodes · 2 links</span>
        </div>

        <div className={cn("relative flex-1 overflow-hidden bg-[#0e0e0e]", dotGrid, "[background-size:16px_16px]")}>
          <svg width="478" height="306" viewBox="0 0 478 306" fill="none" className="absolute left-0 top-0">
            {EDGES.map((edge) => (
              <path
                key={edge.id}
                d={edge.d}
                stroke="#297be6"
                strokeOpacity={0.8}
                strokeWidth={1.25}
                pathLength={1}
                strokeDasharray="1"
                style={drawStyle(stage >= 3, instant)}
              />
            ))}
          </svg>

          <Node title="Root" model="GPT-5" left={24} top={97} height={112} style={nodeStyle(2)}>
            <div className="max-w-[85%] self-end rounded-[3px] bg-[#262626] px-2 py-[5px] text-[#ededed]">
              Rate limiter for our API gateway?
            </div>
            <Bars widths={["92%", "64%"]} />
          </Node>

          <Node title="Token bucket" model="Llama 70B" left={276} top={34} height={92} style={nodeStyle(4)}>
            <ContextLabel lit={contextLit} instant={instant} />
            <Bars widths={["88%", "58%"]} />
          </Node>

          <Node
            title="Sliding window"
            model="GPT-OSS"
            left={276}
            top={180}
            height={92}
            style={nodeStyle(4, NODE.stagger)}
          >
            <ContextLabel lit={contextLit} instant={instant} />
            <Bars widths={["84%", "66%"]} />
          </Node>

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
  );
}

function Node({
  title,
  model,
  left,
  top,
  height,
  style,
  children,
}: {
  title: string;
  model: string;
  left: number;
  top: number;
  height: number;
  style: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className="absolute flex w-[176px] flex-col overflow-hidden rounded-[5px] border border-[#2a2a2a] bg-[#161616] text-[11px] leading-[15px]"
      style={{ left, top, height, ...style }}
    >
      <div className="flex h-7 shrink-0 items-center justify-between gap-1.5 border-b border-[#232323] pl-2.5 pr-2">
        <span className="font-medium text-inf-fg">{title}</span>
        <span className="inline-flex h-[18px] items-center rounded-[3px] border border-inf-line-2 px-1.5 font-geist-mono text-[9.5px] text-[#bdbdbd]">
          {model}
        </span>
      </div>
      <div className="flex flex-col gap-2 p-2.5">{children}</div>
    </div>
  );
}

function ContextLabel({ lit, instant }: { lit: boolean; instant: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center self-start rounded-[3px] border px-1.5 font-geist-mono text-[9.5px]",
        lit ? "border-inf-accent/40 bg-inf-accent/[0.12] text-[#89b6f1]" : "border-inf-line-2 bg-white/[0.02] text-inf-fg-3"
      )}
      style={{
        transition: instant ? "none" : `color ${CONTEXT.ms}ms ease, background-color ${CONTEXT.ms}ms ease, border-color ${CONTEXT.ms}ms ease`,
      }}
    >
      ↳ context: Root
    </span>
  );
}

function Bars({ widths }: { widths: string[] }) {
  return (
    <div className="flex flex-col gap-1.5">
      {widths.map((w) => (
        <div key={w} className="h-1 rounded-sm bg-inf-line-3" style={{ width: w }} />
      ))}
    </div>
  );
}
