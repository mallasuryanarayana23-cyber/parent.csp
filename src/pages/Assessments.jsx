import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { LoadingState, ErrorState } from "../components/ui/FeedbackStates";

const Assessments = () => {
  const { assessments, loading, error } = useApp();
  const [selectedAssessmentId, setSelectedAssessmentId] = useState(null);
  
  // Replay Player State
  const [showReplay, setShowReplay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [replayStep, setReplayStep] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1); // 1x, 2x
  
  // Comparison State
  const [showComparison, setShowComparison] = useState(false);

  if (loading) return <LoadingState message="Loading assessments history..." />;
  if (error) return <ErrorState message={error} />;

  const selectedAssessment = assessments.find(a => a.id === selectedAssessmentId) || assessments[0];

  const getScoreBadges = (scores) => {
    return Object.entries(scores).map(([key, val]) => (
      <div key={key} className="bg-surface-container px-md py-xs rounded-lg flex items-center justify-between border border-outline-variant/10">
        <span className="font-label-sm text-label-sm text-on-surface-variant capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
        <span className="font-title-md text-title-md text-primary font-bold">{val}</span>
      </div>
    ));
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Reading": return "menu_book";
      case "Voice": return "record_voice_over";
      case "Typing": return "keyboard";
      case "Eye Tracking": return "visibility";
      default: return "assignment";
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Reading": return "text-primary bg-primary-container/10 border-primary/20";
      case "Voice": return "text-secondary bg-secondary-container/20 border-secondary/20";
      case "Typing": return "text-tertiary bg-tertiary-container/10 border-tertiary/20";
      case "Eye Tracking": return "text-amber-600 bg-amber-50 border-amber-200";
      default: return "text-on-surface-variant bg-surface-container border-outline-variant/20";
    }
  };

  // Assessment Replay Loop Animation
  useEffect(() => {
    let timer;
    if (isPlaying && selectedAssessment?.replayData) {
      const data = selectedAssessment.replayData;
      let limit = 0;
      if (data.type === "reading") limit = data.steps.length;
      if (data.type === "voice") limit = data.samples.length;
      if (data.type === "typing") limit = data.keys.length;
      if (data.type === "eyetracking") limit = data.points.length;

      const currentStepObj = 
        data.type === "reading" ? data.steps[replayStep] :
        data.type === "voice" ? data.samples[replayStep] :
        data.type === "typing" ? data.keys[replayStep] :
        data.points[replayStep];
      
      const duration = (currentStepObj?.duration || currentStepObj?.latency || 300) / playbackSpeed;

      timer = setTimeout(() => {
        if (replayStep < limit - 1) {
          setReplayStep(prev => prev + 1);
        } else {
          setIsPlaying(false);
          setReplayStep(0);
        }
      }, duration);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, replayStep, selectedAssessment, playbackSpeed]);

  const handleStartReplay = () => {
    setReplayStep(0);
    setIsPlaying(true);
    setShowReplay(true);
  };

  // Render Replay UI contents based on the assessment type
  const renderReplayCanvas = () => {
    const data = selectedAssessment?.replayData;
    if (!data) return <p>No replay sequence available.</p>;

    if (data.type === "reading") {
      const words = data.text.split(" ");
      const currentStepObj = data.steps[replayStep] || {};
      const currentWordIdx = currentStepObj.wordIndex;

      return (
        <div className="space-y-md">
          <p className="text-sm font-label-sm text-on-surface-variant">
            Highlighted word indicates child's gaze focus (WPM pacing):
          </p>
          <div className="flex flex-wrap gap-xs p-md bg-surface-container rounded-xl text-base leading-relaxed">
            {words.map((w, idx) => {
              const isFocused = idx === currentWordIdx;
              const wasFocused = idx < currentWordIdx;
              return (
                <span
                  key={idx}
                  className={`px-[2px] rounded transition-all duration-150 ${
                    isFocused
                      ? "bg-primary text-white scale-105 font-semibold"
                      : currentStepObj.regression && isFocused
                      ? "bg-red-500 text-white font-semibold"
                      : wasFocused
                      ? "text-on-background opacity-80"
                      : "text-on-surface-variant opacity-45"
                  }`}
                >
                  {w}
                </span>
              );
            })}
          </div>
          {currentStepObj.regression && (
            <span className="text-[10px] text-red-600 bg-red-50 px-md py-xs rounded font-semibold animate-pulse block">
              ⚠️ Gaze Regression Triggered (Child doubled back to double check phonemes)
            </span>
          )}
        </div>
      );
    }

    if (data.type === "voice") {
      const currentSample = data.samples[replayStep] || {};
      return (
        <div className="space-y-md">
          <p className="text-sm font-label-sm text-on-surface-variant">
            Speech Volume (dB) & Pitch Tracker:
          </p>
          <div className="h-24 bg-surface-container-high rounded-xl flex items-end justify-between p-sm border border-outline-variant/10 relative overflow-hidden">
            {/* Decibel visual bar */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-xs text-on-surface-variant font-bold">
                Pitch: {currentSample.pitch || 0} Hz | Decibel: {currentSample.decibel || 0} dB
              </span>
            </div>
            {data.samples.map((s, idx) => {
              const isActive = idx === replayStep;
              const hPercent = (s.decibel / 70) * 100;
              return (
                <div
                  key={idx}
                  className={`w-4 rounded-t transition-all ${
                    isActive ? "bg-secondary" : "bg-secondary/20"
                  }`}
                  style={{ height: `${hPercent}%` }}
                ></div>
              );
            })}
          </div>
        </div>
      );
    }

    if (data.type === "typing") {
      const currentKeyObj = data.keys[replayStep] || {};
      return (
        <div className="space-y-md">
          <p className="text-sm font-label-sm text-on-surface-variant">
            Keystroke Latency & Error Map:
          </p>
          <div className="p-md bg-surface-container rounded-xl flex flex-wrap gap-xs font-mono text-sm">
            {data.keys.slice(0, replayStep + 1).map((k, idx) => (
              <span
                key={idx}
                className={`px-sm py-xs rounded font-semibold ${
                  k.correct ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800 line-through"
                }`}
              >
                {k.key === " " ? "␣" : k.key}
              </span>
            ))}
          </div>
          {currentKeyObj.latency > 300 && (
            <span className="text-[10px] text-amber-600 bg-amber-50 px-md py-xs rounded font-semibold block">
              ⚠️ Slow Left-Hand finger transition detected ({currentKeyObj.latency}ms latency)
            </span>
          )}
        </div>
      );
    }

    if (data.type === "eyetracking") {
      const currentPoint = data.points[replayStep] || { x: 0, y: 0 };
      return (
        <div className="space-y-md">
          <p className="text-sm font-label-sm text-on-surface-variant">
            Foveation scan coords (X, Y foveal trajectory):
          </p>
          <div className="relative h-44 bg-surface-container rounded-xl border border-outline-variant/10 overflow-hidden">
            {/* Visual scan dots */}
            {data.points.slice(0, replayStep + 1).map((p, idx) => (
              <div
                key={idx}
                className={`absolute w-3 h-3 rounded-full ${
                  idx === replayStep ? "bg-red-500 scale-150 animate-ping" : "bg-primary/40"
                }`}
                style={{ left: `${(p.x / 600) * 100}%`, top: `${(p.y / 300) * 100}%` }}
              ></div>
            ))}
            {/* Target text map under canvas */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10 font-bold select-none text-xl pointer-events-none">
              NeuroLearn Eye-Tracking Grid Scan Passage
            </div>
            {/* Coordinate Label */}
            <div className="absolute bottom-xs right-xs bg-white/80 border px-sm py-[2px] rounded text-[10px] text-on-surface-variant">
              X: {currentPoint.x} | Y: {currentPoint.y} ({currentPoint.duration}ms)
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Screening & Assessments</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Review historical cognitive diagnostic outputs and AI findings.</p>
        </div>
      </section>

      {/* Grid of assessments */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Left Column: Assessment History List (col-span-5) */}
        <div className="col-span-1 md:col-span-5 space-y-md">
          <h3 className="font-title-md text-title-md text-on-surface font-semibold pl-xs">Assessment History</h3>
          <div className="space-y-md max-h-[500px] overflow-y-auto pr-xs">
            {assessments.map((a) => {
              const iconName = getCategoryIcon(a.category);
              const colorClass = getCategoryColor(a.category);
              const isSelected = selectedAssessment?.id === a.id;

              return (
                <div
                  key={a.id}
                  onClick={() => {
                    setSelectedAssessmentId(a.id);
                    setShowReplay(false);
                    setIsPlaying(false);
                    setReplayStep(0);
                  }}
                  className={`custom-card p-md cursor-pointer border-l-4 transition-all duration-300 ${
                    isSelected ? "border-l-primary bg-primary-container/5 ring-1 ring-primary/20" : "border-l-transparent hover:bg-surface-container/20"
                  }`}
                >
                  <div className="flex justify-between items-start mb-sm">
                    <span className={`p-xs rounded-lg text-xs font-bold border ${colorClass} flex items-center gap-xs`}>
                      <span className="material-symbols-outlined text-[14px]">{iconName}</span>
                      {a.category}
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant opacity-80">{a.date}</span>
                  </div>
                  <h4 className="font-title-md text-title-md text-on-surface font-semibold truncate">{a.name}</h4>
                  <p className="font-label-sm text-label-sm text-on-surface-variant truncate mt-xs">{a.details}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: AI Explanations & Strength Analysis (col-span-7) */}
        <div className="col-span-1 md:col-span-7">
          {selectedAssessment ? (
            <div className="custom-card p-lg space-y-lg flex flex-col justify-between h-full">
              {/* Card Title */}
              <div>
                <div className="flex items-center justify-between border-b border-outline-variant/10 pb-sm mb-md">
                  <div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">{selectedAssessment.name}</h3>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">Completed: {selectedAssessment.date}</p>
                  </div>
                  <span className={`p-sm rounded-xl flex items-center justify-center shrink-0 border ${getCategoryColor(selectedAssessment.category)}`}>
                    <span className="material-symbols-outlined text-[24px]">
                      {getCategoryIcon(selectedAssessment.category)}
                    </span>
                  </span>
                </div>

                {/* Score Indicators Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-sm mb-lg">
                  {getScoreBadges(selectedAssessment.scores)}
                </div>

                {/* Diagnostics details */}
                <div className="space-y-sm mb-lg">
                  <h4 className="font-title-md text-title-md text-on-surface font-semibold">Diagnostic Performance Details</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed text-sm">
                    {selectedAssessment.details}
                  </p>
                </div>

                {/* AI Explanations */}
                <div className="bg-primary/5 p-md rounded-xl border border-primary/15 space-y-xs mb-lg">
                  <h4 className="font-title-md text-title-md text-primary font-semibold flex items-center gap-xs text-sm">
                    <span className="material-symbols-outlined text-[18px]">psychology</span>
                    AI Assessment Summary & Interpretation
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed text-xs">
                    {selectedAssessment.aiExplanation}
                  </p>
                </div>

                {/* Interventions suggestions addition */}
                <div className="space-y-sm mb-lg">
                  <h4 className="font-title-md text-title-md text-on-surface font-semibold">Clinical Intervention Suggestions</h4>
                  <ul className="space-y-xs">
                    {selectedAssessment.interventions?.map((inv, idx) => (
                      <li key={idx} className="font-body-md text-body-md text-on-surface-variant leading-relaxed text-xs list-decimal list-inside">
                        {inv}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Strength & Weakness Analysis */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-xs">
                  {/* Strengths */}
                  <div className="bg-emerald-50/50 p-md rounded-xl border border-emerald-100/50">
                    <h5 className="font-label-md text-label-md text-emerald-900 font-bold mb-sm flex items-center gap-xs text-xs">
                      <span className="material-symbols-outlined text-emerald-600 text-[16px]">add_circle</span>
                      Strengths Identified
                    </h5>
                    <ul className="space-y-xs">
                      {selectedAssessment.strengths.map((str, idx) => (
                        <li key={idx} className="font-label-sm text-label-sm text-emerald-800 list-disc list-inside text-xs">{str}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Weaknesses */}
                  <div className="bg-red-50/50 p-md rounded-xl border border-red-100/50">
                    <h5 className="font-label-md text-label-md text-red-900 font-bold mb-sm flex items-center gap-xs text-xs">
                      <span className="material-symbols-outlined text-red-600 text-[16px]">remove_circle</span>
                      Weaknesses / Support Areas
                    </h5>
                    <ul className="space-y-xs">
                      {selectedAssessment.weaknesses.map((weak, idx) => (
                        <li key={idx} className="font-label-sm text-label-sm text-red-800 list-disc list-inside text-xs">{weak}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-md border-t border-outline-variant/10 mt-lg flex flex-col sm:flex-row justify-between items-center gap-sm">
                <button
                  onClick={handleStartReplay}
                  className="bg-primary text-white font-title-md py-sm px-md rounded-lg shadow-sm hover:scale-[0.98] active:scale-95 transition-all text-xs flex items-center gap-xs focus:outline-none"
                >
                  <span className="material-symbols-outlined text-[16px]">play_circle</span>
                  Watch Assessment Replay
                </button>
                
                <button
                  onClick={() => setShowComparison(true)}
                  className="bg-secondary text-white font-title-md py-sm px-md rounded-lg shadow-sm hover:scale-[0.98] active:scale-95 transition-all text-xs flex items-center gap-xs focus:outline-none"
                >
                  <span className="material-symbols-outlined text-[16px]">compare_arrows</span>
                  Compare with baseline
                </button>
              </div>
            </div>
          ) : (
            <div className="custom-card p-lg text-center h-full flex flex-col items-center justify-center">
              <span className="material-symbols-outlined text-[48px] text-on-surface-variant/40 mb-md">assignment_late</span>
              <p className="font-body-md text-body-md text-on-surface-variant">Select an assessment to view deep AI analysis.</p>
            </div>
          )}
        </div>
      </div>

      {/* Assessment Replay Modal */}
      {showReplay && (
        <div className="fixed inset-0 bg-on-background/20 backdrop-blur-sm z-[9999] flex items-center justify-center p-md animate-fade-in">
          <div className="bg-white rounded-2xl max-w-xl w-full p-lg border border-outline-variant/30 shadow-2xl relative">
            <button
              onClick={() => {
                setShowReplay(false);
                setIsPlaying(false);
              }}
              className="absolute top-md right-md text-on-surface-variant hover:text-on-background font-bold text-xl focus:outline-none"
            >
              ×
            </button>
            <div className="flex items-center gap-sm mb-md border-b pb-xs">
              <span className="material-symbols-outlined text-primary text-[28px]">movie</span>
              <div>
                <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">Assessment Replay Player</h3>
                <p className="text-[10px] text-on-surface-variant">Reviewing physical scan data in real-time playback</p>
              </div>
            </div>

            {/* Replay display box */}
            <div className="my-md bg-surface p-md rounded-xl border border-outline-variant/10 min-h-[160px]">
              {renderReplayCanvas()}
            </div>

            {/* Player controls */}
            <div className="flex justify-between items-center mt-md pt-sm border-t">
              <div className="flex items-center gap-sm">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-primary text-white p-sm rounded-full flex items-center justify-center hover:scale-[1.02] active:scale-95 transition-all focus:outline-none"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {isPlaying ? "pause" : "play_arrow"}
                  </span>
                </button>
                <span className="text-[11px] text-on-surface-variant">
                  Step {replayStep + 1}
                </span>
              </div>

              {/* Speed Multiplier */}
              <div className="flex gap-xs bg-surface-container-high rounded-full p-[2px]">
                {[1, 2].map((sp) => (
                  <button
                    key={sp}
                    onClick={() => setPlaybackSpeed(sp)}
                    className={`px-sm py-[2px] text-[10px] font-bold rounded-full transition-all ${
                      playbackSpeed === sp ? "bg-white text-on-background shadow-sm" : "text-on-surface-variant"
                    }`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Assessment Comparison Modal */}
      {showComparison && (
        <div className="fixed inset-0 bg-on-background/20 backdrop-blur-sm z-[9999] flex items-center justify-center p-md animate-fade-in" onClick={() => setShowComparison(false)}>
          <div className="bg-white rounded-2xl max-w-xl w-full p-lg border border-outline-variant/30 shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowComparison(false)}
              className="absolute top-md right-md text-on-surface-variant hover:text-on-background font-bold text-xl focus:outline-none"
            >
              ×
            </button>
            <div className="flex items-center gap-sm mb-md border-b pb-xs">
              <span className="material-symbols-outlined text-secondary text-[28px]">compare_arrows</span>
              <div>
                <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">Assessment Longitudinal Comparison</h3>
                <p className="text-[10px] text-on-surface-variant">Comparing Leo's score metrics against cognitive baselines</p>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="space-y-md">
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Here is a summary of Leo's scores compared against the baseline average from April 2026.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left text-on-surface">
                  <thead className="bg-surface-container-high text-[10px] text-on-surface-variant uppercase tracking-wider">
                    <tr>
                      <th className="px-md py-sm rounded-l-lg">Metric Metric</th>
                      <th className="px-md py-sm">April Baseline</th>
                      <th className="px-md py-sm">Current Level</th>
                      <th className="px-md py-sm rounded-r-lg text-emerald-600">Net Improvement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    <tr>
                      <td className="px-md py-sm font-semibold">Reading Comprehension</td>
                      <td className="px-md py-sm">70%</td>
                      <td className="px-md py-sm">94%</td>
                      <td className="px-md py-sm text-emerald-600 font-bold">+24%</td>
                    </tr>
                    <tr>
                      <td className="px-md py-sm font-semibold">Eye Regression Rate</td>
                      <td className="px-md py-sm">18%</td>
                      <td className="px-md py-sm">12%</td>
                      <td className="px-md py-sm text-emerald-600 font-bold">-6% latency drop</td>
                    </tr>
                    <tr>
                      <td className="px-md py-sm font-semibold">Typing Speed</td>
                      <td className="px-md py-sm">18 WPM</td>
                      <td className="px-md py-sm">24 WPM</td>
                      <td className="px-md py-sm text-emerald-600 font-bold">+6 WPM</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div className="bg-emerald-50/50 border border-emerald-100 p-sm rounded-xl text-[10px] text-emerald-950 flex items-start gap-sm">
                <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                <p>
                  <strong>AI Analysis:</strong> Leo demonstrates rapid phonemic recovery. The 24% increase in comprehension is closely linked to foveal stabilization.
                </p>
              </div>
            </div>

            <div className="mt-xl flex justify-end">
              <button
                onClick={() => setShowComparison(false)}
                className="bg-secondary text-white font-title-md py-sm px-lg rounded-lg shadow-sm hover:scale-[0.98] active:scale-95 transition-all text-xs focus:outline-none"
              >
                Close Comparison
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assessments;
