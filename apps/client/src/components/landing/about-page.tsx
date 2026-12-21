import type { ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { ClosingCta } from "./closing-cta";
import { AUTHOR_URL, REPO_URL } from "./content";
import { MarketingShell, PageHeader } from "./marketing-shell";
import { FrameSection, SectionHeader } from "./primitives";
import { dotGrid, eyebrow, focusRing } from "./styles";

const PRINCIPLES: { id: string; title: string; body: ReactNode; aside?: ReactNode }[] = [
  {
    id: "01",
    title: "Why a canvas",
    body: (
      <p>
        Linear chat is great for quick questions and poor at complex reasoning. Real work branches: you compare
        answers, try alternatives and keep context across threads. Inferno gives those threads a canvas, so they sit
        side by side instead of scrolling past each other.
      </p>
    ),
  },
  {
    id: "02",
    title: "The node",
    body: (
      <>
        <p>At the core of Inferno is the node: a lightweight, independent chat that lives on the canvas.</p>
        <ul className="mt-5 flex flex-col gap-3">
          <Point label="Its own history">Each node keeps its own conversation.</Point>
          <Point label="Its own model">One node can run GPT-5 while the next runs Llama 3.3 70B.</Point>
          <Point label="Context chains">
            Connect two nodes and the second one reads the first conversation as context.
          </Point>
        </ul>
      </>
    ),
    aside: <NodeAnatomy />,
  },
  {
    id: "03",
    title: "Your keys, your data",
    body: (
      <p>
        We don’t sell your data and we don’t mark up API costs. You bring your own OpenAI or Groq key: it’s encrypted
        before it’s stored, and only used to call the provider you pick. Your canvases are saved to your account, so
        you can pick up where you left off.
      </p>
    ),
  },
];

const STACK = [
  { name: "React 19 + Vite", role: "The client" },
  { name: "React Flow", role: "The infinite canvas" },
  { name: "Zustand", role: "Canvas state" },
  { name: "Hono", role: "API and streaming" },
  { name: "PostgreSQL + Prisma", role: "Canvases, nodes, keys" },
  { name: "Better Auth", role: "Email and Google sign-in" },
];

export function AboutPage() {
  return (
    <MarketingShell>
      <PageHeader
        label="About"
        title="A canvas for thinking with AI"
        lede="Inferno isn’t another chat wrapper. It’s a workspace where every conversation is a node you can branch, connect and compare."
      />

      {/* 72px here + each article's own 48px = the same 120px rhythm as the other sections */}
      <FrameSection aria-label="What Inferno believes" className="px-6 py-[72px]">
        <div className="mx-auto flex max-w-[1112px] flex-col">
          {PRINCIPLES.map((p, i) => (
            <article
              key={p.id}
              className={cn(
                "grid gap-x-16 gap-y-5 py-12 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)]",
                i > 0 && "border-t border-inf-line"
              )}
            >
              <div className="flex flex-col gap-3">
                <span className={eyebrow}>{p.id}</span>
                <h2 className="text-[28px] font-normal leading-[1.2] tracking-[-0.02em] text-white">{p.title}</h2>
              </div>
              <div className="flex flex-col gap-8">
                <div className="max-w-[600px] text-[15px] leading-[1.65] text-inf-fg-2">{p.body}</div>
                {p.aside}
              </div>
            </article>
          ))}
        </div>
      </FrameSection>

      <FrameSection aria-labelledby="stack-title" className="flex flex-col items-center px-6 py-[120px]">
        <SectionHeader
          id="stack-title"
          label="Under the hood"
          title="Built to stay fast with many live nodes"
          lede="Dragging a node never re-renders the chat inside it: position and zoom live in the canvas state, while messages and streams live inside each node."
        />
        {/* Six items: 3 × 2, 2 × 3 or 1 × 6 always fill the grid, so no empty cells show the line colour */}
        <ul className="mt-14 grid w-full max-w-[1112px] grid-cols-1 gap-px border border-inf-line bg-inf-line sm:grid-cols-2 lg:grid-cols-3">
          {STACK.map((item) => (
            <li key={item.name} className="flex flex-col gap-1.5 bg-inf-bg px-6 py-7">
              <span className="text-[15px] text-white">{item.name}</span>
              <span className="font-geist-mono text-[11px] text-inf-fg-3">{item.role}</span>
            </li>
          ))}
        </ul>
      </FrameSection>

      <FrameSection aria-labelledby="maker-title" className="px-6 py-20">
        <div className="mx-auto flex max-w-[1112px] flex-wrap items-end justify-between gap-6">
          <div className="max-w-[560px]">
            <span className={eyebrow}>Made by</span>
            <h2 id="maker-title" className="mt-3 text-[28px] font-normal leading-[1.2] tracking-[-0.02em] text-white">
              Amar, a design engineer
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-inf-fg-2">
              Inferno is designed and built end to end by one person. The code is open on GitHub.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <ExternalButton href={AUTHOR_URL}>amarmelo.com</ExternalButton>
            <ExternalButton href={REPO_URL}>View on GitHub</ExternalButton>
          </div>
        </div>
      </FrameSection>

      <ClosingCta />
    </MarketingShell>
  );
}

function Point({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-[9px] size-[5px] shrink-0 bg-inf-fg-3" />
      <span>
        <span className="text-neutral-200">{label}.</span> {children}
      </span>
    </li>
  );
}

function ExternalButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex h-10 items-center rounded-[4px] border border-inf-line-3 px-4 text-sm text-neutral-200 transition-[border-color,color,transform] duration-150 ease-snappy hover:border-[#5a5a5a] hover:text-white active:scale-[0.97]",
        focusRing
      )}
    >
      {children} <span aria-hidden="true" className="ml-1.5 text-inf-fg-3">↗</span>
    </a>
  );
}

