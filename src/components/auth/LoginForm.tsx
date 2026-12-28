import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { Input } from "@/components/ui/input";
import { loginUserSchema, type LoginUserRequestBody } from "@/lib/auth/schemas";
import { AFTER_AUTH_PATH, authApi, errorMessage } from "@/services/authService";
import { Field, PasswordInput, ServerError, SubmitButton } from "./fields";

export function LoginForm() {
  const navigate = useNavigate();
  const form = useForm<LoginUserRequestBody>({
    resolver: zodResolver(loginUserSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });
  const submit = form.handleSubmit(async (values) => {
    try {
      await authApi.login(values);
      navigate(AFTER_AUTH_PATH, { replace: true });
    } catch (e) {
      form.setError("root", { message: errorMessage(e) });
    }
  });
  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <ServerError message={form.formState.errors.root?.message} />
      <Field control={form.control} name="email" label="Email">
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
        action={
          <Link
            to="/forgot-password"
            className="text-muted-foreground hover:text-foreground"
          >
            Forgot password?
          </Link>
        }
      >
        {(f) => (
          <PasswordInput
            {...f}
            autoComplete="current-password"
            placeholder="Enter your password"
          />
        )}
      </Field>
      <SubmitButton busy={form.formState.isSubmitting}>Sign In</SubmitButton>
    </form>
  );
}
