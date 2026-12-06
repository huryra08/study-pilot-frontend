import type { SidebarItems } from "@/types/sidebar.type";
import { Activity, BarChart3, Cpu, FileWarning, Users } from "lucide-react";

export const adminRoutes: SidebarItems = [
  {
    title: "Administration",
    items: [
      { title: "Overview", url: "/admin", icon: BarChart3 },
      { title: "Users", url: "/admin/users", icon: Users },
      { title: "Content", url: "/admin/notes", icon: FileWarning },
      { title: "AI Usage & Cost", url: "/admin/ai-usage", icon: Cpu },
      { title: "Activity Log", url: "/admin/activity", icon: Activity },
    ],
  },
];
