import { Spinner } from "@/components/ui/spinner";
import useAuth from "@/hooks/auth/useAuth";
import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { toast } from "sonner";

export default function AuthenticateLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { isPending, error, isError } = useAuth();

  if (isPending) {
    return (
      <div className="min-h-screen w-full flex justify-between items-center">
        <Spinner />
      </div>
    );
  }

  if (isError) {
    toast.error(error.message);
    return <Navigate replace to={"/login"} />;
  }

  return children;
}
