import { AuthLayout } from "@/components/auth/AuthLayout";
import { LoginForm } from "@/components/auth/LoginForm";
import { Switch } from "@/components/auth/Switch";

export const Login = () => (
  <AuthLayout
    title="Welcome back"
    subtitle="Sign in to continue exploring your data with AskRow."
  >
    <LoginForm />
    <Switch
      text="Don’t have an account?"
      to="/signup"
      label="Create an account"
    />
  </AuthLayout>
);
