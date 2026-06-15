import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: "dashboard" },
    { name: "Assessments", path: "/assessments", icon: "assignment" },
    { name: "Reports", path: "/reports", icon: "description" },
    { name: "Analytics", path: "/analytics", icon: "analytics" },
    { name: "Profile", path: "/profile", icon: "person" }
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container-lowest border-r border-outline-variant/20 shadow-sm flex flex-col py-lg z-50">
      <div className="px-lg mb-3xl">
        <h1 className="font-title-lg text-title-lg font-bold text-primary">NeuroLearn</h1>
        <p className="font-label-sm text-label-sm text-on-surface-variant opacity-70 uppercase tracking-wider mt-1">Parent Portal</p>
      </div>
      
      <nav className="flex-1 px-md space-y-sm">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-md px-md py-sm rounded-r-full transition-all duration-200 ${
                isActive
                  ? "bg-primary-container text-on-primary-container font-bold border-l-4 border-primary"
                  : "text-on-surface-variant hover:bg-surface-container-low border-l-4 border-transparent"
              }`
            }
          >
            <span className="material-symbols-outlined" data-icon={item.icon}>
              {item.icon}
            </span>
            <span className="font-label-md text-label-md">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-md mt-auto pt-lg space-y-sm">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-md px-md py-sm rounded-r-full transition-all duration-200 ${
              isActive
                ? "bg-primary-container text-on-primary-container font-bold border-l-4 border-primary"
                : "text-on-surface-variant hover:bg-surface-container-low border-l-4 border-transparent"
            }`
          }
        >
          <span className="material-symbols-outlined" data-icon="settings">
            settings
          </span>
          <span className="font-label-md text-label-md">Settings</span>
        </NavLink>
        <NavLink
          to="/help"
          className={({ isActive }) =>
            `flex items-center gap-md px-md py-sm rounded-r-full transition-all duration-200 ${
              isActive
                ? "bg-primary-container text-on-primary-container font-bold border-l-4 border-primary"
                : "text-on-surface-variant hover:bg-surface-container-low border-l-4 border-transparent"
            }`
          }
        >
          <span className="material-symbols-outlined" data-icon="help_outline">
            help_outline
          </span>
          <span className="font-label-md text-label-md">Help</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
