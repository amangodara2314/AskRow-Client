import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import { Login } from "./pages/auth/Login";
import { Signup } from "./pages/auth/Signup";
import { VerifyEmailPage } from "./pages/auth/VerifyEmail";

export default function AppRouter() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/signup",
      element: <Signup />,
    },
    {
      path: "/verify-email",
      element: <VerifyEmailPage />,
    },
  ]);
  return <RouterProvider router={routes} />;
}
