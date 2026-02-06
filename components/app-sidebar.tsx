"use client";

import {
  Calendar,
  Home,
  Inbox,
  LayoutDashboard,
  UserCircle,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Calendar", url: "/calendar", icon: Calendar },
  { title: "Bookings", url: "/bookings", icon: Inbox },
  { title: "Units & Properties", url: "/units", icon: Home },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="border-r border-zinc-800">
      <SidebarHeader
        className={`transition-all duration-300 ${isCollapsed ? "p-2" : "p-4"}`}
      >
        {isCollapsed ? (
          <div className="flex justify-center w-full py-2">
            <UserCircle className="w-6 h-6 text-zinc-400" />
          </div>
        ) : (
          <div className="flex items-center gap-3 px-3 py-3 bg-zinc-900 rounded-lg border border-zinc-800 shadow-xl">
            <div className="flex-shrink-0">
              <UserCircle className="w-8 h-8 text-blue-500" />
            </div>
            <div className="flex flex-col overflow-hidden text-left">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider leading-none">
                Welcome
              </span>
              <span className="text-sm font-bold text-zinc-100 truncate mt-1">
                KOSTAS
              </span>
            </div>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-4">
            {!isCollapsed && "Main Menu"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <a
                      href={item.url}
                      className="flex items-center gap-3 py-6 px-4 group transition-all duration-200"
                    >
                      <item.icon className="w-5 h-5 text-zinc-400 group-hover:text-blue-400 transition-all" />
                      <span className="font-semibold text-zinc-300 group-hover:text-white">
                        {item.title}
                      </span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
