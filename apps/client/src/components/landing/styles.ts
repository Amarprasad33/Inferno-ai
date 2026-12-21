// Shared class strings for the v2 landing. Kept out of component files so fast refresh stays happy.

/** Keyboard focus is soft white: the accent is reserved for context (connections, context labels). */
export const focusRing =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70";

/** Press feedback: a quick scale-down that the user feels, with no delay. */
export const pressable =
  "transition-[transform,background-color,border-color,color] duration-150 ease-snappy active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100";

const sizes = {
  sm: "h-[34px] px-4 text-[13px]",
  md: "h-10 px-5 text-sm",
} as const;

export function btnPrimary(size: keyof typeof sizes = "md") {
  return `inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#ededed] font-medium text-inf-bg hover:bg-white ${sizes[size]} ${pressable} ${focusRing}`;
}

export function btnGhost(size: keyof typeof sizes = "md") {
  return `inline-flex items-center justify-center gap-2 rounded-[4px] border border-inf-line-3 bg-inf-bg/60 text-neutral-200 hover:border-[#5a5a5a] hover:text-white ${sizes[size]} ${pressable} ${focusRing}`;
}

/** A 1px rule along the top edge that runs past the frame to both screen edges. */
export const frameRule =
  "relative before:pointer-events-none before:absolute before:top-0 before:-left-[100vw] before:-right-[100vw] before:h-px before:bg-inf-line before:content-['']";

export const eyebrow = "font-geist-mono text-[11px] leading-4 uppercase tracking-[0.06em] text-inf-fg-3";

/** Dot-grid canvas background used in illustrations. */
export const dotGrid =
  "bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1.3px)] [background-size:18px_18px]";
