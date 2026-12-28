import * as z from "zod";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { OtpVerificationForm } from "@/components/auth/OtpVerificationForm";
import { Navigate, useLocation } from "react-router";
import { Switch } from "@/components/auth/Switch";

export function VerifyEmailPage() {
  const result = z.object({ email: z.email() }).safeParse(useLocation().state);
  if (!result.success) return <Navigate to="/signup" replace />;
  const { email } = result.data;
  return (
    <AuthLayout
      title="Verify your email"
      subtitle={
        <>
          We’ve sent a 6-digit verification code to{" "}
          <strong className="break-all text-foreground">{email}</strong>. Enter
          it below to verify your account.
        </>
      }
    >
      <OtpVerificationForm key={email} email={email} />
      <Switch
        text="Wrong email address?"
        to="/signup"
        label="Go back to signup"
      />
    </AuthLayout>
  );
}
