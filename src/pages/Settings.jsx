import React, { useState } from "react";
import { useApp } from "../context/AppContext";

const Settings = () => {
  const { showToast } = useApp();

  const [settings, setSettings] = useState({
    emailAlerts: true,
    pushAlerts: false,
    weeklyReport: true,
    aiSuggestions: true,
    shareTeacher: true,
    clinicSync: false,
    hipaaConsent: true,
    reportInterval: "weekly",
    theme: "light",
    fontSize: "medium"
  });

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelect = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    showToast("Preferences saved successfully!", "success");
  };

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Settings Configuration</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Configure notification triggers, clinical consents, and accessibility options.</p>
        </div>
      </section>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Left Column: Notification & Privacy preferences (col-span-8) */}
        <div className="col-span-1 md:col-span-8 space-y-md">
          {/* Notifications preferences card */}
          <div className="custom-card p-lg space-y-md">
            <h3 className="font-title-lg text-title-lg text-on-surface font-semibold flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary">notifications</span>
              Notification Preferences
            </h3>
            
            <div className="space-y-sm text-sm">
              <div className="flex items-center justify-between py-sm border-b border-outline-variant/10">
                <div>
                  <h4 className="font-semibold text-on-background">Email Diagnostic Alerts</h4>
                  <p className="text-xs text-on-surface-variant">Receive email triggers when new clinical risk factors are detected.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.emailAlerts}
                  onChange={() => handleToggle("emailAlerts")}
                  className="rounded text-primary border-outline-variant focus:ring-0 w-4 h-4 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between py-sm border-b border-outline-variant/10">
                <div>
                  <h4 className="font-semibold text-on-background">AI Insights Push Notifications</h4>
                  <p className="text-xs text-on-surface-variant">Enable instant alerts for daily Home Support activities.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.pushAlerts}
                  onChange={() => handleToggle("pushAlerts")}
                  className="rounded text-primary border-outline-variant focus:ring-0 w-4 h-4 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between py-sm border-b border-outline-variant/10">
                <div>
                  <h4 className="font-semibold text-on-background">Weekly Learning Summary</h4>
                  <p className="text-xs text-on-surface-variant">Email summary index of Leo's reading speeds and milestone updates.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.weeklyReport}
                  onChange={() => handleToggle("weeklyReport")}
                  className="rounded text-primary border-outline-variant focus:ring-0 w-4 h-4 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Privacy & permissions card */}
          <div className="custom-card p-lg space-y-md">
            <h3 className="font-title-lg text-title-lg text-on-surface font-semibold flex items-center gap-sm">
              <span className="material-symbols-outlined text-secondary">security</span>
              Privacy & Child Data Permissions
            </h3>

            <div className="space-y-sm text-sm">
              <div className="flex items-center justify-between py-sm border-b border-outline-variant/10">
                <div>
                  <h4 className="font-semibold text-on-background">Automatic Classroom Sharing</h4>
                  <p className="text-xs text-on-surface-variant">Automatically share weekly diagnostic summaries with Mrs. Evelyn Carter.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.shareTeacher}
                  onChange={() => handleToggle("shareTeacher")}
                  className="rounded text-primary border-outline-variant focus:ring-0 w-4 h-4 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between py-sm border-b border-outline-variant/10">
                <div>
                  <h4 className="font-semibold text-on-background">Clinical Database Sync</h4>
                  <p className="text-xs text-on-surface-variant">Sync eye-tracking foveation scans with Bluebird Elementary clinic database.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.clinicSync}
                  onChange={() => handleToggle("clinicSync")}
                  className="rounded text-primary border-outline-variant focus:ring-0 w-4 h-4 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between py-sm border-b border-outline-variant/10">
                <div>
                  <h4 className="font-semibold text-on-background">HIPAA Data Consent</h4>
                  <p className="text-xs text-on-surface-variant">Permit secure encryption sharing protocols under clinical HIPAA guidelines.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.hipaaConsent}
                  onChange={() => handleToggle("hipaaConsent")}
                  className="rounded text-primary border-outline-variant focus:ring-0 w-4 h-4 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Parent Settings & save trigger (col-span-4) */}
        <div className="col-span-1 md:col-span-4 space-y-md">
          <div className="custom-card p-lg space-y-md">
            <h3 className="font-title-lg text-title-lg text-on-surface font-semibold flex items-center gap-sm">
              <span className="material-symbols-outlined text-tertiary">tune</span>
              Parental Preferences
            </h3>

            <div className="space-y-md text-sm">
              <div className="space-y-xs">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Report generation interval</label>
                <select
                  value={settings.reportInterval}
                  onChange={(e) => handleSelect("reportInterval", e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="weekly">Every Sunday (Weekly)</option>
                  <option value="biweekly">Every 14 Days</option>
                  <option value="monthly">1st of the month (Monthly)</option>
                </select>
              </div>

              <div className="space-y-xs">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Visual Interface Mode</label>
                <select
                  value={settings.theme}
                  onChange={(e) => handleSelect("theme", e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="light">Standard Light Mode</option>
                  <option value="dark">Pro Dark Mode (Classroom optimized)</option>
                  <option value="highcontrast">High Contrast (Sensory assistance)</option>
                </select>
              </div>

              <div className="space-y-xs">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Text Font Scale</label>
                <select
                  value={settings.fontSize}
                  onChange={(e) => handleSelect("fontSize", e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="small">Standard Type (14pt)</option>
                  <option value="medium">Medium Pacing (16pt)</option>
                  <option value="large">OpenDyslexic Scale (18pt)</option>
                </select>
              </div>

              <div className="pt-md border-t border-outline-variant/10 flex justify-end">
                <button
                  onClick={handleSave}
                  className="w-full bg-primary text-white font-title-md py-sm px-lg rounded-lg shadow-sm hover:scale-[0.98] active:scale-95 transition-all text-sm focus:outline-none"
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
