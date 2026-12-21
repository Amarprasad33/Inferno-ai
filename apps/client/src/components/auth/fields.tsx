import { useState, type ComponentProps, type ReactNode } from "react";
import { AlertCircle, Eye, EyeOff, LoaderIcon } from "lucide-react";
import { GoogleIcon } from "@/icons";
import { cn } from "@/lib/utils";
import { btnPrimary, focusRing, pressable } from "@/components/landing/styles";

const inputClass = cn(
  "h-10 w-full rounded-[4px] border border-inf-line-2 bg-inf-raised px-3 text-sm text-inf-fg outline-none",
  "placeholder:text-[#808080] transition-[border-color,box-shadow] duration-150 motion-reduce:transition-none",
  "focus:border-white/[0.34] focus:shadow-[0_0_0_3px_rgba(255,255,255,0.08)]",
  "aria-[invalid=true]:border-[#e5484d] aria-[invalid=true]:focus:shadow-[0_0_0_3px_rgba(229,72,77,0.25)]",
  "disabled:opacity-60"
);

type FieldProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  /** Mark the field invalid without a message under it (the reason is shown elsewhere, e.g. a form error) */
  invalid?: boolean;
  /** Extra content on the label row, e.g. a "Forgot password?" link */
  labelAside?: ReactNode;
};

function FieldShell({
  id,
  label,
  error,
  hint,
  labelAside,
  className,
  children,
}: Pick<FieldProps, "id" | "label" | "error" | "hint" | "labelAside" | "className"> & { children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-[13px] leading-4 text-neutral-300">
          {label}
        </label>
        {labelAside}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs leading-4 text-[#f5b5b7]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs leading-4 text-inf-fg-3">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

export function TextField({ id, label, error, hint, invalid, labelAside, className, ...input }: FieldProps) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} labelAside={labelAside} className={className}>
      <input
        id={id}
        aria-invalid={error || invalid ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={inputClass}
        {...input}
      />
    </FieldShell>
  );
}

export function PasswordField({ id, label, error, hint, invalid, labelAside, className, ...input }: FieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} labelAside={labelAside} className={className}>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          aria-invalid={error || invalid ? true : undefined}
          aria-describedby={describedBy(id, error, hint)}
          className={cn(inputClass, "pr-11")}
          {...input}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className={cn(
            "absolute right-px top-px flex h-[38px] w-10 items-center justify-center rounded-[3px] text-inf-fg-3 hover:text-neutral-200",
            focusRing
          )}
        >
          {visible ? <EyeOff className="size-4" strokeWidth={1.75} /> : <Eye className="size-4" strokeWidth={1.75} />}
        </button>
      </div>
    </FieldShell>
  );
}

/** A form-level problem (wrong password, existing account, network). Announced politely to screen readers. */
export function FormError({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      aria-live="polite"
      className={cn(
        "flex items-start gap-2 rounded-[4px] border border-[rgba(229,72,77,0.35)] bg-[rgba(229,72,77,0.08)] px-3 py-2.5 text-[13px] leading-[1.45] text-[#f5b5b7]",
        className
      )}
    >
      <AlertCircle aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" strokeWidth={2} />
      <span>{children}</span>
    </p>
  );
}

export function Spinner({ className }: { className?: string }) {
  return (
    <LoaderIcon
      aria-hidden="true"
      className={cn("size-3.5 animate-spin [animation-duration:700ms] motion-reduce:[animation-duration:1600ms]", className)}
    />
  );
}

export function SubmitButton({
  pending,
  pendingLabel,
  children,
  className,
  disabled,
}: {
  pending: boolean;
  pendingLabel: string;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={disabled || pending}
      className={cn(btnPrimary(), "w-full disabled:cursor-default disabled:opacity-75", className)}
    >
      {pending ? (
        <>
          <Spinner />
          {pendingLabel}
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function GoogleButton({ onClick, pending, disabled }: { onClick: () => void; pending: boolean; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || pending}
      className={cn(
        "inline-flex h-10 w-full items-center justify-center gap-2.5 rounded-[4px] border border-[#333] bg-[#161616] text-sm text-neutral-200 hover:border-[#5a5a5a] hover:bg-[#1c1c1c] disabled:cursor-default disabled:opacity-50",
        pressable,
        focusRing
      )}
    >
      {pending ? <Spinner /> : <GoogleIcon aria-hidden="true" className="size-[18px]" />}
      Continue with Google
    </button>
  );
}

export function OrDivider() {
  return (
    <div aria-hidden="true" className="my-5 flex items-center gap-3 font-geist-mono text-[11px] leading-4 text-inf-fg-3">
      <span className="h-px flex-1 bg-inf-line" />
      or
      <span className="h-px flex-1 bg-inf-line" />
    </div>
  );
}
