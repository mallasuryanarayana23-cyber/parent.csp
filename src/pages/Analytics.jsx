import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { LoadingState, ErrorState } from "../components/ui/FeedbackStates";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

const Analytics = () => {
  const { dashboard, loading, error } = useApp();
  const [activeTrendTab, setActiveTrendTab] = useState("reading");
  const [showPredictions, setShowPredictions] = useState(false);
  const [consistencyTab, setConsistencyTab] = useState("bar"); // bar vs heatmap

  if (loading) return <LoadingState message="Fetching detailed analytics curves..." />;
  if (error) return <ErrorState message={error} />;

  // Filter growthTimeline data based on predictions toggle
  const allTimelineData = dashboard?.growthTimeline || [];
  const chartData = showPredictions
    ? allTimelineData
    : allTimelineData.filter((t) => !t.isForecast);

  // Skill Development Data for Radar Chart
  const skillRadarData = [
    { subject: "Sight Reading", A: 85, B: 70, fullMark: 100 },
    { subject: "Phonetic Blending", A: 68, B: 60, fullMark: 100 },
    { subject: "Saccadic Attention", A: 88, B: 80, fullMark: 100 },
    { subject: "Key Coordination", A: 78, B: 72, fullMark: 100 },
    { subject: "Vocabulary Retention", A: 90, B: 85, fullMark: 100 },
    { subject: "Auditory Recall", A: 82, B: 75, fullMark: 100 }
  ];

  // Learning Consistency Data for Bar Chart
  const consistencyData = [
    { week: "Wk 1", completed: 3, targeted: 5, hours: 1.2 },
    { week: "Wk 2", completed: 4, targeted: 5, hours: 1.5 },
    { week: "Wk 3", completed: 5, targeted: 5, hours: 2.1 },
    { week: "Wk 4", completed: 6, targeted: 5, hours: 2.4 }
  ];

  // Heatmap Data (Concentration over days vs periods)
  // 0: high attention, 1: mild attention, 2: low attention
  const heatmapData = [
    { day: "Mon", Morning: "High", Afternoon: "Mild", Evening: "Low" },
    { day: "Tue", Morning: "High", Afternoon: "Mild", Evening: "Low" },
    { day: "Wed", Morning: "High", Afternoon: "High", Evening: "Mild" },
    { day: "Thu", Morning: "Mild", Afternoon: "Mild", Evening: "Low" },
    { day: "Fri", Morning: "High", Afternoon: "Low", Evening: "Low" }
  ];

  const getHeatmapColor = (level) => {
    if (level === "High") return "bg-emerald-500 text-white";
    if (level === "Mild") return "bg-secondary text-white";
    return "bg-amber-400 text-on-background";
  };

  // Risk Trends
  const risks = [
    { label: "Dyslexia Risk", value: 12, color: "#006e4b", text: "Low Risk" },
    { label: "ADHD / Attention Deficit", value: 34, color: "#006172", text: "Mild Lapses" },
    { label: "Motor Dyspraxia", value: 18, color: "#3525cd", text: "Low Risk" }
  ];

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Cognitive Analytics</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Review detailed growth indices, consistency rates, and screening parameters.</p>
        </div>
      </section>

      {/* Grid Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Card 1: Longitudinal Growth Progress (col-span-8) */}
        <div className="col-span-1 md:col-span-8 custom-card p-lg flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-lg gap-sm">
            <div>
              <div className="flex items-center gap-md">
                <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">Longitudinal Growth Trends</h3>
                {/* Predictions toggle checkbox */}
                <label className="flex items-center gap-xs cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={showPredictions}
                    onChange={(e) => setShowPredictions(e.target.checked)}
                    className="rounded text-primary border-outline-variant focus:ring-0 w-3 h-3"
                  />
                  <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Show AI Forecasts (3m)</span>
                </label>
              </div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                {showPredictions ? "Projections for Q3 indicated by dotted forecasts" : "Monthly development curves"}
              </p>
            </div>
            
            {/* Tabs selection */}
            <div className="flex bg-surface-container-high rounded-full p-[2px] border border-outline-variant/10">
              {["reading", "attention", "coordination"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTrendTab(tab)}
                  className={`px-md py-[3px] text-xs font-semibold rounded-full capitalize transition-all ${
                    activeTrendTab === tab
                      ? "bg-white text-on-background shadow-sm"
                      : "text-on-surface-variant hover:text-on-background"
                  }`}
                >
                  {tab === "coordination" ? "Coordination" : tab}
                </button>
              ))}
            </div>
          </div>

          {/* Recharts Container */}
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {activeTrendTab === "reading" ? (
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="readingGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3525cd" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3525cd" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#464555", fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: "#464555", fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }} />
                  <Area type="monotone" dataKey="reading" stroke="#3525cd" strokeWidth={2.5} fillOpacity={1} fill="url(#readingGrad)" name="Reading Speed" />
                </AreaChart>
              ) : activeTrendTab === "attention" ? (
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#464555", fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: "#464555", fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }} />
                  <Line
                    type="monotone"
                    dataKey="focus"
                    stroke="#00687a"
                    strokeWidth={2.5}
                    dot={(props) => {
                      const { cx, cy, payload } = props;
                      if (payload.isForecast) {
                        return <circle cx={cx} cy={cy} r={4} fill="#00687a" stroke="#ffffff" strokeWidth={1} strokeDasharray="2 2" />;
                      }
                      return <circle cx={cx} cy={cy} r={4} fill="#00687a" />;
                    }}
                    strokeDasharray={showPredictions ? undefined : undefined}
                    name="Attention Score"
                  />
                </LineChart>
              ) : (
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#464555", fontSize: 12 }} />
                  <YAxis domain={[40, 100]} tickLine={false} axisLine={false} tick={{ fill: "#464555", fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }} />
                  <Line type="monotone" dataKey="coordination" stroke="#ba1a1a" strokeWidth={2.5} name="Motor Coordination" />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Card 2: Skill Development Radar (col-span-4) */}
        <div className="col-span-1 md:col-span-4 custom-card p-lg flex flex-col justify-between">
          <div>
            <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">Skill Development</h3>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Cognitive profile mappings (Active vs. Baseline)</p>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" radius="70%" data={skillRadarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#464555", fontSize: 9 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8 }} />
                <Radar name="Active (June)" dataKey="A" stroke="#3525cd" fill="#3525cd" fillOpacity={0.2} />
                <Radar name="Baseline (April)" dataKey="B" stroke="#00687a" fill="#00687a" fillOpacity={0.1} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grid Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Card 3: Learning Consistency & Attention Heatmap (col-span-6) */}
        <div className="col-span-1 md:col-span-6 custom-card p-lg flex flex-col justify-between">
          <div className="flex justify-between items-center mb-md border-b pb-xs border-outline-variant/10">
            <div>
              <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">Learning Consistency</h3>
              <p className="font-label-sm text-label-sm text-on-surface-variant">Weekly hours completed or attention density</p>
            </div>
            
            {/* Toggle tabs for Bar vs Heatmap */}
            <div className="flex bg-surface-container-high rounded-full p-[2px] border border-outline-variant/10">
              <button
                onClick={() => setConsistencyTab("bar")}
                className={`px-sm py-[1px] text-[10px] font-bold rounded-full transition-all ${
                  consistencyTab === "bar" ? "bg-white text-on-background shadow-sm" : "text-on-surface-variant"
                }`}
              >
                Consistency
              </button>
              <button
                onClick={() => setConsistencyTab("heatmap")}
                className={`px-sm py-[1px] text-[10px] font-bold rounded-full transition-all ${
                  consistencyTab === "heatmap" ? "bg-white text-on-background shadow-sm" : "text-on-surface-variant"
                }`}
              >
                Attention Heatmap
              </button>
            </div>
          </div>

          <div className="h-56 w-full flex items-center justify-center">
            {consistencyTab === "bar" ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={consistencyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="week" tickLine={false} axisLine={false} tick={{ fill: "#464555", fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: "#464555", fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0" }} />
                  <Legend wrapperStyle={{ fontSize: 10, pt: 10 }} />
                  <Bar dataKey="completed" fill="#3525cd" radius={[4, 4, 0, 0]} name="Completed Sessions" />
                  <Bar dataKey="hours" fill="#006172" radius={[4, 4, 0, 0]} name="Session Duration (hrs)" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              // Heatmap grid (Visual representation of concentration stability over days vs periods)
              <div className="w-full h-full flex flex-col justify-between py-xs">
                <div className="grid grid-cols-4 gap-xs text-center text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-xs border-b pb-[2px]">
                  <span>Day</span>
                  <span>Morning</span>
                  <span>Afternoon</span>
                  <span>Evening</span>
                </div>
                {heatmapData.map((row) => (
                  <div key={row.day} className="grid grid-cols-4 gap-xs items-center text-center text-xs">
                    <span className="font-bold text-on-surface">{row.day}</span>
                    <span className={`p-xs rounded font-semibold text-[10px] ${getHeatmapColor(row.Morning)}`}>
                      {row.Morning}
                    </span>
                    <span className={`p-xs rounded font-semibold text-[10px] ${getHeatmapColor(row.Afternoon)}`}>
                      {row.Afternoon}
                    </span>
                    <span className={`p-xs rounded font-semibold text-[10px] ${getHeatmapColor(row.Evening)}`}>
                      {row.Evening}
                    </span>
                  </div>
                ))}
                <div className="flex gap-md justify-center mt-xs text-[9px] text-on-surface-variant font-bold">
                  <span className="flex items-center gap-[2px]">
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded"></span> High Focus
                  </span>
                  <span className="flex items-center gap-[2px]">
                    <span className="w-2.5 h-2.5 bg-secondary rounded"></span> Mild Focus
                  </span>
                  <span className="flex items-center gap-[2px]">
                    <span className="w-2.5 h-2.5 bg-amber-400 rounded"></span> Fatigue Alert
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Card 4: Risk Trend Analytics - Progress Rings (col-span-6) */}
        <div className="col-span-1 md:col-span-6 custom-card p-lg flex flex-col justify-between">
          <div>
            <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">Risk Trend Index</h3>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Probability scans based on AI models</p>
          </div>

          <div className="flex flex-col sm:flex-row justify-around items-center gap-md py-md flex-1">
            {risks.map((risk, idx) => {
              const radius = 40;
              const strokeWidth = 8;
              const circumference = 2 * Math.PI * radius;
              const strokeDashoffset = circumference - (risk.value / 100) * circumference;

              return (
                <div key={idx} className="flex flex-col items-center text-center space-y-sm">
                  <div className="relative w-22 h-22 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="44"
                        cy="44"
                        r={radius}
                        stroke="#eff4ff"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                      />
                      <circle
                        cx="44"
                        cy="44"
                        r={radius}
                        stroke={risk.color}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className="transition-all duration-700 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-title-md text-title-md font-bold text-on-background">{risk.value}%</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-label-md text-label-md text-on-surface font-semibold text-xs">{risk.label}</h4>
                    <span className="font-label-sm text-label-sm text-[10px]" style={{ color: risk.color }}>
                      {risk.text}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
