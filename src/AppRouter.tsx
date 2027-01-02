import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import { Login } from "./pages/auth/Login";
import { Signup } from "./pages/auth/Signup";
import { VerifyEmailPage } from "./pages/auth/VerifyEmail";
import { DashboardLayout } from "./layouts/DashboardLayout";
import Chat from "./pages/dashboard/Chat";
import Databases from "./pages/dashboard/Databases";
import Settings from "./pages/dashboard/Settings";
import History from "./pages/dashboard/History";
import AuthenticateLayout from "./layouts/AuthenticateLayout";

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
    {
      path: "/dashboard",
      element: (
        <AuthenticateLayout>
          <DashboardLayout />
        </AuthenticateLayout>
      ),
      children: [
        {
          index: true,
          element: <Chat />,
        },
        {
          path: "databases",
          element: <Databases />,
        },
        {
          path: "history",
          element: <History />,
        },
        {
          path: "settings",
          element: <Settings />,
        },
      ],
    },
  ]);
  return <RouterProvider router={routes} />;
}
