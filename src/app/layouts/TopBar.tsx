import { Bell, Search, ChevronRight } from "lucide-react";

interface TopBarProps {
  title: string;
  breadcrumb?: string[];
}

export function TopBar({ title, breadcrumb }: TopBarProps) {
  return (
    <header
      style={{
        height: "64px",
        background: "#ffffff",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        gap: "16px",
        position: "sticky",
        top: 0,
        zIndex: 5,
      }}
    >
      <div style={{ flex: 1 }}>
        {breadcrumb && breadcrumb.length > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "2px" }}>
            {breadcrumb.map((crumb, i) => (
              <span key={crumb} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ color: "#888882", fontSize: "11px" }}>{crumb}</span>
                {i < breadcrumb.length - 1 && <ChevronRight size={10} color="#888882" />}
              </span>
            ))}
          </div>
        )}
        <h1
          style={{
            fontSize: "16px",
            fontWeight: 600,
            color: "#0a0a0a",
            lineHeight: 1,
          }}
        >
          {title}
        </h1>
      </div>

      {/* Search */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "#f5f5f0",
          border: "1px solid rgba(0,0,0,0.08)",
          borderRadius: "8px",
          padding: "6px 12px",
          width: "220px",
        }}
      >
        <Search size={14} color="#888882" />
        <input
          type="text"
          placeholder="Search..."
          style={{
            background: "transparent",
            border: "none",
            outline: "none",
            fontSize: "13px",
            color: "#0a0a0a",
            width: "100%",
          }}
        />
      </div>

      {/* Notification bell */}
      <button
        style={{
          position: "relative",
          background: "#f5f5f0",
          border: "1px solid rgba(0,0,0,0.08)",
          borderRadius: "8px",
          width: "36px",
          height: "36px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: "#0a0a0a",
        }}
      >
        <Bell size={16} />
        <span
          style={{
            position: "absolute",
            top: "6px",
            right: "6px",
            width: "8px",
            height: "8px",
            background: "#f5c518",
            borderRadius: "50%",
            border: "2px solid white",
          }}
        />
      </button>

      {/* Date */}
      <div
        style={{
          padding: "6px 12px",
          background: "#0a0a0a",
          borderRadius: "8px",
          color: "#f5c518",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "0.04em",
          whiteSpace: "nowrap",
        }}
      >
        {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })}
      </div>
    </header>
  );
}
