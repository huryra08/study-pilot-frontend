"use client";

import Logo from "@/assets/svg/Logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { toast } from "@/components/ui/toast";
import { useGetMe, useLogout } from "@/hooks";
import { adminRoutes, studentRoutes } from "@/routes";
import { SidebarItems } from "@/types/sidebar.type";
import { LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data } = useGetMe();
  const user = data?.data;
  const logout = useLogout();

  const isAdmin = user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";
  const routes: SidebarItems = isAdmin ? [...studentRoutes, ...adminRoutes] : studentRoutes;

  const isActive = (url: string) =>
    url === "/dashboard" || url === "/admin" ? pathname === url : pathname === url || pathname.startsWith(`${url}/`);

  const onLogout = () =>
    logout.mutate(undefined, {
      onSettled: () => {
        toast.add({ title: "Logged out", type: "success" });
        router.replace("/login");
      },
    });

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2 px-1 py-1">
          <Logo />
          <span className="text-lg font-semibold tracking-tight">StudyPilot</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {routes.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton render={<Link href={item.url} />} isActive={isActive(item.url)}>
                      {item.icon && <item.icon />}
                      {item.title}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-2 rounded-xl border p-2">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
            {user?.name?.[0]?.toUpperCase() ?? "?"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user?.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onLogout} aria-label="Log out" disabled={logout.isPending}>
            <LogOut />
          </Button>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

export function SidebarThemeToggle() {
  return <ThemeToggle />;
}
