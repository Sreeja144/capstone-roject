import { useState } from "react";
import {
  LayoutDashboard,
  Car,
  ClipboardList,
  PlusCircle,
  Settings,
  Bell,
  FileText,
  ChevronLeft,
  ChevronRight,
  Shield,
  BarChart3,
  Users,
  LogOut,
} from "lucide-react";

interface NavItem {
  icon: React.ReactNode;
  label: string;
  page: string;
  badge?: number;
}

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navItems: NavItem[] = [
  { icon: <LayoutDashboard size={18} />, label: "Dashboard", page: "dashboard" },
  { icon: <PlusCircle size={18} />, label: "Register Vehicle", page: "register" },
  { icon: <ClipboardList size={18} />, label: "Inspections", page: "inspections" },
  { icon: <FileText size={18} />, label: "Reports", page: "reports" },
  { icon: <Shield size={18} />, label: "Insurance", page: "insurance" },
];

const bottomItems: NavItem[] = [
  { icon: <Bell size={18} />, label: "Notifications", page: "notifications", badge: 3 },
  { icon: <Settings size={18} />, label: "Settings", page: "settings" },
];

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      style={{
        width: collapsed ? "64px" : "240px",
        minWidth: collapsed ? "64px" : "240px",
        background: "#0a0a0a",
        transition: "width 0.2s ease, min-width 0.2s ease",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "relative",
        borderRight: "1px solid #1e1e1e",
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: collapsed ? "20px 0" : "20px 20px",
          borderBottom: "1px solid #1e1e1e",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          justifyContent: collapsed ? "center" : "flex-start",
          minHeight: "64px",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            background: "#f5c518",
            borderRadius: "6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Car size={18} color="#0a0a0a" />
        </div>
        {!collapsed && (
          <div>
            <div style={{ color: "#ffffff", fontSize: "14px", fontWeight: 600, lineHeight: 1.2 }}>
              AutoReg
            </div>
            <div style={{ color: "#666660", fontSize: "10px", letterSpacing: "0.05em" }}>
              VEHICLE REGISTRY
            </div>
          </div>
        )}
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        style={{
          position: "absolute",
          right: "-12px",
          top: "76px",
          width: "24px",
          height: "24px",
          background: "#f5c518",
          border: "none",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 10,
          color: "#0a0a0a",
        }}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Nav section label */}
      {!collapsed && (
        <div
          style={{
            padding: "16px 20px 8px",
            color: "#444440",
            fontSize: "10px",
            letterSpacing: "0.08em",
            fontWeight: 600,
          }}
        >
          MAIN MENU
        </div>
      )}

      {/* Nav items */}
      <nav style={{ flex: 1, padding: collapsed ? "12px 0" : "0", overflowY: "auto" }}>
        {navItems.map((item) => {
          const active = currentPage === item.page;
          return (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              title={collapsed ? item.label : undefined}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: collapsed ? "12px 0" : "10px 20px",
                justifyContent: collapsed ? "center" : "flex-start",
                background: active ? "#1a1a1a" : "transparent",
                border: "none",
                cursor: "pointer",
                color: active ? "#f5c518" : "#888882",
                borderLeft: active ? "3px solid #f5c518" : "3px solid transparent",
                transition: "all 0.15s ease",
                fontSize: "13px",
                fontWeight: active ? 500 : 400,
                textAlign: "left",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLButtonElement).style.color = "#cccccc";
                  (e.currentTarget as HTMLButtonElement).style.background = "#141414";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLButtonElement).style.color = "#888882";
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                }
              }}
            >
              <span style={{ flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
              {!collapsed && item.badge && (
                <span
                  style={{
                    marginLeft: "auto",
                    background: "#f5c518",
                    color: "#0a0a0a",
                    fontSize: "10px",
                    fontWeight: 700,
                    borderRadius: "10px",
                    padding: "1px 6px",
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {!collapsed && (
          <div
            style={{
              padding: "16px 20px 8px",
              color: "#444440",
              fontSize: "10px",
              letterSpacing: "0.08em",
              fontWeight: 600,
              marginTop: "8px",
            }}
          >
            SYSTEM
          </div>
        )}

        {bottomItems.map((item) => {
          const active = currentPage === item.page;
          return (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              title={collapsed ? item.label : undefined}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: collapsed ? "12px 0" : "10px 20px",
                justifyContent: collapsed ? "center" : "flex-start",
                background: active ? "#1a1a1a" : "transparent",
                border: "none",
                cursor: "pointer",
                color: active ? "#f5c518" : "#888882",
                borderLeft: active ? "3px solid #f5c518" : "3px solid transparent",
                transition: "all 0.15s ease",
                fontSize: "13px",
                fontWeight: active ? 500 : 400,
                textAlign: "left",
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLButtonElement).style.color = "#cccccc";
                  (e.currentTarget as HTMLButtonElement).style.background = "#141414";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLButtonElement).style.color = "#888882";
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                }
              }}
            >
              <span style={{ flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
              {!collapsed && item.badge && (
                <span
                  style={{
                    marginLeft: "auto",
                    background: "#f5c518",
                    color: "#0a0a0a",
                    fontSize: "10px",
                    fontWeight: 700,
                    borderRadius: "10px",
                    padding: "1px 6px",
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User profile */}
      <div
        style={{
          padding: collapsed ? "16px 0" : "16px 20px",
          borderTop: "1px solid #1e1e1e",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          justifyContent: collapsed ? "center" : "flex-start",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: "#f5c518",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#0a0a0a",
            fontSize: "12px",
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          C
        </div>
        {!collapsed && (
          <>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: "#ffffff", fontSize: "12px", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                CUSTOMER
              </div>
              <div style={{ color: "#666660", fontSize: "10px" }}>Details</div>
            </div>
            <button
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: "#666660",
                padding: "4px",
                display: "flex",
                alignItems: "center",
              }}
              title="Logout"
            >
              <LogOut size={14} />
            </button>
          </>
        )}
      </div>
    </aside>
  );
}