/* A labelled v2 node, so "the node" has a picture: title, model, context, messages, composer. */
const ANATOMY_LABELS = ["Title", "Model, chosen per node", "Context from the node it’s connected to", "Reply, or branch from here"];

function NodeAnatomy() {
  return (
    <figure aria-label="Anatomy of a node" className={cn("m-0 border border-inf-line-2 bg-inf-panel-2 p-6", dotGrid)}>
      <div className="flex flex-wrap items-start gap-8">
        <div aria-hidden="true" className="w-full max-w-[340px] rounded-md border border-[#2a2a2a] bg-[#161616] text-xs leading-[17px] text-neutral-300">
          <div className="flex h-9 items-center justify-between gap-2 border-b border-[#232323] pl-3 pr-2.5">
            <span className="flex items-center gap-2 font-medium text-inf-fg">
              <Marker n={1} /> Token bucket
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-flex h-5 items-center gap-1.5 rounded-[3px] border border-inf-line-2 px-[7px] font-geist-mono text-[10px] text-[#bdbdbd]">
                <span className="size-[5px] bg-inf-fg-3" />
                Llama 3.3 70B
              </span>
              <Marker n={2} />
            </span>
          </div>
          <div className="flex flex-col gap-2.5 p-3">
            <span className="flex items-center gap-2">
              <span className="inline-flex h-[22px] items-center rounded-[3px] border border-inf-accent/40 bg-inf-accent/[0.12] px-2 font-geist-mono text-[10px] text-[#89b6f1]">
                ↳ context: Root · 2 messages
              </span>
              <Marker n={3} />
            </span>
            <div className="max-w-[85%] self-end rounded bg-[#262626] px-[9px] py-1.5 text-[#ededed]">
              Go deeper on token bucket.
            </div>
            <p className="m-0 text-inf-fg-2">Keep one counter per key in Redis and refill it on a timer.</p>
          </div>
          <div className="mx-3 mb-3 flex h-8 items-center justify-between rounded border border-[#2a2a2a] bg-[#121212] pl-2.5 pr-1 text-[11.5px] text-inf-fg-3">
            <span className="flex items-center gap-2">
              <Marker n={4} /> Reply
            </span>
            <span className="flex size-6 items-center justify-center rounded-[3px] bg-[#232323]">
              <ArrowUp className="size-3 text-[#6b6b6b]" strokeWidth={2.5} />
            </span>
          </div>
        </div>
        <figcaption className="flex min-w-[200px] flex-1 flex-col gap-3">
          <ol className="flex flex-col gap-2.5">
            {ANATOMY_LABELS.map((label, i) => (
              <li key={label} className="flex items-start gap-2.5 text-[13px] leading-[1.45] text-inf-fg-2">
                <Marker n={i + 1} />
                {label}
              </li>
            ))}
          </ol>
        </figcaption>
      </div>
    </figure>
  );
}

function Marker({ n }: { n: number }) {
  return (
    <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-inf-line-3 bg-inf-bg font-geist-mono text-[9px] text-neutral-300">
      {n}
    </span>
  );
}
