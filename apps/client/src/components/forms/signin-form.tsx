import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";
import { signinFormSchema, type SigninSchemaType } from "@/lib/auth-schema";
import { signIn } from "@/lib/auth-client";
import { FormError, GoogleButton, OrDivider, PasswordField, SubmitButton, TextField } from "@/components/auth/fields";

const NETWORK_ERROR = "We couldn’t reach the server. Check your connection and try again.";

function signinErrorMessage(error: { code?: string; message?: string }) {
  if (error.code === "INVALID_EMAIL_OR_PASSWORD") return "That email and password don’t match. Try again.";
  return error.message || "Something went wrong. Try again.";
}

export default function SigninForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SigninSchemaType>({
    resolver: zodResolver(signinFormSchema),
    defaultValues: { email: "", password: "" },
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [googlePending, setGooglePending] = useState(false);
  const busy = isSubmitting || googlePending;

  async function onSubmit(data: SigninSchemaType) {
    setFormError(null);
    try {
      const res = await signIn.email(data);
      if (res.error) {
        setFormError(signinErrorMessage(res.error));
        return;
      }
      navigate({ to: "/chat" });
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
      // On success the browser leaves for Google, so only failures come back here.
      if (res?.error) {
        setFormError(res.error.message || "Google sign-in didn’t work. Try again.");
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
          id="signin-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          error={errors.email?.message}
          disabled={busy}
          {...register("email")}
        />
        <PasswordField
          id="signin-password"
          label="Password"
          autoComplete="current-password"
          placeholder="Your password"
          className="mt-4"
          error={errors.password?.message}
          disabled={busy}
          {...register("password")}
        />
        {formError ? <FormError className="mt-4">{formError}</FormError> : null}
        <SubmitButton pending={isSubmitting} pendingLabel="Logging in…" disabled={googlePending} className="mt-5">
          Log in
        </SubmitButton>
      </form>
    </div>
  );
}
