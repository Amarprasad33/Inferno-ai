import { Link } from "@tanstack/react-router";
import { Github } from "lucide-react";
import { InfernoLogoSmall } from "@/icons";
import { cn } from "@/lib/utils";
import { AUTHOR_URL, FOOTER_COLUMNS, REPO_URL } from "./content";
import { RailMarks, SmartLink } from "./primitives";
import { focusRing, frameRule } from "./styles";

const footerLink = cn(
  "text-[13px] font-medium leading-[18px] text-neutral-300 transition-colors duration-150 hover:text-white",
  focusRing
);

export function LandingFooter() {
  return (
    <footer className={cn(frameRule, "px-[clamp(20px,5vw,64px)] pt-16")}>
      <RailMarks />

      <div className="flex flex-wrap justify-between gap-x-12 gap-y-10">
        <div className="flex max-w-[340px] flex-[1_1_280px] flex-col items-start gap-3">
          <Link to="/" aria-label="Inferno home" className={cn("flex items-center gap-[9px] text-inf-fg", focusRing)}>
            <InfernoLogoSmall aria-hidden="true" className="h-[21px] w-[22px] text-white" />
            <span className="text-base font-medium tracking-[-0.01em]">Inferno</span>
          </Link>
          <p className="text-[13px] leading-[1.6] text-inf-fg-3">
            An infinite canvas for branching AI conversations. Bring your own OpenAI or Groq key.
          </p>
        </div>

        <nav aria-label="Footer" className="grid flex-[0_1_470px] grid-cols-3 gap-6">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col items-start gap-3">
              <span className="mb-1 text-xs leading-4 text-[#808080]">{column.title}</span>
              {column.links.map((link) => (
                <SmartLink key={link.label} link={link} className={footerLink} />
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-inf-line py-[18px]">
        <p className="text-xs leading-4 text-inf-fg-3">
          © {new Date().getFullYear()} Inferno. Designed and built by{" "}
          <a
            href={AUTHOR_URL}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "font-medium text-neutral-300 underline decoration-[#4a4a4a] underline-offset-[3px] transition-colors hover:text-white",
              focusRing
            )}
          >
            Amar
          </a>
          .
        </p>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Inferno on GitHub"
          className={cn(
            "flex size-8 items-center justify-center rounded text-inf-fg-3 transition-colors duration-150 hover:text-white",
            focusRing
          )}
        >
          <Github aria-hidden="true" className="size-[15px]" strokeWidth={1.75} />
        </a>
      </div>

      {/* Wordmark fades out toward the bottom edge of the frame */}
      {/* Sized by viewport width (never a fixed minimum) so the word can't push the page wider than a phone */}
      <div aria-hidden="true" className="mt-4 flex h-[clamp(40px,14vw,200px)] min-w-0 select-none justify-center overflow-hidden">
        <span className="-mt-[0.14em] block bg-[linear-gradient(180deg,#2c2c2c_20%,#1c1c1c_55%,rgba(13,13,13,0)_78%)] bg-clip-text text-[clamp(56px,21vw,300px)] font-medium leading-none tracking-[-0.055em] text-transparent">
          Inferno
        </span>
      </div>

      <RailMarks edge="bottom" />
    </footer>
  );
}
