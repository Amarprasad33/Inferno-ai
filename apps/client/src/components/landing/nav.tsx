import { Link } from "@tanstack/react-router";
import { InfernoLogoSmall } from "@/icons";
import { signOut, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "./content";
import { SmartLink } from "./primitives";
import { btnGhost, btnPrimary, focusRing } from "./styles";

export function LandingNav() {
  const { data: session } = useSession();
  const signedIn = Boolean(session?.user);

  return (
    <header className="flex h-[58px] items-center justify-between gap-6 px-[clamp(20px,5vw,64px)]">
      <nav aria-label="Primary" className="flex items-center gap-6">
        <Link to="/" aria-label="Inferno home" className={cn("flex items-center text-white", focusRing)}>
          <InfernoLogoSmall aria-hidden="true" className="h-[29px] w-[30px]" />
        </Link>
        <span aria-hidden="true" className="hidden h-6 w-px bg-inf-line-2 min-[720px]:block" />
        <ul className="hidden items-center gap-[22px] text-[13px] min-[720px]:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <SmartLink
                link={link}
                className={cn(
                  "text-inf-fg-2 transition-colors duration-150 hover:text-inf-fg data-[status=active]:text-inf-fg",
                  focusRing
                )}
              />
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-2.5">
        {signedIn ? (
          <>
            <button type="button" onClick={() => signOut()} className={btnGhost("sm")}>
              Log out
            </button>
            <Link to="/chat" className={btnPrimary("sm")}>
              Open canvas
            </Link>
          </>
        ) : (
          <>
            <Link to="/signin" search={{ isGuestModePreview: undefined }} className={btnGhost("sm")}>
              Log in
            </Link>
            <Link to="/signup" className={btnPrimary("sm")}>
              Get started
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
