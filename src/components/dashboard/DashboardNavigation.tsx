import { Database, History, MessageSquare, Settings } from "lucide-react";
import { NavLink } from "react-router";
import { dashboardItemClassName } from "@/utils/dashboard-classes";

const items = [
  ["/dashboard/", "Chat", MessageSquare],
  ["/dashboard/databases", "Databases", Database],
  ["/dashboard/history", "Query History", History],
  ["/dashboard/settings", "Settings", Settings],
] as const;

export function DashboardNavigation({
  onNavigate,
}: {
  onNavigate: () => void;
}) {
  return (
    <nav aria-label="Dashboard" className="space-y-1">
      {items.map(([to, label, Icon]) => (
        <NavLink
          key={to}
          to={to}
          end
          onClick={onNavigate}
          className={({ isActive }) => dashboardItemClassName(isActive)}
        >
          <Icon className="size-4" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
