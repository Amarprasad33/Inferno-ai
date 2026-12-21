import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { CHANGELOG_URL, DOCS_URL, HERO } from "./content";
import { HeroCanvas } from "./hero-canvas";
import { FrameSection } from "./primitives";
import { btnGhost, btnPrimary, focusRing, pressable } from "./styles";

export function Hero() {
  const { data: session } = useSession();
  const signedIn = Boolean(session?.user);

  return (
    <FrameSection aria-labelledby="hero-title" className="flex flex-col items-center px-6 pb-24 pt-[88px] text-center">
      <img
        src="/landing/halftone.png"
        alt=""
        aria-hidden="true"
        width={1151}
        height={882}
        decoding="async"
        className="pointer-events-none absolute -top-3.5 left-1/2 h-[882px] w-[1151px] max-w-none -translate-x-1/2 select-none"
      />

      <a
        href={CHANGELOG_URL}
        target="_blank"
        rel="noreferrer"
        className={cn(
          "relative inline-flex h-7 items-center gap-2.5 rounded-[3px] bg-[#1f1f1f] pl-2 pr-2.5 text-xs text-neutral-200 shadow-[inset_0_0_0_1px_#333] hover:bg-[#242424]",
          pressable,
          focusRing
        )}
      >
        <span aria-hidden="true" className="flex size-3.5 items-center justify-center rounded-full bg-inf-accent/[0.12]">
          <span className="size-1.5 rounded-full bg-inf-accent" />
        </span>
        <span>{HERO.badge.label}</span>
        <span aria-hidden="true" className="h-3 w-px bg-inf-line-3" />
        <span className="text-inf-fg-2">{HERO.badge.version}</span>
        <ChevronRight aria-hidden="true" className="size-3 text-inf-fg-2" />
      </a>

      <h1
        id="hero-title"
        className="relative mt-7 max-w-[900px] text-balance text-[clamp(44px,6vw,76px)] font-normal leading-[1.02] tracking-[-0.035em] text-white"
      >
        {HERO.title}
      </h1>
      <p className="relative mt-5 max-w-[560px] text-pretty text-base leading-normal text-inf-fg-2">{HERO.lede}</p>

      <div className="relative mt-8 flex flex-wrap justify-center gap-2.5">
        {signedIn ? (
          <Link to="/chat" className={btnPrimary()}>
            Open your canvas
          </Link>
        ) : (
          <Link to="/signup" className={btnPrimary()}>
            Get started
          </Link>
        )}
        <a href={DOCS_URL} target="_blank" rel="noreferrer" className={btnGhost()}>
          Read the docs
        </a>
      </div>
      <p className="relative mt-4 font-geist-mono text-[11px] leading-4 text-inf-fg-3">{HERO.note}</p>

      <HeroCanvas />
    </FrameSection>
  );
}
