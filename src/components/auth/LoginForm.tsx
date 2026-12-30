import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { Input } from "@/components/ui/input";
import { loginUserSchema, type LoginUserRequestBody } from "@/lib/auth/schemas";
import { Field, PasswordInput, ServerError, SubmitButton } from "./fields";
import useLogin from "@/hooks/auth/useLogin";

export function LoginForm() {
  const { mutate, isPending, error } = useLogin();
  const form = useForm<LoginUserRequestBody>({
    resolver: zodResolver(loginUserSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });
  const submit = form.handleSubmit((values) => {
    mutate(values);
  });
  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <ServerError message={error?.message} />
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
      <SubmitButton busy={isPending}>Log In</SubmitButton>
    </form>
  );
}
