import { Link } from "@tanstack/react-router";
import { useSession } from "@/lib/auth-client";
import { DOCS_URL } from "./content";
import { FrameSection } from "./primitives";
import { btnGhost, btnPrimary, eyebrow } from "./styles";

export function ClosingCta() {
  const { data: session } = useSession();
  const signedIn = Boolean(session?.user);

  return (
    <FrameSection aria-labelledby="cta-title" className="flex flex-col items-center px-6 py-[140px] text-center">
      {/* Clip the halftone here, not on the section, so the full-bleed rule above stays visible */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-px overflow-hidden">
        <img
          src="/landing/halftone.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute left-1/2 top-1/2 h-[882px] w-[1151px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-50"
        />
      </div>

      <span className={`relative ${eyebrow}`}>Public beta</span>
      <h2
        id="cta-title"
        className="relative mt-4 max-w-[760px] text-balance text-[clamp(34px,4.4vw,56px)] font-normal leading-[1.1] tracking-[-0.03em] text-white"
      >
        Stop scrolling up. Start branching.
      </h2>
      <p className="relative mt-4 max-w-[460px] text-[15px] leading-normal text-inf-fg-2">
        Bring an OpenAI or Groq key and open your first canvas.
      </p>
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
    </FrameSection>
  );
}
