import { Car, Clock, CheckCircle, AlertTriangle, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { mockVehicles } from "../../data/mockVehicles";
import type { VehicleStatus } from "../../types/vehicle";

const statusColors: Record<VehicleStatus, { bg: string; text: string; dot: string }> = {
  active: { bg: "#d1fae5", text: "#065f46", dot: "#10b981" },
  inactive: { bg: "#f3f4f6", text: "#6b7280", dot: "#9ca3af" },
  maintenance: { bg: "#fff7ed", text: "#c2410c", dot: "#f97316" },
  pending: { bg: "#fef9c3", text: "#854d0e", dot: "#f5c518" },
};

interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  change?: number;
  accent?: boolean;
}

function StatCard({ label, value, icon, change, accent }: StatCardProps) {
  return (
    <div
      style={{
        background: accent ? "#0a0a0a" : "#ffffff",
        borderRadius: "12px",
        padding: "20px",
        border: accent ? "none" : "1px solid rgba(0,0,0,0.06)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        boxShadow: accent ? "0 4px 20px rgba(245,197,24,0.15)" : "0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ color: accent ? "#888882" : "#888882", fontSize: "12px", fontWeight: 500 }}>
          {label}
        </span>
        <div
          style={{
            width: "36px",
            height: "36px",
            background: accent ? "#1a1a1a" : "#f5f5f0",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: accent ? "#f5c518" : "#0a0a0a",
          }}
        >
          {icon}
        </div>
      </div>
      <div style={{ color: accent ? "#f5c518" : "#0a0a0a", fontSize: "28px", fontWeight: 700, lineHeight: 1 }}>
        {value}
      </div>
      {change !== undefined && (
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          {change >= 0 ? (
            <ArrowUpRight size={14} color="#10b981" />
          ) : (
            <ArrowDownRight size={14} color="#ef4444" />
          )}
          <span style={{ fontSize: "11px", color: change >= 0 ? "#10b981" : "#ef4444", fontWeight: 500 }}>
            {Math.abs(change)}% from last month
          </span>
        </div>
      )}
    </div>
  );
}

interface DashboardPageProps {
  onNavigate: (page: string) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const total = mockVehicles.length;
  const active = mockVehicles.filter((v) => v.status === "active").length;
  const pending = mockVehicles.filter((v) => v.status === "pending").length;
  const maintenance = mockVehicles.filter((v) => v.status === "maintenance").length;

