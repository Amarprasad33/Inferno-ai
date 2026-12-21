import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "@tanstack/react-router";
import { signupFormSchema, type SignupSchemaType } from "@/lib/auth-schema";
import { signIn, signUp } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { focusRing } from "@/components/landing/styles";
import { FormError, GoogleButton, OrDivider, PasswordField, SubmitButton, TextField } from "@/components/auth/fields";

const NETWORK_ERROR = "We couldn’t reach the server. Check your connection and try again.";

export default function SignupForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupSchemaType>({
    resolver: zodResolver(signupFormSchema),
    defaultValues: { name: "", email: "", password: "" },
  });
  const [formError, setFormError] = useState<ReactNode>(null);
  const [emailTaken, setEmailTaken] = useState(false);
  const [googlePending, setGooglePending] = useState(false);
  const busy = isSubmitting || googlePending;

  async function onSubmit(data: SignupSchemaType) {
    setFormError(null);
    setEmailTaken(false);
    try {
      const res = await signUp.email(data);
      if (res.error) {
        if (res.error.code?.startsWith("USER_ALREADY_EXISTS")) {
          setEmailTaken(true);
          setFormError(
            <>
              An account with this email already exists.{" "}
              <Link
                to="/signin"
                search={{ isGuestModePreview: undefined }}
                className={cn("text-inf-fg underline underline-offset-2", focusRing)}
              >
                Log in instead
              </Link>
            </>
          );
          return;
        }
        setFormError(res.error.message || "Something went wrong. Try again.");
        return;
      }
      // Step 2 of sign-up: add a key so the canvas can call a model.
      navigate({ to: "/account/your_keys" });
    } catch {
      setFormError(NETWORK_ERROR);
    }
  }

  async function onGoogle() {
    setFormError(null);
    setGooglePending(true);
    try {
      const res = await signIn.social({
        provider: "google",
        callbackURL: import.meta.env.VITE_HOME_URL || window.location.origin,
      });
      if (res?.error) {
        setFormError(res.error.message || "Google sign-up didn’t work. Try again.");
        setGooglePending(false);
      }
    } catch {
      setFormError(NETWORK_ERROR);
      setGooglePending(false);
    }
  }

  return (
    <div className="flex flex-col">
      <GoogleButton onClick={onGoogle} pending={googlePending} disabled={busy} />
      <OrDivider />
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
        <TextField
          id="signup-name"
          label="Name"
          autoComplete="name"
          placeholder="Your name"
          error={errors.name?.message}
          disabled={busy}
          {...register("name")}
        />
        <TextField
          id="signup-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          className="mt-4"
          error={errors.email?.message}
          invalid={emailTaken}
          disabled={busy}
          {...register("email")}
        />
        <PasswordField
          id="signup-password"
          label="Password"
          autoComplete="new-password"
          placeholder="Create a password"
          hint="At least 8 characters"
          className="mt-4"
          error={errors.password?.message}
          disabled={busy}
          {...register("password")}
        />
        {formError ? <FormError className="mt-4">{formError}</FormError> : null}
        <SubmitButton pending={isSubmitting} pendingLabel="Creating account…" disabled={googlePending} className="mt-5">
          Create account
        </SubmitButton>
      </form>
    </div>
  );
}
