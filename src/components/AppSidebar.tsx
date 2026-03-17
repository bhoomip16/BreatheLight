import { Home, PenTool, BarChart3, Info, LogIn } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Home", url: "/", icon: Home },
  { title: "Analyze Text", url: "/analyze", icon: PenTool },
  { title: "Insights Dashboard", url: "/insights", icon: BarChart3 },
  { title: "About", url: "/about", icon: Info },
  { title: "Sign In", url: "/auth", icon: LogIn },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar collapsible="icon" className="border-r border-white/15 bg-white/10 backdrop-blur-xl">
      <SidebarContent>
        <div className="p-4 mb-2">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-display font-medium text-sm text-foreground/80">BreatheLight</span>
            </div>
          )}
          {collapsed && <div className="w-2 h-2 rounded-full bg-primary animate-pulse mx-auto" />}
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="micro-label px-4">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="hover:bg-white/10 rounded-lg transition-colors"
                      activeClassName="bg-white/15 text-primary font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span className="text-sm">{item.title}</span>}
                    </NavLink>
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