  return (
    <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "24px" }}>

      {/* Welcome banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
          borderRadius: "16px",
          padding: "28px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", right: "32px", top: "-20px", width: "120px", height: "120px", background: "#f5c518", borderRadius: "50%", opacity: 0.06 }} />
        <div style={{ position: "absolute", right: "80px", bottom: "-30px", width: "80px", height: "80px", background: "#f5c518", borderRadius: "50%", opacity: 0.08 }} />
        <div>
          <p style={{ color: "#888882", fontSize: "12px", marginBottom: "6px", letterSpacing: "0.06em" }}>
            GOOD MORNING
          </p>
          <h2 style={{ color: "#ffffff", fontSize: "22px", fontWeight: 700, marginBottom: "8px" }}>
            Vehicle Management Dashboard
          </h2>
          <p style={{ color: "#666660", fontSize: "13px" }}>
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        <button
          onClick={() => onNavigate("register")}
          style={{
            background: "#f5c518",
            color: "#0a0a0a",
            border: "none",
            borderRadius: "10px",
            padding: "12px 24px",
            fontSize: "13px",
            fontWeight: 700,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            whiteSpace: "nowrap",
          }}
        >
          <Car size={16} />
          Register New Vehicle
        </button>
      </div>

      {/* Stats grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
        <StatCard label="Total Vehicles" value={total} icon={<Car size={18} />} change={12}  />
        <StatCard label="Active Vehicles" value={active} icon={<CheckCircle size={18} />} change={8} />
        <StatCard label="Pending Review" value={pending} icon={<Clock size={18} />} change={-3} />
        <StatCard label="In Maintenance" value={maintenance} icon={<AlertTriangle size={18} />} change={5} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "20px" }}>
        {/* Recent Registrations table */}
        <div
          style={{
            background: "#ffffff",
            borderRadius: "12px",
            border: "1px solid rgba(0,0,0,0.06)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "16px 20px",
              borderBottom: "1px solid rgba(0,0,0,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: 600, color: "#0a0a0a" }}>Recent Registrations</h3>
              <p style={{ fontSize: "11px", color: "#888882", marginTop: "2px" }}>Latest vehicle entries</p>
            </div>
            <button
              onClick={() => onNavigate("vehicles")}
              style={{
                background: "#f5f5f0",
                border: "none",
                borderRadius: "6px",
                padding: "6px 12px",
                fontSize: "11px",
                fontWeight: 500,
                color: "#0a0a0a",
                cursor: "pointer",
              }}
            >
              View All
            </button>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#fafafa" }}>
                {["Vehicle", "Owner", "License Plate", "Status", "Registered"].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "10px 20px",
                      textAlign: "left",
                      fontSize: "11px",
                      fontWeight: 600,
                      color: "#888882",
                      letterSpacing: "0.04em",
                      borderBottom: "1px solid rgba(0,0,0,0.06)",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockVehicles.map((v, i) => {
                const sc = statusColors[v.status];
                return (
                  <tr
                    key={v.id}
                    style={{
                      borderBottom: i < mockVehicles.length - 1 ? "1px solid rgba(0,0,0,0.04)" : "none",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#fafafa")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    onClick={() => onNavigate("vehicles")}
                  >
                    <td style={{ padding: "12px 20px" }}>
                      <div style={{ fontSize: "13px", fontWeight: 500, color: "#0a0a0a" }}>
                        {v.year} {v.make} {v.model}
                      </div>
                      <div style={{ fontSize: "11px", color: "#888882" }}>{v.registrationNumber}</div>
                    </td>
                    <td style={{ padding: "12px 20px", fontSize: "12px", color: "#444440" }}>{v.ownerName}</td>
                    <td style={{ padding: "12px 20px" }}>
                      <code style={{ fontSize: "12px", background: "#f5f5f0", padding: "2px 6px", borderRadius: "4px", color: "#0a0a0a" }}>
                        {v.licenseplate}
                      </code>
                    </td>
                    <td style={{ padding: "12px 20px" }}>
                      <span
                        style={{
                          background: sc.bg,
                          color: sc.text,
                          fontSize: "10px",
                          fontWeight: 600,
                          padding: "3px 8px",
                          borderRadius: "10px",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          textTransform: "capitalize",
                        }}
                      >
                        <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: sc.dot }} />
                        {v.status}
                      </span>
                    </td>
                    <td style={{ padding: "12px 20px", fontSize: "12px", color: "#888882" }}>
                      {new Date(v.registrationDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Quick actions + status breakdown */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Quick actions */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: "12px",
              border: "1px solid rgba(0,0,0,0.06)",
              padding: "16px 20px",
            }}
          >
            <h3 style={{ fontSize: "13px", fontWeight: 600, color: "#0a0a0a", marginBottom: "12px" }}>Quick Actions</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                { label: "Register New Vehicle", page: "register", primary: true },
                { label: "View Vehicle Registry", page: "vehicles", primary: false },
                { label: "Generate Report", page: "reports", primary: false },
              ].map((a) => (
                <button
                  key={a.label}
                  onClick={() => onNavigate(a.page)}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    background: a.primary ? "#f5c518" : "#f5f5f0",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: a.primary ? "#0a0a0a" : "#444440",
                    textAlign: "left",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <Car size={13} />
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          {/* Fleet status breakdown */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: "12px",
              border: "1px solid rgba(0,0,0,0.06)",
              padding: "16px 20px",
              flex: 1,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "14px" }}>
              <TrendingUp size={14} color="#f5c518" />
              <h3 style={{ fontSize: "13px", fontWeight: 600, color: "#0a0a0a" }}>Fleet Status</h3>
            </div>
            {(
              [
                { label: "Active", count: active, color: "#10b981" },
                { label: "Pending", count: pending, color: "#f5c518" },
                { label: "Maintenance", count: maintenance, color: "#f97316" },
                { label: "Inactive", count: total - active - pending - maintenance, color: "#9ca3af" },
              ] as { label: string; count: number; color: string }[]
            ).map((s) => (
              <div key={s.label} style={{ marginBottom: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span style={{ fontSize: "11px", color: "#444440" }}>{s.label}</span>
                  <span style={{ fontSize: "11px", fontWeight: 600, color: "#0a0a0a" }}>
                    {s.count}/{total}
                  </span>
                </div>
                <div style={{ background: "#f5f5f0", borderRadius: "4px", height: "6px", overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${(s.count / total) * 100}%`,
                      background: s.color,
                      borderRadius: "4px",
                      transition: "width 0.5s ease",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
