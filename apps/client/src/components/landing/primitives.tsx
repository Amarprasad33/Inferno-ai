import type { ComponentProps, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import type { LandingLink } from "./content";
import { eyebrow, frameRule } from "./styles";

/** The + mark where a horizontal rule crosses a vertical rail. */
export function Crosshair({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="11"
      height="11"
      viewBox="0 0 11 11"
      className={cn("pointer-events-none absolute", className)}
    >
      <path d="M5.5 0v11M0 5.5h11" stroke="#8a8a8a" strokeWidth="1" />
    </svg>
  );
}

/** Crosshairs at both rails, on the top edge of the parent. */
export function RailMarks({ edge = "top" }: { edge?: "top" | "bottom" }) {
  const y = edge === "top" ? "-top-1.5" : "-bottom-1.5";
  return (
    <>
      <Crosshair className={cn("-left-1.5", y)} />
      <Crosshair className={cn("-right-1.5", y)} />
    </>
  );
}

/** A band of the page: full-bleed rule on top, crosshairs where it meets the rails. */
export function FrameSection({ className, children, ...props }: ComponentProps<"section">) {
  return (
    <section className={cn(frameRule, "scroll-mt-6", className)} {...props}>
      <RailMarks />
      {children}
    </section>
  );
}

/** Small corner brackets that frame a product shot. */
export function CornerMarks({ inset = 4, className }: { inset?: number; className?: string }) {
  const base = "absolute size-2 border-[#9a9a9a]";
  const o = -inset;
  return (
    <div aria-hidden="true" className={cn("pointer-events-none", className)}>
      <span className={cn(base, "border-l border-t")} style={{ left: o, top: o }} />
      <span className={cn(base, "border-r border-t")} style={{ right: o, top: o }} />
      <span className={cn(base, "border-l border-b")} style={{ left: o, bottom: o }} />
      <span className={cn(base, "border-r border-b")} style={{ right: o, bottom: o }} />
    </div>
  );
}

export function SectionHeader({ id, label, title, lede }: { id?: string; label: string; title: string; lede: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className={eyebrow}>{label}</span>
      <h2 id={id} className="mt-4 text-balance text-[clamp(30px,3.2vw,40px)] font-normal leading-[1.2] tracking-[-0.02em] text-white">
        {title}
      </h2>
      <p className="mt-3 max-w-[520px] text-pretty text-sm leading-normal text-inf-fg-2">{lede}</p>
    </div>
  );
}

/** Mono label with an icon box, used to tag feature cards. */
export function FeatureTag({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex h-[26px] items-center gap-3 self-start bg-[#262626] pr-3 font-geist-mono text-[10px] text-neutral-300 shadow-[inset_0_0_0_1px_#3a3a3a]">
      <span className="inline-flex size-[26px] items-center justify-center border-r border-inf-line-3 text-neutral-300">
        {icon}
      </span>
      {children}
    </span>
  );
}

/**
 * Renders a LandingLink as a router link, a link to a landing section, or an external link.
 * Router links get data-status="active" on the current page, which callers can style.
 */
export function SmartLink({ link, className }: { link: LandingLink; className?: string }) {
  if (link.kind === "route") {
    return (
      <Link to={link.to} className={className}>
        {link.label}
      </Link>
    );
  }
  if (link.kind === "section") {
    return (
      <Link to="/" hash={link.hash} activeOptions={{ exact: true, includeHash: true }} className={className}>
        {link.label}
      </Link>
    );
  }
  return (
    <a href={link.href} target="_blank" rel="noreferrer" className={className}>
      {link.label}
    </a>
  );
}
