import { useApp } from "../context/AppContext";

export const useDashboardData = () => {
  const { child, dashboard, loading, error, showToast } = useApp();

  const handleDownloadReport = (reportTitle = "NeuroLearn_Progress_Report") => {
    showToast(`Generating PDF for ${child?.name || "Leo Richards"}...`, "info");
    
    setTimeout(() => {
      // Mock triggering a download
      const element = document.createElement("a");
      const file = new Blob([
        `NEUROLEARN AI PROGRESS REPORT\n`,
        `Child: ${child?.name || "Leo Richards"}\n`,
        `Grade: ${child?.grade || "2nd Grade"}\n`,
        `Date: ${new Date().toLocaleDateString()}\n\n`,
        `Reading Risk Score: ${dashboard?.readingRisk || 12}/100\n`,
        `Attention Focus Score: ${dashboard?.attentionScore || 88}/100\n`,
        `Overall Academic standing: ${dashboard?.overallGrade || "A-"}\n\n`,
        `Active Days: ${child?.activeDays || 14}/${child?.totalDays || 15}\n`,
        `Total Activities: ${child?.activitiesCount || 124}\n\n`,
        `Learning Summary: ${dashboard?.weeklySummary?.description || ""}\n\n`,
        `AI Insights:\n` + (dashboard?.aiParentInsights?.map(i => `- [${i.type.toUpperCase()}] ${i.text}`).join("\n") || "")
      ], { type: "text/plain;charset=utf-8" });
      
      element.href = URL.createObjectURL(file);
      element.download = `${reportTitle.replace(/\s+/g, "_")}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      showToast("Progress report download started!", "success");
    }, 1500);
  };

  const activeRatio = child ? (child.activeDays / child.totalDays) * 100 : 0;

  const getInsightsByType = (type) => {
    return dashboard?.aiParentInsights?.filter(insight => insight.type === type) || [];
  };

  return {
    child,
    dashboard,
    loading,
    error,
    activeRatio,
    downloadReport: handleDownloadReport,
    getInsightsByType,
    streakCount: dashboard?.streakCount || 0,
    healthScore: dashboard?.healthScore || 0,
  };
};
