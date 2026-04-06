"use client";

import {
  Package,
  Inbox,
  Users,
  ArrowRightLeft,
  Settings,
  ChevronsLeft,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
  SidebarHeader,
} from "@/components/ui/sidebar";
import Logo from "@/components/logo";

const NAV_ITEMS = [
  { label: "Resources", icon: Package, href: "#" },
  { label: "Inbox", icon: Inbox, href: "#" },
  { label: "Clients", icon: Users, href: "#" },
  { label: "Referrals", icon: ArrowRightLeft, href: "#" },
  { label: "Settings", icon: Settings, href: "#" },
];

export function AppSidebar() {
  const { toggleSidebar, state } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="py-2">
        <Logo collapsed={state === "collapsed"} />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {NAV_ITEMS.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton asChild>
                  <a href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={toggleSidebar}>
              <ChevronsLeft
                className={`transition-transform duration-200 ${state === "collapsed" ? "rotate-180" : ""
                  }`}
              />
              <span>Collapse</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
