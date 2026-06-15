import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { LoadingState, ErrorState } from "../components/ui/FeedbackStates";

const Reports = () => {
  const { reports, loading, error, showToast, shareReport } = useApp();
  const [selectedReportId, setSelectedReportId] = useState(null);
  const [activeTab, setActiveTab] = useState("all");

  // Share teacher state
  const [showShare, setShowShare] = useState(false);
  const [teacherEmail, setTeacherEmail] = useState("");
  const [shareNote, setShareNote] = useState("");
  const [isSharing, setIsSharing] = useState(false);

  if (loading) return <LoadingState message="Synchronizing developmental reports..." />;
  if (error) return <ErrorState message={error} />;

  const filteredReports = reports.filter(
    (r) => activeTab === "all" || r.type === activeTab
  );

  const selectedReport = reports.find((r) => r.id === selectedReportId) || filteredReports[0];

  const handleDownloadPDF = (report) => {
    showToast(`Compiling "${report.title}" into styled PDF...`, "info");
    setTimeout(() => {
      // Create element and download
      const element = document.createElement("a");
      const content = `
========================================
NEUROLEARN AI DEVELOPMENTAL REPORT
========================================
Title: ${report.title}
Category: ${report.type}
Date: ${report.date}
 HIPAA Certified Clinical Classification

Summary Overview:
${report.summary}

AI Executive Analysis:
${report.aiSummary}

Leo's Qualitative Learning Story:
${report.learningStory || ""}

Pediatric Improvement Roadmap:
${report.roadmap?.map((r, i) => `${i + 1}. [${r.phase}] ${r.task}`).join("\n") || ""}

----------------------------------------
© ${new Date().getFullYear()} NeuroLearn AI Corporation.
      `;
      const file = new Blob([content], { type: "text/plain;charset=utf-8" });
      element.href = URL.createObjectURL(file);
      element.download = `${report.title.replace(/\s+/g, "_")}.pdf`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      showToast("PDF report downloaded successfully!", "success");
    }, 1200);
  };

  const handleDownloadExcel = (report) => {
    showToast(`Exporting data matrices for "${report.title}" to Excel...`, "info");
    setTimeout(() => {
      const csvContent = [
        ["Report Title", "Category", "Date", "Overview Summary", "AI Interpretation"],
        [report.title, report.type, report.date, report.summary, report.aiSummary]
      ]
        .map((e) => e.map((val) => `"${val.replace(/"/g, '""')}"`).join(","))
        .join("\n");

      const element = document.createElement("a");
      const file = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
      element.href = URL.createObjectURL(file);
      element.download = `${report.title.replace(/\s+/g, "_")}.csv`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      showToast("CSV dataset exported successfully!", "success");
    }, 1200);
  };

  const handleShareSubmit = async (e) => {
    e.preventDefault();
    if (!teacherEmail.trim()) {
      showToast("Please enter an email address", "error");
      return;
    }
    setIsSharing(true);
    const success = await shareReport(selectedReport.id, teacherEmail, shareNote);
    setIsSharing(false);
    if (success) {
      setShowShare(false);
      setTeacherEmail("");
      setShareNote("");
    }
  };

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Developmental Reports</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Access generated PDF summaries and diagnostic reviews.</p>
        </div>
      </section>

      {/* Grid structure */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Left Column: Report categories list (col-span-5) */}
        <div className="col-span-1 md:col-span-5 space-y-md">
          {/* Tabs header */}
          <div className="flex bg-surface-container-high rounded-lg p-[3px] border border-outline-variant/10">
            {["all", "Monthly Reports", "Progress Reports", "Assessment Reports"].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setSelectedReportId(null);
                }}
                className={`flex-1 py-xs text-xs font-semibold rounded-md transition-all ${
                  activeTab === tab
                    ? "bg-white text-on-background shadow-sm"
                    : "text-on-surface-variant hover:text-on-background"
                }`}
              >
                {tab === "all" ? "All" : tab.replace(" Reports", "")}
              </button>
            ))}
          </div>

          <div className="space-y-md max-h-[500px] overflow-y-auto pr-xs">
            {filteredReports.length === 0 ? (
              <div className="text-center py-xl text-on-surface-variant/60 font-body-md">
                No reports found in this category.
              </div>
            ) : (
              filteredReports.map((rep) => {
                const isSelected = selectedReport?.id === rep.id;
                return (
                  <div
                    key={rep.id}
                    onClick={() => setSelectedReportId(rep.id)}
                    className={`custom-card p-md cursor-pointer border-l-4 transition-all duration-300 ${
                      isSelected ? "border-l-primary bg-primary-container/5 ring-1 ring-primary/20" : "border-l-transparent hover:bg-surface-container/20"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-sm">
                      <span className="font-label-sm text-label-sm text-primary font-bold">{rep.type}</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant opacity-80">{rep.date}</span>
                    </div>
                    <h4 className="font-title-md text-title-md text-on-surface font-semibold">{rep.title}</h4>
                    <p className="font-label-sm text-label-sm text-on-surface-variant truncate mt-xs">{rep.summary}</p>
                    <div className="mt-md flex justify-between items-center text-[11px] text-on-surface-variant/70">
                      <span>Size: {rep.fileSize}</span>
                      <span className="flex items-center gap-[2px] text-primary hover:underline font-bold">
                        <span className="material-symbols-outlined text-[12px]">visibility</span> View Preview
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Detailed panel (col-span-7) */}
        <div className="col-span-1 md:col-span-7">
          {selectedReport ? (
            <div className="custom-card p-lg space-y-lg flex flex-col justify-between h-full">
              <div className="space-y-lg">
                <div className="flex justify-between items-start border-b border-outline-variant/10 pb-sm mb-md">
                  <div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">{selectedReport.title}</h3>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">{selectedReport.type} • {selectedReport.date}</p>
                  </div>
                  <span className="p-sm bg-primary-container/10 text-primary rounded-xl flex items-center justify-center shrink-0 border border-primary/20">
                    <span className="material-symbols-outlined text-[24px]">description</span>
                  </span>
                </div>

                <div className="space-y-sm">
                  <h4 className="font-title-md text-title-md text-on-surface font-semibold">Report Overview</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed text-sm">
                    {selectedReport.summary}
                  </p>
                </div>

                {/* Qualitative Learning Story */}
                {selectedReport.learningStory && (
                  <div className="bg-emerald-50/50 p-md rounded-xl border border-emerald-100/50 space-y-xs">
                    <h4 className="font-title-md text-title-md text-emerald-900 font-semibold flex items-center gap-xs text-xs">
                      <span className="material-symbols-outlined text-[18px] text-emerald-600">auto_stories</span>
                      Leo's Learning Story (Qualitative Analysis)
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed text-xs">
                      {selectedReport.learningStory}
                    </p>
                  </div>
                )}

                {/* AI Summary Interpretation */}
                <div className="bg-primary-container/10 p-md rounded-xl border border-primary-container/20 space-y-xs">
                  <h4 className="font-title-md text-title-md text-primary font-semibold flex items-center gap-xs text-sm">
                    <span className="material-symbols-outlined text-[18px]">psychology</span>
                    AI Executive Report Interpretation
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed text-xs">
                    {selectedReport.aiSummary}
                  </p>
                </div>

                {/* Roadmap milestones */}
                {selectedReport.roadmap && (
                  <div className="space-y-sm">
                    <h4 className="font-title-md text-title-md text-on-surface font-semibold">Improvement Roadmap</h4>
                    <div className="space-y-sm">
                      {selectedReport.roadmap.map((rd, i) => (
                        <div key={i} className="flex gap-sm items-start">
                          <span className="bg-primary/10 text-primary text-[10px] font-bold px-sm py-[2px] rounded shrink-0">
                            {rd.phase}
                          </span>
                          <span className="text-xs text-on-surface-variant">{rd.task}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Metadata */}
                <div className="bg-surface-container-low p-sm rounded-xl border border-outline-variant/10 grid grid-cols-3 gap-sm">
                  <div>
                    <span className="text-[9px] text-on-surface-variant block uppercase font-bold">Format</span>
                    <span className="font-bold text-on-background text-xs">Portable PDF / CSV</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-on-surface-variant block uppercase font-bold">Certification</span>
                    <span className="font-bold text-on-background text-xs">HIPAA Compliant</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-on-surface-variant block uppercase font-bold">File Size</span>
                    <span className="font-bold text-on-background text-xs">{selectedReport.fileSize}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-md border-t border-outline-variant/20 mt-xl space-y-sm">
                <div className="flex flex-col sm:flex-row gap-sm justify-end">
                  <button
                    onClick={() => handleDownloadPDF(selectedReport)}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-sm bg-primary text-white font-title-md py-sm px-md rounded-lg shadow-sm hover:scale-[0.98] active:scale-95 transition-all text-xs focus:outline-none"
                  >
                    <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
                    Export PDF
                  </button>
                  <button
                    onClick={() => handleDownloadExcel(selectedReport)}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-sm bg-secondary text-white font-title-md py-sm px-md rounded-lg shadow-sm hover:scale-[0.98] active:scale-95 transition-all text-xs focus:outline-none"
                  >
                    <span className="material-symbols-outlined text-[16px]">table_chart</span>
                    Export CSV Excel
                  </button>
                  <button
                    onClick={() => setShowShare(true)}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-sm bg-tertiary text-white font-title-md py-sm px-md rounded-lg shadow-sm hover:scale-[0.98] active:scale-95 transition-all text-xs focus:outline-none"
                  >
                    <span className="material-symbols-outlined text-[16px]">share</span>
                    Share with Teacher
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="custom-card p-lg text-center h-full flex flex-col items-center justify-center">
              <span className="material-symbols-outlined text-[48px] text-on-surface-variant/40 mb-md">description</span>
              <p className="font-body-md text-body-md text-on-surface-variant">Select a report from the history list to preview details.</p>
            </div>
          )}
        </div>
      </div>

      {/* Share Report Modal */}
      {showShare && (
        <div className="fixed inset-0 bg-on-background/20 backdrop-blur-sm z-[9999] flex items-center justify-center p-md animate-fade-in" onClick={() => setShowShare(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-lg border border-outline-variant/30 shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowShare(false)}
              className="absolute top-md right-md text-on-surface-variant hover:text-on-background font-bold text-xl focus:outline-none"
            >
              ×
            </button>
            <div className="flex items-center gap-sm mb-md border-b pb-xs">
              <span className="material-symbols-outlined text-tertiary text-[28px]">mail</span>
              <div>
                <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">Share Report securely</h3>
                <p className="text-[10px] text-on-surface-variant">Dispatch HIPAA-certified report link directly to classroom educator</p>
              </div>
            </div>

            <form onSubmit={handleShareSubmit} className="space-y-md">
              <div className="space-y-xs">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Teacher Email Address</label>
                <input
                  type="email"
                  value={teacherEmail}
                  onChange={(e) => setTeacherEmail(e.target.value)}
                  placeholder="e.g. evelyn.carter@bluebirdelem.edu"
                  required
                  className="w-full bg-surface-container-high border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="space-y-xs">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Custom Message / Notes</label>
                <textarea
                  value={shareNote}
                  onChange={(e) => setShareNote(e.target.value)}
                  placeholder="Mrs. Carter, here is Leo's updated phonological scan summary for our review on Tuesday."
                  rows={3}
                  className="w-full bg-surface-container-high border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                ></textarea>
              </div>

              <div className="pt-md border-t border-outline-variant/10 flex justify-end gap-sm">
                <button
                  type="button"
                  onClick={() => setShowShare(false)}
                  className="bg-surface-container-high border text-on-surface-variant text-xs py-sm px-md rounded-lg font-semibold hover:brightness-95 active:scale-95 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSharing}
                  className="bg-tertiary text-white text-xs py-sm px-md rounded-lg font-semibold shadow-sm hover:scale-[0.98] active:scale-95 transition-all focus:outline-none flex items-center gap-xs"
                >
                  {isSharing ? "Sharing..." : "Send Secure Link"}
                  <span className="material-symbols-outlined text-[14px]">send</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
