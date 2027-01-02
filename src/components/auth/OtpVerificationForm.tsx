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
import { Field, ServerError, SubmitButton } from "./fields";
import useVerifyEmail from "@/hooks/auth/useVerifyEmail";
import useResendOtp from "@/hooks/auth/useResendOtp";

export function OtpVerificationForm({ email }: { email: string }) {
  const { mutate, isPending, error } = useVerifyEmail();
  const {
    mutateAsync: resendOtp,
    isPending: sending,
    error: resendOtpError,
  } = useResendOtp();
  const [wait, setWait] = useState(0);
  const [notice, setNotice] = useState("");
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

  const submit = form.handleSubmit((values) => {
    mutate(values);
  });

  const resend = async () => {
    setNotice("");
    const data = await resendOtp(email);
    setWait(data.data.retryCooldown);
    setNotice(
      data.message || "Verification code resent. Please check your email.",
    );
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <ServerError message={error?.message || resendOtpError?.message} />
      <Field control={form.control} name="otp" label="">
        {(f) => (
          <InputOTP
            {...f}
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            inputMode="numeric"
            disabled={form.formState.isSubmitting}
            containerClassName="w-full justify-center"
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
      <SubmitButton busy={isPending || sending}>Verify Email</SubmitButton>
      <Button
        type="button"
        variant="ghost"
        className="w-full"
        onClick={resend}
        disabled={isPending || wait > 0}
      >
        {sending
          ? "Sending…"
          : wait
            ? `Resend code in ${wait}s`
            : "Resend code"}
      </Button>
      {notice && (
        <p role="status" className={`text-center text-sm text-primary`}>
          {notice}
        </p>
      )}
    </form>
  );
}
