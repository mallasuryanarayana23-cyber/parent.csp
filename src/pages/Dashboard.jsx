import React, { useState } from "react";
import { useDashboardData } from "../hooks/useDashboardData";
import { useApp } from "../context/AppContext";
import { LoadingState, ErrorState } from "../components/ui/FeedbackStates";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const Dashboard = () => {
  const {
    child,
    dashboard,
    loading,
    error,
    downloadReport,
    streakCount,
    healthScore
  } = useDashboardData();

  const { coachMessages, coachSending, sendMessageToCoach } = useApp();

  const [activeInsightTab, setActiveInsightTab] = useState("all");
  const [selectedScoreCard, setSelectedScoreCard] = useState(null);
  const [chatInput, setChatInput] = useState("");
  const [summaryPeriod, setSummaryPeriod] = useState("weekly"); // weekly vs monthly

  if (loading) return <LoadingState message="Loading Leo's dashboard statistics..." />;
  if (error) return <ErrorState message={error} />;

  // Filter 6-month historical data excluding future projections for Dashboard view
  const chartData = dashboard?.growthTimeline?.filter((t) => !t.isForecast) || [];

  const handleScoreCardClick = (cardName, title, score, details) => {
    setSelectedScoreCard({ name: cardName, title, score, details });
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendMessageToCoach(chatInput);
    setChatInput("");
  };

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Dashboard Header */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Hi, {child?.parent?.name.split(" ")[0] || "Sarah"}</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Here is an update on {child?.name.split(" ")[0] || "Leo"}'s learning journey this week. Growth Velocity is <span className="text-emerald-600 font-bold">{dashboard?.growthVelocity}</span>.
          </p>
        </div>
        <button
          onClick={() => downloadReport("Leo_Weekly_Progress_Report")}
          className="flex items-center gap-sm bg-primary text-white font-title-md text-title-md py-sm px-lg rounded-lg shadow-sm hover:scale-[0.98] active:scale-95 transition-all focus:outline-none"
        >
          <span className="material-symbols-outlined" data-icon="download">
            download
          </span>
          Download Progress Report
        </button>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Child Profile Card */}
        <div className="col-span-1 md:col-span-4 custom-card p-lg flex flex-col items-center text-center justify-between">
          <div className="flex flex-col items-center">
            <div className="relative w-24 h-24 mb-md">
              <img
                alt={child?.name || "Leo Profile"}
                className="w-full h-full rounded-full object-cover border-4 border-surface-container-highest shadow-md"
                src={child?.avatar}
              />
              <div className="absolute bottom-0 right-0 bg-emerald-500 w-6 h-6 rounded-full border-4 border-white flex items-center justify-center">
                <span className="material-symbols-outlined text-[12px] text-white font-bold" data-icon="check">
                  check
                </span>
              </div>
            </div>
            
            <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">{child?.name}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">{child?.grade} • {child?.school}</p>
            
            {/* Learning Streak Badge */}
            <div className="mt-md flex items-center gap-sm bg-primary-container/10 px-md py-xs rounded-full border border-primary-container/20">
              <span className="material-symbols-outlined text-primary text-[18px]">local_fire_department</span>
              <span className="font-label-sm text-label-sm text-primary font-semibold">
                {streakCount}-Day Learning Streak
              </span>
            </div>
          </div>

          <div className="mt-lg w-full pt-lg border-t border-outline-variant/20 flex justify-around">
            <div className="text-center">
              <p className="font-label-sm text-label-sm text-on-surface-variant">Active Days</p>
              <p className="font-title-md text-title-md text-primary font-bold">{child?.activeDays}/{child?.totalDays}</p>
            </div>
            <div className="text-center">
              <p className="font-label-sm text-label-sm text-on-surface-variant">Activities</p>
              <p className="font-title-md text-title-md text-primary font-bold">{child?.activitiesCount}</p>
            </div>
            <div className="text-center">
              <p className="font-label-sm text-label-sm text-on-surface-variant">Health Score</p>
              <p className="font-title-md text-title-md text-primary font-bold">{healthScore}%</p>
            </div>
          </div>
        </div>

        {/* Summary Scores */}
        <div className="col-span-1 md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-gutter">
          {/* Reading Risk Score */}
          <div
            onClick={() =>
              handleScoreCardClick(
                "reading",
                "Reading Health Analytics",
                `Risk: ${dashboard?.readingRisk}%`,
                "Leo's phoneme-grapheme decoding has stabilized. Sight vocabulary is strong. Reading Health Score is 88/100. Growth velocity indicates progress towards Level 3 fluency by October."
              )
            }
            className={`custom-card p-lg flex flex-col justify-between overflow-hidden relative group cursor-pointer transition-all duration-300 ${
              selectedScoreCard?.name === "reading" ? "ring-2 ring-primary bg-primary/5" : ""
            }`}
          >
            <div className="flex justify-between items-start mb-md">
              <span className="p-sm bg-tertiary-container/10 text-tertiary rounded-lg">
                <span className="material-symbols-outlined" data-icon="menu_book">
                  menu_book
                </span>
              </span>
              <span className="font-label-sm text-label-sm text-tertiary font-bold">Low Risk</span>
            </div>
            <div>
              <h4 className="font-label-md text-label-md text-on-surface-variant">Reading Risk</h4>
              <div className="flex items-baseline gap-xs">
                <span className="font-headline-lg text-headline-lg text-tertiary font-bold">{dashboard?.readingRisk}</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">/ 100</span>
              </div>
            </div>
            <div className="mt-md w-full bg-surface-container-low h-1.5 rounded-full">
              <div
                className="bg-tertiary h-full rounded-full transition-all duration-500"
                style={{ width: `${dashboard?.readingRisk}%` }}
              ></div>
            </div>
          </div>

          {/* Attention Score */}
          <div
            onClick={() =>
              handleScoreCardClick(
                "attention",
                "Attention Focus Analytics",
                `Focus: ${dashboard?.attentionScore}/100`,
                "Leo's focus stability is up 5% this month. Visual tracking regression rates remain steady. Drops occur only after 12 minutes of continuous foveal gaze on small prints."
              )
            }
            className={`custom-card p-lg flex flex-col justify-between overflow-hidden relative group cursor-pointer transition-all duration-300 ${
              selectedScoreCard?.name === "attention" ? "ring-2 ring-secondary bg-secondary/5" : ""
            }`}
          >
            <div className="flex justify-between items-start mb-md">
              <span className="p-sm bg-secondary-container/20 text-secondary rounded-lg">
                <span className="material-symbols-outlined" data-icon="psychology">
                  psychology
                </span>
              </span>
              <span className="font-label-sm text-label-sm text-secondary font-bold">+5% Up</span>
            </div>
            <div>
              <h4 className="font-label-md text-label-md text-on-surface-variant">Attention Score</h4>
              <div className="flex items-baseline gap-xs">
                <span className="font-headline-lg text-headline-lg text-secondary font-bold">{dashboard?.attentionScore}</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">/ 100</span>
              </div>
            </div>
            <div className="mt-md w-full bg-surface-container-low h-1.5 rounded-full">
              <div
                className="bg-secondary h-full rounded-full transition-all duration-500"
                style={{ width: `${dashboard?.attentionScore}%` }}
              ></div>
            </div>
          </div>

          {/* Performance Score */}
          <div
            onClick={() =>
              handleScoreCardClick(
                "performance",
                "Learning Health Score Details",
                `${healthScore}% Rating`,
                "Leo's overall Learning Health index is calculated dynamically based on Reading Accuracy (94%), Focus duration, and Left-Right keystroke motor coordination. Standard grade is A-."
              )
            }
            className={`custom-card p-lg flex flex-col justify-between overflow-hidden relative group cursor-pointer transition-all duration-300 ${
              selectedScoreCard?.name === "performance" ? "ring-2 ring-primary bg-primary/5" : ""
            }`}
          >
            <div className="flex justify-between items-start mb-md">
              <span className="p-sm bg-primary-container/10 text-primary rounded-lg">
                <span className="material-symbols-outlined" data-icon="star">
                  star
                </span>
              </span>
              <span className="font-label-sm text-label-sm text-primary font-bold">Excellent</span>
            </div>
            <div>
              <h4 className="font-label-md text-label-md text-on-surface-variant">Learning Health</h4>
              <div className="flex items-baseline gap-xs">
                <span className="font-headline-lg text-headline-lg text-primary font-bold">{dashboard?.overallGrade}</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Avg.</span>
              </div>
            </div>
            <div className="mt-md w-full bg-surface-container-low h-1.5 rounded-full">
              <div className="bg-primary h-full rounded-full w-[92%]"></div>
            </div>
          </div>
        </div>

        {/* Progress Charts (Recharts area) */}
        <div className="col-span-1 md:col-span-8 custom-card p-lg flex flex-col">
          <div className="flex justify-between items-center mb-lg">
            <div>
              <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">Growth Progress</h3>
              <p className="font-label-sm text-label-sm text-on-surface-variant">Visualizing cognitive development over 6 months</p>
            </div>
            <div className="flex gap-sm">
              <span className="flex items-center gap-xs font-label-sm text-label-sm">
                <span className="w-3 h-3 rounded-full bg-primary"></span> Reading
              </span>
              <span className="flex items-center gap-xs font-label-sm text-label-sm">
                <span className="w-3 h-3 rounded-full bg-secondary"></span> Focus
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorReading" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3525cd" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3525cd" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00687a" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#00687a" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#464555", fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "#464555", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                  labelStyle={{ fontWeight: "bold" }}
                />
                <Area type="monotone" dataKey="reading" stroke="#3525cd" strokeWidth={2} fillOpacity={1} fill="url(#colorReading)" name="Reading" />
                <Area type="monotone" dataKey="focus" stroke="#00687a" strokeWidth={2} fillOpacity={1} fill="url(#colorFocus)" name="Focus" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recommendations & Milestones */}
        <div className="col-span-1 md:col-span-4 flex flex-col gap-gutter">
          {/* Recommendations Card */}
          <div className="custom-card p-lg bg-primary text-white overflow-hidden relative flex flex-col justify-between h-[155px]">
            <div className="relative z-10">
              <h3 className="font-title-md text-title-md mb-xs font-semibold">Home Support Tip</h3>
              <p className="font-body-md text-body-md opacity-90 leading-relaxed text-sm">
                Leo is responding well to phonemic games. Try the "Sound Hunt" activity for 10 minutes tonight.
              </p>
            </div>
            <div className="relative z-10">
              <a
                href="#activity-details"
                className="inline-flex items-center gap-xs mt-xs py-1 px-md bg-white/20 hover:bg-white/30 rounded-lg font-label-md text-label-md transition-all text-xs"
              >
                View Activity Details
                <span className="material-symbols-outlined text-[16px]" data-icon="chevron_right">
                  chevron_right
                </span>
              </a>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          </div>

          {/* Milestones Card */}
          <div className="custom-card p-lg h-[180px] flex flex-col justify-between">
            <h3 className="font-title-md text-title-md text-on-surface mb-xs font-semibold">Upcoming Milestones</h3>
            <div className="space-y-sm overflow-y-auto pr-xs">
              {child?.milestones?.map((milestone) => (
                <div key={milestone.id} className="flex items-start gap-md py-xs border-b border-outline-variant/10 last:border-b-0">
                  <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-[18px]" data-icon={milestone.icon}>
                      {milestone.icon}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-label-md text-label-md text-on-surface truncate leading-tight font-medium">{milestone.title}</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant/80 text-xs">
                      {milestone.status}: {milestone.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Score Insights Modal */}
      {selectedScoreCard && (
        <div className="fixed inset-0 bg-on-background/20 backdrop-blur-sm z-[9999] flex items-center justify-center p-md animate-fade-in" onClick={() => setSelectedScoreCard(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full p-lg border border-outline-variant/30 shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedScoreCard(null)}
              className="absolute top-md right-md text-on-surface-variant hover:text-on-background font-bold text-xl"
            >
              ×
            </button>
            <div className="flex items-center gap-sm mb-md">
              <span className={`material-symbols-outlined text-[28px] ${selectedScoreCard.name === "reading" ? "text-tertiary" : selectedScoreCard.name === "attention" ? "text-secondary" : "text-primary"}`}>
                {selectedScoreCard.name === "reading" ? "menu_book" : selectedScoreCard.name === "attention" ? "psychology" : "star"}
              </span>
              <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">{selectedScoreCard.title}</h3>
            </div>
            <div className="bg-surface-container-low p-md rounded-xl border border-outline-variant/10 mb-lg">
              <span className="font-label-sm text-label-sm text-on-surface-variant">Current Status</span>
              <p className="font-headline-md text-headline-md font-bold text-on-background mt-[2px]">{selectedScoreCard.score}</p>
            </div>
            <div className="space-y-sm">
              <h4 className="font-title-md text-title-md text-on-surface font-semibold">Detailed Interpretation</h4>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{selectedScoreCard.details}</p>
            </div>
            <div className="mt-xl flex justify-end">
              <button
                onClick={() => setSelectedScoreCard(null)}
                className="bg-primary text-white font-title-md py-sm px-lg rounded-lg shadow-sm hover:scale-[0.98] active:scale-95 transition-all text-sm"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Insights & Chat Coach Panel */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="col-span-1 md:col-span-8 custom-card p-lg flex flex-col justify-between min-h-[360px]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-md border-b border-outline-variant/10 pb-xs gap-sm">
            <h3 className="font-title-lg text-title-lg text-on-surface font-semibold flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary" data-icon="lightbulb">lightbulb</span>
              AI Parent Coach & Insights
            </h3>
            
            {/* Extended tab navigation containing the Coach Chat */}
            <div className="flex gap-xs bg-surface-container-high rounded-full p-[2px]">
              {["all", "success", "warning", "coach"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveInsightTab(tab)}
                  className={`px-sm py-[2px] text-xs font-semibold rounded-full capitalize transition-all ${
                    activeInsightTab === tab ? "bg-white text-on-background shadow-sm" : "text-on-surface-variant"
                  }`}
                >
                  {tab === "coach" ? "AI Coach Chat 💬" : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between">
            {activeInsightTab !== "coach" ? (
              // Insights List
              <div className="space-y-md">
                {dashboard?.aiParentInsights
                  ?.filter((ins) => activeInsightTab === "all" || ins.type === activeInsightTab)
                  .map((insight) => (
                    <div
                      key={insight.id}
                      className={`p-md rounded-xl border flex items-start gap-sm leading-relaxed ${
                        insight.type === "success"
                          ? "bg-emerald-50/50 border-emerald-100 text-emerald-950"
                          : insight.type === "warning"
                          ? "bg-amber-50/50 border-amber-100 text-amber-950"
                          : "bg-blue-50/50 border-blue-100 text-blue-950"
                      }`}
                    >
                      <span className={`material-symbols-outlined shrink-0 text-[20px] ${
                        insight.type === "success" ? "text-emerald-600" : insight.type === "warning" ? "text-amber-600" : "text-blue-600"
                      }`}>
                        {insight.type === "success" ? "check_circle" : insight.type === "warning" ? "warning" : "info"}
                      </span>
                      <div className="text-sm">
                        <p>{insight.text}</p>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              // AI Coach Chat Widget (Functional, production ready)
              <div className="flex flex-col h-60 justify-between">
                <div className="flex-1 overflow-y-auto space-y-sm pr-xs mb-sm">
                  {coachMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-md p-sm px-md rounded-xl text-xs ${
                          msg.sender === "user"
                            ? "bg-primary text-white rounded-br-none"
                            : "bg-surface-container border border-outline-variant/20 rounded-bl-none text-on-background"
                        }`}
                      >
                        <p>{msg.text}</p>
                        <span className="text-[9px] opacity-65 block mt-[2px] text-right">{msg.time}</span>
                      </div>
                    </div>
                  ))}
                  {coachSending && (
                    <div className="flex justify-start">
                      <div className="bg-surface-container border border-outline-variant/20 p-sm rounded-xl rounded-bl-none text-xs text-on-surface-variant flex items-center gap-xs">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></span>
                        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      </div>
                    </div>
                  )}
                </div>

                <form onSubmit={handleSendChat} className="flex gap-sm border-t border-outline-variant/10 pt-sm">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask AI Coach about Leo's voice or spelling skills..."
                    className="flex-1 bg-surface-container border border-outline-variant/30 rounded-lg px-md py-xs text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-primary text-white text-xs px-md py-xs rounded-lg font-semibold shadow-sm hover:brightness-95 active:scale-95 transition-all focus:outline-none flex items-center gap-xs"
                  >
                    <span>Send</span>
                    <span className="material-symbols-outlined text-[14px]">send</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Weekly/Monthly summary (Toggleable widget) */}
        <div className="col-span-1 md:col-span-4 custom-card p-lg flex flex-col justify-between min-h-[360px]">
          <div className="flex justify-between items-center mb-md border-b border-outline-variant/10 pb-xs">
            <h3 className="font-title-md text-title-md text-on-surface font-semibold flex items-center gap-sm">
              <span className="material-symbols-outlined text-secondary">assignment_turned_in</span>
              Learning Summary
            </h3>
            
            {/* Summary period toggle */}
            <div className="flex bg-surface-container-high rounded-full p-[2px] border border-outline-variant/10">
              <button
                onClick={() => setSummaryPeriod("weekly")}
                className={`px-sm py-[1px] text-[10px] font-bold rounded-full transition-all ${
                  summaryPeriod === "weekly" ? "bg-white text-on-background shadow-sm" : "text-on-surface-variant"
                }`}
              >
                Weekly
              </button>
              <button
                onClick={() => setSummaryPeriod("monthly")}
                className={`px-sm py-[1px] text-[10px] font-bold rounded-full transition-all ${
                  summaryPeriod === "monthly" ? "bg-white text-on-background shadow-sm" : "text-on-surface-variant"
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="space-y-md flex-1 flex flex-col justify-between">
            <p className="font-body-md text-body-md text-on-surface-variant text-xs leading-relaxed">
              {summaryPeriod === "weekly" ? dashboard?.weeklySummary?.description : dashboard?.monthlySummary?.description}
            </p>
            <div className="grid grid-cols-2 gap-sm pt-md border-t border-outline-variant/10 mt-md">
              <div className="bg-surface-container/30 p-sm rounded-lg text-center">
                <span className="text-[10px] text-on-surface-variant block">Study Hours</span>
                <span className="font-bold text-primary text-sm">
                  {summaryPeriod === "weekly" ? dashboard?.weeklySummary?.hoursSpent : dashboard?.monthlySummary?.hoursSpent} hrs
                </span>
              </div>
              <div className="bg-surface-container/30 p-sm rounded-lg text-center">
                <span className="text-[10px] text-on-surface-variant block">Accuracy Rate</span>
                <span className="font-bold text-secondary text-sm">
                  {summaryPeriod === "weekly" ? dashboard?.weeklySummary?.accuracyRate : dashboard?.monthlySummary?.accuracyRate}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
