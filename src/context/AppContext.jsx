import React, { createContext, useContext, useState, useEffect } from "react";
import { apiService } from "../services/api";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [child, setChild] = useState(null);
  const [dashboard, setDashboard] = useState(null);
  const [assessments, setAssessments] = useState([]);
  const [reports, setReports] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toasts, setToasts] = useState([]);

  // AI Parent Coach messages state
  const [coachMessages, setCoachMessages] = useState([
    {
      sender: "coach",
      text: "Hello Sarah! I am your AI Parent Coach. How can I help you support Leo's learning journey today?",
      time: "9:00 AM"
    }
  ]);
  const [coachSending, setCoachSending] = useState(false);

  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const fetchAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [childData, dashData, assessData, repData, notifData] = await Promise.all([
        apiService.getChildProfile(),
        apiService.getDashboardData(),
        apiService.getAssessments(),
        apiService.getReports(),
        apiService.getNotifications(),
      ]);
      setChild(childData);
      setDashboard(dashData);
      setAssessments(assessData);
      setReports(repData);
      setNotifications(notifData);
    } catch (err) {
      console.error("Error loading data from mock service:", err);
      setError("Failed to load dashboard data. Please try again.");
      showToast("Failed to sync data with server", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const handleUpdateProfile = async (profileData) => {
    try {
      const updated = await apiService.updateChildProfile(profileData);
      setChild(updated);
      showToast("Profile settings updated successfully!", "success");
      return true;
    } catch (err) {
      showToast("Failed to update profile", "error");
      return false;
    }
  };

  const handleMarkNotificationRead = async (id) => {
    try {
      const updated = await apiService.markNotificationAsRead(id);
      setNotifications(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClearNotifications = async () => {
    try {
      const updated = await apiService.clearAllNotifications();
      setNotifications(updated);
      showToast("All notifications cleared", "info");
    } catch (err) {
      console.error(err);
    }
  };

  // AI Parent Coach interaction
  const handleSendMessageToCoach = async (text) => {
    if (!text.trim()) return;
    const userMsg = { sender: "user", text, time: "Just now" };
    setCoachMessages((prev) => [...prev, userMsg]);
    setCoachSending(true);
    try {
      const response = await apiService.sendCoachMessage([...coachMessages, userMsg]);
      setCoachMessages((prev) => [...prev, response]);
      showToast("AI Coach generated a response", "success");
    } catch (err) {
      showToast("Failed to contact AI Coach", "error");
    } finally {
      setCoachSending(false);
    }
  };

  // Share report with teacher
  const handleShareReport = async (reportId, email, note) => {
    try {
      const response = await apiService.shareReportWithTeacher(reportId, email, note);
      showToast(response.message, "success");
      return true;
    } catch (err) {
      showToast(err.message || "Failed to share report", "error");
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        child,
        dashboard,
        assessments,
        reports,
        notifications,
        loading,
        error,
        toasts,
        coachMessages,
        coachSending,
        showToast,
        removeToast,
        refreshData: fetchAllData,
        updateProfile: handleUpdateProfile,
        markNotificationRead: handleMarkNotificationRead,
        clearNotifications: handleClearNotifications,
        sendMessageToCoach: handleSendMessageToCoach,
        shareReport: handleShareReport,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
