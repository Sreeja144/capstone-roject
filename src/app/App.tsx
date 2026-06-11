import { useState } from "react";
import { LandingPage } from "./features/auth/LandingPage";
import { LoginPage } from "./features/auth/LoginPage";
import { SignupPage } from "./features/auth/SignupPage";
import { ForgotPasswordPage } from "./features/auth/ForgotPasswordPage";
import { Sidebar } from "./layouts/Sidebar";
import { TopBar } from "./layouts/TopBar";
import { DashboardPage } from "./features/dashboard/DashboardPage";
import { VehicleListPage } from "./features/vehicles/VehicleListPage";
import { RegisterVehiclePage } from "./features/vehicles/RegisterVehiclePage";
import { VehicleDetailPage } from "./features/vehicles/VehicleDetailPage";

type Page = string;

const AUTH_PAGES = new Set(["landing", "login", "signup", "forgot-password"]);

const pageMeta: Record<string, { title: string; breadcrumb: string[] }> = {
  dashboard: { title: "Dashboard", breadcrumb: ["Home"] },
  vehicles: { title: "Vehicle Registry", breadcrumb: ["Home", "Vehicles"] },
  register: { title: "Register Vehicle", breadcrumb: ["Home", "Vehicles", "Register"] },
  detail: { title: "Vehicle Detail", breadcrumb: ["Home", "Vehicles", "Detail"] },
  inspections: { title: "Inspections", breadcrumb: ["Home", "Inspections"] },
  reports: { title: "Reports", breadcrumb: ["Home", "Reports"] },
  analytics: { title: "Analytics", breadcrumb: ["Home", "Analytics"] },
  owners: { title: "Owners", breadcrumb: ["Home", "Owners"] },
  insurance: { title: "Insurance", breadcrumb: ["Home", "Insurance"] },
  notifications: { title: "Notifications", breadcrumb: ["Home", "Notifications"] },
  settings: { title: "Settings", breadcrumb: ["Home", "Settings"] },
};

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div style={{ padding: "24px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            width: "56px",
            height: "56px",
            background: "#f5c518",
            borderRadius: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
            fontSize: "22px",
          }}
        >
          📋
        </div>
        <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0a0a0a", marginBottom: "6px" }}>{title}</h2>
        <p style={{ fontSize: "13px", color: "#888882" }}>This section is coming soon.</p>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | undefined>();

  function handleNavigate(page: string, vehicleId?: string) {
    setCurrentPage(page);
    if (vehicleId) setSelectedVehicleId(vehicleId);
  }

  // Auth pages — full-screen, no sidebar
  if (currentPage === "landing") return <LandingPage onNavigate={handleNavigate} />;
  if (currentPage === "login") return <LoginPage onNavigate={handleNavigate} />;
  if (currentPage === "signup") return <SignupPage onNavigate={handleNavigate} />;
  if (currentPage === "forgot-password") return <ForgotPasswordPage onNavigate={handleNavigate} />;

  // App shell — sidebar + topbar
  const meta = pageMeta[currentPage] ?? { title: currentPage, breadcrumb: ["Home"] };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        background: "#f5f5f0",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <TopBar title={meta.title} breadcrumb={meta.breadcrumb} />

        <main style={{ flex: 1, overflowY: "auto", background: "#f5f5f0" }}>
          {currentPage === "dashboard" && <DashboardPage onNavigate={handleNavigate} />}
          {currentPage === "vehicles" && <VehicleListPage onNavigate={handleNavigate} />}
          {currentPage === "register" && <RegisterVehiclePage onNavigate={handleNavigate} />}
          {currentPage === "detail" && <VehicleDetailPage vehicleId={selectedVehicleId} onNavigate={handleNavigate} />}
          {!["dashboard", "vehicles", "register", "detail"].includes(currentPage) && !AUTH_PAGES.has(currentPage) && (
            <PlaceholderPage title={meta.title} />
          )}
        </main>
      </div>
    </div>
  );
}
