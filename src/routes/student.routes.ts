import type { SidebarItems } from "@/types/sidebar.type";
import {
  BookOpen,
  CalendarCheck,
  FileText,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Search,
  Target,
  User,
} from "lucide-react";

export const studentRoutes: SidebarItems = [
  {
    title: "Study",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
      { title: "Subjects", url: "/subjects", icon: BookOpen },
      { title: "Notes", url: "/notes", icon: FileText },
      { title: "Flashcards", url: "/flashcards", icon: Layers },
      { title: "Quizzes", url: "/quizzes", icon: Target },
      { title: "Revision Planner", url: "/revision", icon: CalendarCheck },
      { title: "Chat with Notes", url: "/chat", icon: MessageSquare },
    ],
  },
  {
    title: "Account",
    items: [
      { title: "Search", url: "/search", icon: Search },
      { title: "Profile", url: "/profile", icon: User },
    ],
  },
];
