import "@/components/landing/fonts";
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { InfernoLogoSmall } from "@/icons";
import { cn } from "@/lib/utils";
import { Crosshair, RailMarks } from "@/components/landing/primitives";
import { focusRing, frameRule } from "@/components/landing/styles";
import { AuthCanvas } from "./auth-canvas";

/**
 * Shared frame for sign in and sign up: the v2 rails and header, the form on the left,
 * and the animated canvas on the right (hidden below 1024px so the form gets the screen).
 */
export function AuthLayout({
  switchPrompt,
  switchAction,
  caption,
  captionNote,
  children,
}: {
  switchPrompt: string;
  /** The link to the other auth page, styled by the caller */
  switchAction: ReactNode;
  caption: string;
  captionNote: string;
  children: ReactNode;
}) {
  return (
    <div className="landing-root flex min-h-screen w-full flex-col overflow-hidden bg-inf-bg font-geist text-inf-fg antialiased selection:bg-white selection:text-black">
      <div aria-hidden="true" className="h-4 shrink-0 border-b border-inf-line" />

      <div className="relative mx-auto flex w-full max-w-[1276px] flex-1 flex-col border-x border-inf-line">
        <RailMarks />

        <header className="flex h-[58px] shrink-0 items-center justify-between gap-4 px-[clamp(20px,5vw,64px)]">
          <Link to="/" aria-label="Inferno home" className={cn("flex items-center gap-2.5 text-inf-fg", focusRing)}>
            <InfernoLogoSmall aria-hidden="true" className="h-[29px] w-[30px] text-white" />
            <span className="text-[15px] font-medium">Inferno</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-[13px] text-inf-fg-3 min-[480px]:inline">{switchPrompt}</span>
            {switchAction}
          </div>
        </header>

        <div className={cn(frameRule, "grid flex-1 lg:grid-cols-2")}>
          <RailMarks />

          <div className="flex items-center justify-center px-6 py-14">
            <div className="flex w-full max-w-[360px] flex-col">{children}</div>
          </div>

          <div
            aria-hidden="true"
            className="relative hidden flex-col items-center justify-center gap-8 overflow-hidden border-l border-inf-line bg-[#101010] px-6 py-12 lg:flex"
          >
            <Crosshair className="-left-1.5 -top-1.5" />
            <Crosshair className="-bottom-1.5 -left-1.5" />
            <img
              src="/landing/halftone.png"
              alt=""
              decoding="async"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[882px] w-[1151px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-45"
            />
            <div className="relative shrink-0 max-[1199px]:scale-[0.85]">
              <AuthCanvas />
            </div>
            <div className="relative flex flex-col items-center gap-2.5 text-center">
              <p className="max-w-[380px] text-xl leading-[1.3] tracking-[-0.01em] text-inf-fg">{caption}</p>
              <span className="font-geist-mono text-[11px] leading-4 text-inf-fg-3">{captionNote}</span>
            </div>
          </div>
        </div>

        <RailMarks edge="bottom" />
      </div>

      <div aria-hidden="true" className="h-4 shrink-0 border-t border-inf-line" />
    </div>
  );
}
