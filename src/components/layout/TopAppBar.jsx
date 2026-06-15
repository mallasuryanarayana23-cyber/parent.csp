import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { Link } from "react-router-dom";

const TopAppBar = () => {
  const { notifications, markNotificationRead, clearNotifications, child } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNotificationClick = (id) => {
    markNotificationRead(id);
  };

  return (
    <header className="h-16 flex items-center justify-between px-lg bg-surface/50 sticky top-0 backdrop-blur-md z-40">
      {/* Search Input Container */}
      <div className="flex items-center bg-surface-container-high rounded-full px-md py-xs w-96">
        <span className="material-symbols-outlined text-on-surface-variant mr-sm" data-icon="search">
          search
        </span>
        <input
          className="bg-transparent border-none focus:ring-0 text-body-md w-full placeholder-on-surface-variant/50 outline-none"
          placeholder="Search child progress..."
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Action Buttons & Profile Avatar */}
      <div className="flex items-center gap-md relative" ref={dropdownRef}>
        {/* Notification Button */}
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="hover:bg-surface-container-high rounded-full p-2 transition-all text-on-surface-variant relative focus:outline-none"
          aria-label="Toggle notifications"
        >
          <span className="material-symbols-outlined" data-icon="notifications">
            notifications
          </span>
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-error text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Notifications Dropdown (Enhanced inside TopAppBar z-index layout) */}
        {showNotifications && (
          <div className="absolute right-12 top-12 w-80 bg-white border border-outline-variant/30 rounded-xl shadow-lg py-md z-50 animate-fade-in text-on-background">
            <div className="px-md pb-xs border-b border-outline-variant/10 flex justify-between items-center">
              <span className="font-title-md text-title-md text-on-background">Notifications</span>
              {notifications.length > 0 && (
                <button
                  onClick={clearNotifications}
                  className="font-label-sm text-label-sm text-primary hover:underline focus:outline-none"
                >
                  Clear all
                </button>
              )}
            </div>
            
            <div className="max-h-64 overflow-y-auto mt-xs">
              {notifications.length === 0 ? (
                <div className="px-md py-lg text-center text-on-surface-variant/60 font-body-md">
                  No notifications
                </div>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => handleNotificationClick(notif.id)}
                    className={`px-md py-sm border-b border-outline-variant/10 cursor-pointer transition-all hover:bg-surface-container flex items-start gap-sm ${
                      !notif.read ? "bg-primary-container/10 font-medium" : ""
                    }`}
                  >
                    <span className={`material-symbols-outlined text-[18px] shrink-0 mt-xs ${notif.color || "text-primary"}`}>
                      {notif.icon || "info"}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-label-sm text-on-background leading-tight break-words">{notif.message}</p>
                      <span className="text-[10px] text-on-surface-variant opacity-70 mt-[2px] block">{notif.time}</span>
                    </div>
                    {!notif.read && (
                      <span className="w-2 h-2 bg-primary rounded-full shrink-0 mt-[6px]"></span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* User Profile Avatar */}
        <Link to="/profile" className="focus:outline-none">
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden border border-outline-variant/30 hover:brightness-95 transition-all">
            <img
              alt="User Profile Avatar"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTCxONW6tlzIIk0jfdTtKq6_y-f3C4OQ8e254AjD3doSoi5FWQpCXUUZ1KSjgolVwrG8DiC_3gIYazjyBfLrhoVx-BkzHp4hiGwNTD-5ovkQ-yStWEIBJDwhA-GakGkuWsxojKfHbBcW95nuFpp7yXcYpY8Dg7c7x35U0UPnIvwwhbKrgH7ghPEBuOz89ySHrYx8FL2ORi4hqLs0Kx-DWB26DBmweUioub7NE5if5Alf4e6j9VHu-5FBryUhveM2Eo_MA1bFHDRRQ"
            />
          </div>
        </Link>
      </div>
    </header>
  );
};

export default TopAppBar;
