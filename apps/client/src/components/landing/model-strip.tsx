import { STRIP_MODELS } from "./content";
import { FrameSection } from "./primitives";

export function ModelStrip() {
  return (
    <FrameSection
      id="models"
      aria-label="Supported models"
      className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3.5 px-6 py-7 font-geist-mono text-[11px] leading-4"
    >
      <span className="uppercase tracking-[0.06em] text-inf-fg-3">Runs on your keys</span>
      <ul className="contents">
        {STRIP_MODELS.map((model) => (
          <li key={model} className="inline-flex items-center gap-2 text-neutral-300">
            <span aria-hidden="true" className="size-[5px] bg-[#5a5a5a]" />
            {model}
          </li>
        ))}
      </ul>
    </FrameSection>
  );
}
