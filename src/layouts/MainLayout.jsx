import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import TopAppBar from "../components/layout/TopAppBar";
import Footer from "../components/layout/Footer";
import { useApp } from "../context/AppContext";

const MainLayout = () => {
  const { toasts, removeToast } = useApp();

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Side Navigation Shell */}
      <Sidebar />
      
      {/* Main Content Shell */}
      <main className="ml-64 flex-1 flex flex-col min-h-screen relative">
        <TopAppBar />
        
        {/* Canvas Area */}
        <div className="p-margin-desktop max-w-7xl mx-auto w-full space-y-lg flex-1 flex flex-col">
          <Outlet />
        </div>
        
        <Footer />
      </main>

      {/* Global Toast Alerts (Enhanced UI notifications) */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-sm max-w-sm w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            onClick={() => removeToast(toast.id)}
            className={`p-md rounded-xl shadow-lg flex items-center justify-between cursor-pointer border animate-fade-in transition-all duration-300 hover:scale-[1.02] ${
              toast.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : toast.type === "error"
                ? "bg-red-50 border-red-200 text-red-800"
                : "bg-blue-50 border-blue-200 text-blue-800"
            }`}
          >
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-[20px]">
                {toast.type === "success"
                  ? "check_circle"
                  : toast.type === "error"
                  ? "error"
                  : "info"}
              </span>
              <p className="font-label-md text-label-md leading-snug">{toast.message}</p>
            </div>
            <span className="material-symbols-outlined text-[16px] opacity-50 hover:opacity-100 shrink-0 ml-md">
              close
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainLayout;
