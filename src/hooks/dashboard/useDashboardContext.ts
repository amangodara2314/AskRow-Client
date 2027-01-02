import { useOutletContext } from "react-router";
import type { DashboardOutletContext } from "@/types/dashboard.types";

export const useDashboardContext = () =>
  useOutletContext<DashboardOutletContext>();
