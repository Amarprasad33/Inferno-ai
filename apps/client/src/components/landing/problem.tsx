import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PROBLEMS } from "./content";
import { FrameSection, SectionHeader } from "./primitives";

const SILOS = [
  { date: "Mar 02", opacity: 0.9 },
  { date: "Mar 05", opacity: 0.75 },
  { date: "Mar 09", opacity: 0.9 },
  { date: "Mar 14", opacity: 0.6 },
  { date: "Mar 18", opacity: 0.85 },
  { date: "Mar 21", opacity: 0.7 },
];

const SWITCH_WINDOWS = [
  { label: "ChatGPT", left: "12%", top: 40, opacity: 0.55, front: false },
  { label: "Claude", left: "22%", top: 72, opacity: 0.78, front: false },
  { label: "Llama", left: "32%", top: 104, opacity: 1, front: true },
];

const ART: Record<(typeof PROBLEMS)[number]["id"], () => ReactNode> = {
  linear: LinearTrapArt,
  switching: ContextSwitchArt,
  silos: SilosArt,
};

export function Problem() {
  return (
    <FrameSection aria-labelledby="problem-title" className="flex flex-col items-center px-6 py-[120px]">
      <SectionHeader
        id="problem-title"
        label="01 / The problem"
        title="Linear chat works against how you think"
        lede="Real problems branch. A single scrolling thread can’t."
      />
      <div className="mt-14 grid w-full max-w-[1112px] grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        {PROBLEMS.map((problem) => {
          const Art = ART[problem.id];
          return (
            <article key={problem.id} className="flex flex-col bg-inf-panel">
              <div aria-hidden="true" className="relative h-[260px] overflow-hidden border-b border-[#232323] bg-inf-panel-2">
                <Art />
              </div>
              <div className="p-6">
                <h3 className="m-0 text-base font-normal leading-[1.3] text-white">{problem.title}</h3>
                <p className="mt-2 text-[13px] leading-normal text-inf-fg-3">{problem.body}</p>
              </div>
            </article>
          );
        })}
      </div>
    </FrameSection>
  );
}

function Bar({ width, tone = "#4a4a4a", height = 4 }: { width: string; tone?: string; height?: number }) {
  return <div className="rounded-sm" style={{ width, height, background: tone }} />;
}

function LinearTrapArt() {
  return (
    <>
      <div className="absolute inset-x-0 top-4 text-center font-geist-mono text-[10px] leading-[14px] text-inf-fg-3">
        ↑ 46 earlier messages
      </div>
      <div className="absolute inset-x-[16%] top-11 flex flex-col gap-2.5">
        <div className="flex w-[82%] flex-col gap-1.5 rounded bg-[#262626] p-[9px] opacity-45">
          <Bar width="92%" />
          <Bar width="64%" />
        </div>
        <div className="flex h-6 w-[56%] items-center self-end rounded bg-[#333] px-[9px] opacity-75">
          <Bar width="80%" tone="#5a5a5a" />
        </div>
        <div className="flex w-[64%] items-center gap-1.5 self-end">
          <span className="font-geist-mono text-[9px] leading-3 text-inf-fg-3">edited</span>
          <div className="flex h-6 flex-1 items-center rounded bg-[#333] px-[9px]">
            <Bar width="70%" tone="#6a6a6a" />
          </div>
        </div>
        <div className="flex h-11 w-[82%] items-center justify-center rounded border border-dashed border-[#4a4a4a] font-geist-mono text-[10px] text-inf-fg-3">
          previous answer replaced
        </div>
      </div>
    </>
  );
}

function ContextSwitchArt() {
  return (
    <>
      <div className="absolute right-[8%] top-6 inline-flex h-[22px] items-center rounded-[3px] border border-inf-line-3 bg-[#262626] px-2 font-geist-mono text-[10px] text-[#bdbdbd]">
        ⌘C ⌘V ×3
      </div>
      {SWITCH_WINDOWS.map((w) => (
        <div
          key={w.label}
          className={cn(
            "absolute h-[120px] w-[54%] rounded border",
            w.front ? "border-inf-line-3 bg-[#242424]" : "border-[#333] bg-[#222]"
          )}
          style={{ left: w.left, top: w.top, opacity: w.opacity }}
        >
          <div
            className={cn(
              "flex h-6 items-center border-b px-2 font-geist-mono text-[10px]",
              w.front ? "border-inf-line-3 text-neutral-300" : "border-[#333] text-inf-fg-2"
            )}
          >
            {w.label}
          </div>
          {w.front ? (
            <div className="flex flex-col gap-[7px] px-2.5 py-3">
              <Bar width="86%" />
              <Bar width="70%" />
              <Bar width="78%" />
            </div>
          ) : null}
        </div>
      ))}
    </>
  );
}

function SilosArt() {
  return (
    <div className="absolute inset-0 grid grid-cols-3 gap-3.5 p-7">
      {SILOS.map((silo) => (
        <div
          key={silo.date}
          className="flex flex-col gap-[7px] rounded border border-dashed border-inf-line-3 bg-[#202020] p-2.5"
          style={{ opacity: silo.opacity }}
        >
          <span className="font-geist-mono text-[10px] leading-[14px] text-inf-fg-2">{silo.date}</span>
          <Bar width="88%" tone="#3e3e3e" />
          <Bar width="60%" tone="#3e3e3e" />
        </div>
      ))}
    </div>
  );
}
