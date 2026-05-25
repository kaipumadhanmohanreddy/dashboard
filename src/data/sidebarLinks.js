import {
  LayoutDashboard,
  CheckSquare,
  StickyNote,
  BarChart3,
  Settings,
} from "lucide-react";

export const sidebarLinks = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Tasks",
    path: "/tasks",
    icon: CheckSquare,
  },
  {
    title: "Notes",
    path: "/notes",
    icon: StickyNote,
  },
  {
    title: "Analytics",
    path: "/analytics",
    icon: BarChart3,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: Settings,
  },
];