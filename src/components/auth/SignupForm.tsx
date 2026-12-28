import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { Input } from "@/components/ui/input";
import {
  registerUserSchema,
  type RegisterUserRequestBody,
} from "@/lib/auth/schemas";
import { authApi, errorMessage } from "@/services/authService";
import {
  Field,
  PasswordInput,
  PasswordRequirements,
  ServerError,
  SubmitButton,
} from "./fields";

export function SignupForm() {
  const navigate = useNavigate();
  const form = useForm<RegisterUserRequestBody>({
    resolver: zodResolver(registerUserSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", password: "" },
  });
  const submit = form.handleSubmit(async (values) => {
    try {
      await authApi.register(values);
      navigate("/verify-email", { state: { email: values.email } });
    } catch (e) {
      form.setError("root", { message: errorMessage(e) });
    }
  });
  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <ServerError message={form.formState.errors.root?.message} />
      <Field control={form.control} name="name" label="Full Name">
        {(f) => <Input {...f} autoComplete="name" placeholder="John Doe" />}
      </Field>
      <Field control={form.control} name="email" label="Email Address">
        {(f) => (
          <Input
            {...f}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
          />
        )}
      </Field>
      <Field
        control={form.control}
        name="password"
        label="Password"
        below={(v) => <PasswordRequirements value={v} />}
      >
        {(f) => (
          <PasswordInput
            {...f}
            autoComplete="new-password"
            placeholder="Create a password"
          />
        )}
      </Field>
      <SubmitButton busy={form.formState.isSubmitting}>
        Create Account
      </SubmitButton>
      <p className="text-center text-xs text-muted-foreground">
        By creating an account, you agree to our{" "}
        <Link to="/terms" className="underline">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link to="/privacy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
