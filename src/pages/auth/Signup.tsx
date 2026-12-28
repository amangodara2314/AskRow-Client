import { AuthLayout } from "@/components/auth/AuthLayout";
import { SignupForm } from "@/components/auth/SignupForm";
import { Switch } from "@/components/auth/Switch";

export const Signup = () => (
  <AuthLayout
    title="Create your AskRow account"
    subtitle="Get started with a smarter way to explore your databases."
  >
    <SignupForm />
    <Switch text="Already have an account?" to="/login" label="Sign in" />
  </AuthLayout>
);
