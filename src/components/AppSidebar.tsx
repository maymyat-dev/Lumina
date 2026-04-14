import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

import {
  LayoutDashboard,
  CheckSquare,
  BarChart2,
  Users,
  FolderKanban,
} from "lucide-react";
import { NavLink } from "react-router";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "Projects", icon: FolderKanban, path: "/projects" },
  { name: "Tasks", icon: CheckSquare, path: "/tasks" },
  { name: "Analytics", icon: BarChart2, path: "/analytics" },
  { name: "Team", icon: Users, path: "/team" },
];

function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <h1 className="text-lg font-semibold tracking-wide">Lumina</h1>
      </SidebarHeader>

      <SidebarContent className="flex-1 px-3 py-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `flex w-full items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                            isActive
                              ? "text-indigo-900 hover:bg-white shadow-md"
                              : "text-slate-400 hover:bg-slate-900 hover:text-white"
                          }`
                        }
                      >
                        <Icon size={20} />
                        <span className="text-sm font-medium text-slate-900">{item.name}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

export default AppSidebar;
