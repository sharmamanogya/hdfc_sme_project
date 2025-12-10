import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  PlusCircle,
  FileText,
  Briefcase,
  HelpCircle,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: PlusCircle, label: "Apply for New Loan", path: "/sme-loan" ,disabled: true},
  // { icon: FileText, label: "My Applications", path: "/applications" ,disabled: true},
  { icon: Briefcase, label: "SME Loan", path: "/sme-loan" },
  { icon: HelpCircle, label: "Support", path: "/support",disabled: true },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-60 min-h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">H</span>
          </div>
          <div>
            <h1 className="font-bold text-foreground">HDFC Bank</h1>
            <p className="text-xs text-muted-foreground">SME Loans</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
            <span className="text-orange-600 font-medium">AJ</span>
          </div>
          <div>
            <p className="font-medium text-sm text-foreground">Alex Johnson</p>
            <p className="text-xs text-muted-foreground">alex.j@example.com</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {/* <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path + item.label}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "sidebar-item",
                (isActive || (item.path === "/sme-loan" && location.pathname.includes("sme"))) &&
                  "sidebar-item-active"
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm">{item.label}</span>
          </NavLink>
        ))} */}

      <nav className="flex-1 p-4 space-y-1">
        {/* {menuItems.map((item) => {
          const isDisabled = item.disabled;

          return (
            <NavLink
              key={item.path + item.label}
              to={isDisabled ? "#" : item.path}
              onClick={(e) => isDisabled && e.preventDefault()}
              className={({ isActive }) =>
                cn(
                  "sidebar-item",
                  (isActive ||
                    (item.path === "/sme-loan" &&
                      location.pathname.includes("sme"))) &&
                    "sidebar-item-active",
                  isDisabled &&
                    "text[#b4c4f5] cursor-not-allowed pointer-events-none"
                )
              }
            >
              <item.icon size={20} />
              {item.label}
            </NavLink>
          );
        })} */}




      {menuItems.map((item) => {
  const isDisabled = item.disabled;

  return (
    <NavLink
      key={item.path + item.label}
      to={isDisabled ? "#" : item.path}
      onClick={(e) => isDisabled && e.preventDefault()}
      className={({ isActive }) =>
        cn(
          "sidebar-item flex items-center gap-3 rounded-xl px-4 py-3 transition",
          (isActive || (item.path === "/sme-loan" && location.pathname.includes("sme"))) &&
            "sidebar-item-active",
          isDisabled && "cursor-not-allowed pointer-events-none text-[#bfc8e6] bg-transparent"
          
        )
      }
    >
      <item.icon size={22} className={isDisabled ? "text-[#bfc8e6]" : ""} />
      {item.label}
    </NavLink>
  );
})}



      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-sidebar-border space-y-1">
        <NavLink to="/settings" className="sidebar-item pointer-events-none text-[#bfc8e6]" >
          <Settings className="w-5 h-5 "  />
          <span className="text-sm">Settings</span>
        </NavLink>
        <button className="w-full hdfc-btn-primary pointer-events-none mt-4">Contact Us</button>
      </div>
    </aside>
  );
}
