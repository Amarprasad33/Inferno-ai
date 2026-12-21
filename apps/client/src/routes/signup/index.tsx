import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/auth-layout";
import SignupForm from "@/components/forms/signup-form";
import { btnGhost } from "@/components/landing/styles";

export const Route = createFileRoute("/signup/")({
  component: SignupPage,
});

function SignupPage() {
  return (
    <AuthLayout
      switchPrompt="Have an account?"
      switchAction={
        <Link to="/signin" search={{ isGuestModePreview: undefined }} className={btnGhost("sm")}>
          Log in
        </Link>
      }
      caption="Branch your AI chats on an infinite canvas."
      captionNote="Public beta · v1.0"
    >
      <SignupSteps />
      <h1 className="text-2xl font-normal leading-[1.25] tracking-[-0.02em] text-white">Create your account</h1>
      <p className="mt-2 text-sm leading-normal text-inf-fg-2">
        Next, you’ll add an OpenAI or Groq key to start chatting.
      </p>
      <div className="mt-7">
        <SignupForm />
      </div>
    </AuthLayout>
  );
}

/** Sign-up is step 1 of 2; adding an API key is step 2, so people know what comes next. */
function SignupSteps() {
  return (
    <ol aria-label="Sign-up steps" className="mb-5 flex items-center gap-2.5 font-geist-mono text-[11px] leading-4 text-inf-fg-3">
      <li aria-current="step" className="flex items-center gap-1.5 text-inf-fg">
        <span className="flex size-[18px] items-center justify-center rounded-full bg-[#ededed] text-[10px] text-inf-bg">1</span>
        Account
      </li>
      <li aria-hidden="true" className="h-px w-6 bg-inf-line-3" />
      <li className="flex items-center gap-1.5">
        <span className="flex size-[18px] items-center justify-center rounded-full border border-inf-line-3 text-[10px]">2</span>
        API key
      </li>
    </ol>
  );
}
