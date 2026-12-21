import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/auth-layout";
import { FormError, Spinner } from "@/components/auth/fields";
import SigninForm from "@/components/forms/signin-form";
import { btnGhost, focusRing, pressable } from "@/components/landing/styles";
import { signIn, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/signin/")({
  component: SigninPage,
  // Kept so existing links that pass ?isGuestModePreview still type-check; the demo box no longer needs it.
  validateSearch: (search: Record<string, unknown>) => ({
    isGuestModePreview: (search.isGuestModePreview as boolean) || undefined,
  }),
});

const GUEST = {
  email: import.meta.env.VITE_GUEST_EMAIL as string | undefined,
  password: import.meta.env.VITE_GUEST_PASSWORD as string | undefined,
};
const guestAvailable = Boolean(GUEST.email && GUEST.password);

function SigninPage() {
  const navigate = useNavigate();
  const { data: session } = useSession();

  useEffect(() => {
    if (session) navigate({ to: "/chat" });
  }, [session, navigate]);

  return (
    <AuthLayout
      switchPrompt="New to Inferno?"
      switchAction={
        <Link to="/signup" className={btnGhost("sm")}>
          Sign up
        </Link>
      }
      caption="Branch your AI chats on an infinite canvas."
      captionNote="Canvases are saved to your account"
    >
      <h1 className="text-2xl font-normal leading-[1.25] tracking-[-0.02em] text-white">Log in to Inferno</h1>
      <p className="mt-2 text-sm leading-normal text-inf-fg-2">Welcome back. Pick up where you left off.</p>
      <div className="mt-7">
        <SigninForm />
      </div>
      {guestAvailable ? <GuestDemo /> : null}
    </AuthLayout>
  );
}

/** One click into a shared demo account, for visitors who want to look before signing up. */
function GuestDemo() {
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function openDemo() {
    setError(null);
    setPending(true);
    try {
      const res = await signIn.email({ email: GUEST.email!, password: GUEST.password! });
      if (res.error) {
        setError("The demo canvas isn’t available right now. Try again later.");
        return;
      }
      navigate({ to: "/chat" });
    } catch {
      setError("We couldn’t reach the server. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openDemo}
        disabled={pending}
        className={cn(
          "mt-6 flex items-center justify-between gap-3 rounded-[4px] border border-dashed border-inf-line-3 px-4 py-3.5 text-left hover:border-[#5a5a5a] disabled:cursor-default",
          pressable,
          focusRing
        )}
      >
        <span className="flex flex-col gap-0.5">
          <span className="text-[13px] leading-[18px] text-inf-fg">Just looking around?</span>
          <span className="text-xs leading-[18px] text-inf-fg-3">Open a demo canvas without an account.</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 font-geist-mono text-[11px] text-neutral-300">
          {pending ? <Spinner /> : null}
          Try demo →
        </span>
      </button>
      {error ? <FormError className="mt-3">{error}</FormError> : null}
    </>
  );
}
