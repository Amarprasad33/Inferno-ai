import "./fonts";
import type { ReactNode } from "react";
import { LandingFooter } from "./footer";
import { LandingNav } from "./nav";
import { FrameSection, RailMarks } from "./primitives";
import { eyebrow } from "./styles";

/** The framed page used by the landing, About and Pricing: top strip, rails, nav, content, footer. */
export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className="landing-root min-h-screen w-full overflow-hidden bg-inf-bg font-geist text-inf-fg antialiased selection:bg-white selection:text-black">
      <div aria-hidden="true" className="h-4 border-b border-inf-line" />

      <div className="relative mx-auto max-w-[1276px] border-x border-inf-line">
        <RailMarks />
        <LandingNav />
        {children}
        <LandingFooter />
      </div>

      <div aria-hidden="true" className="h-4 border-t border-inf-line" />
    </div>
  );
}

/** Opening band for secondary marketing pages: eyebrow, h1 and lede over the halftone. */
export function PageHeader({ label, title, lede }: { label: string; title: string; lede: string }) {
  return (
    <FrameSection aria-labelledby="page-title" className="flex flex-col items-center px-6 pb-24 pt-[88px] text-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-px overflow-hidden">
        <img
          src="/landing/halftone.png"
          alt=""
          decoding="async"
          className="absolute -top-28 left-1/2 h-[882px] w-[1151px] max-w-none -translate-x-1/2 opacity-60"
        />
      </div>
      <span className={`relative ${eyebrow}`}>{label}</span>
      <h1
        id="page-title"
        className="relative mt-5 max-w-[820px] text-balance text-[clamp(40px,5vw,64px)] font-normal leading-[1.05] tracking-[-0.03em] text-white"
      >
        {title}
      </h1>
      <p className="relative mt-5 max-w-[580px] text-pretty text-base leading-normal text-inf-fg-2">{lede}</p>
    </FrameSection>
  );
}
