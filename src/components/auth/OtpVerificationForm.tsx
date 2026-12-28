import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { verifyOtpSchema, type VerifyOtpRequestBody } from "@/lib/auth/schemas";
import {
  AFTER_AUTH_PATH,
  RESEND_COOLDOWN_SECONDS,
  authApi,
  errorMessage,
} from "@/services/authService";
import { Field, ServerError, SubmitButton } from "./fields";

export function OtpVerificationForm({ email }: { email: string }) {
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [wait, setWait] = useState(0);
  const [notice, setNotice] = useState<{ ok: boolean; text: string }>();
  const form = useForm<VerifyOtpRequestBody>({
    resolver: zodResolver(verifyOtpSchema),
    mode: "onSubmit",
    defaultValues: { email, otp: "" },
  });

  useEffect(() => {
    if (!wait) return;
    const t = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(
      () => navigate(AFTER_AUTH_PATH, { replace: true }),
      1200,
    );
    return () => clearTimeout(t);
  }, [done, navigate]);

  const submit = form.handleSubmit(async (values) => {
    try {
      await authApi.verifyOtp(values);
      setDone(true);
    } catch (e) {
      form.setError("root", { message: errorMessage(e) });
    }
  });
  const resend = async () => {
    setSending(true);
    setNotice(undefined);
    try {
      await authApi.resendOtp(email);
      form.reset();
      setWait(RESEND_COOLDOWN_SECONDS);
      setNotice({ ok: true, text: "A new code is on its way." });
    } catch (e) {
      setNotice({ ok: false, text: errorMessage(e) });
    } finally {
      setSending(false);
    }
  };

  if (done)
    return (
      <p
        role="status"
        className="flex items-center gap-2 motion-safe:animate-in motion-safe:zoom-in-95"
      >
        <CheckCircle2 className="text-primary" />
        Email verified. Redirecting…
      </p>
    );
  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <ServerError message={form.formState.errors.root?.message} />
      <Field control={form.control} name="otp" label="Verification code">
        {(f) => (
          <InputOTP
            {...f}
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            inputMode="numeric"
            disabled={form.formState.isSubmitting}
          >
            <InputOTPGroup>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <InputOTPSlot
                  key={i}
                  index={i}
                  className="size-11 sm:size-12"
                />
              ))}
            </InputOTPGroup>
          </InputOTP>
        )}
      </Field>
      <SubmitButton busy={form.formState.isSubmitting}>
        Verify Email
      </SubmitButton>
      <Button
        type="button"
        variant="ghost"
        className="w-full"
        onClick={resend}
        disabled={sending || wait > 0}
      >
        {sending
          ? "Sending…"
          : wait
            ? `Resend code in ${wait}s`
            : "Resend code"}
      </Button>
      {notice && (
        <p
          role="status"
          className={`text-center text-sm ${notice.ok ? "text-primary" : "text-destructive"}`}
        >
          {notice.text}
        </p>
      )}
    </form>
  );
}
