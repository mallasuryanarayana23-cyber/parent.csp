import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { LoadingState, ErrorState } from "../components/ui/FeedbackStates";

const Profile = () => {
  const { child, updateProfile, loading, error } = useApp();
  const [activeTab, setActiveTab] = useState("info");

  // Local Form state
  const [formData, setFormData] = useState({
    name: "",
    grade: "",
    school: "",
    parentName: "",
    parentEmail: "",
    parentPhone: "",
    teacher: "",
    classroom: ""
  });

  // Local Goals state for slider tracking
  const [goals, setGoals] = useState([]);

  // Load initial form data
  React.useEffect(() => {
    if (child) {
      setFormData({
        name: child.name || "",
        grade: child.grade || "",
        school: child.school || "",
        parentName: child.parent?.name || "",
        parentEmail: child.parent?.email || "",
        parentPhone: child.parent?.phone || "",
        teacher: child.schoolDetails?.teacher || "",
        classroom: child.schoolDetails?.classroom || ""
      });
      setGoals(child.goals || []);
    }
  }, [child]);

  if (loading) return <LoadingState message="Retrieving user profiles..." />;
  if (error) return <ErrorState message={error} />;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGoalProgressChange = (id, progress) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, progress: parseInt(progress, 10) } : g))
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updatedPayload = {
      name: formData.name,
      grade: formData.grade,
      school: formData.school,
      goals: goals, // Save slider values
      parent: {
        name: formData.parentName,
        email: formData.parentEmail,
        phone: formData.parentPhone,
        relationship: child.parent?.relationship || "Mother"
      },
      schoolDetails: {
        teacher: formData.teacher,
        classroom: formData.classroom,
        principal: child.schoolDetails?.principal || ""
      }
    };
    await updateProfile(updatedPayload);
  };

  // Timeline events representing Leo's developmental journey
  const timelineEvents = [
    { title: "Dyslexia Screening Completed", date: "April 22, 2026", desc: "Screener mapped low dyslexic risk parameters.", icon: "check_circle", color: "text-emerald-500 bg-emerald-50" },
    { title: "Focus Stamina Jumped +5%", date: "May 15, 2026", desc: "Attention threshold extended from 9m to 13m.", icon: "trending_up", color: "text-secondary bg-secondary-container/20" },
    { title: "Phonetic Blending Success", date: "June 12, 2026", desc: "Paragraph speed reached 78 WPM at 94% accuracy.", icon: "star", color: "text-primary bg-primary-container/10" }
  ];

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Header */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Profile & Settings</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Manage child developmental details, parental contacts, and academic profiles.</p>
        </div>
      </section>

      {/* Grid container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Left Column: Form Settings & Journey Timeline (col-span-7) */}
        <div className="col-span-1 md:col-span-7 space-y-md">
          {/* Profile Administration Card */}
          <div className="custom-card p-lg flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center border-b border-outline-variant/10 pb-sm mb-lg">
                <h3 className="font-title-lg text-title-lg text-on-surface font-semibold">Profile Administration</h3>
                
                {/* Profile sub-tabs */}
                <div className="flex gap-xs bg-surface-container-high rounded-full p-[2px] border">
                  <button
                    onClick={() => setActiveTab("info")}
                    className={`px-sm py-[2px] text-xs font-semibold rounded-full capitalize transition-all ${
                      activeTab === "info" ? "bg-white text-on-background shadow-sm" : "text-on-surface-variant"
                    }`}
                  >
                    General
                  </button>
                  <button
                    onClick={() => setActiveTab("school")}
                    className={`px-sm py-[2px] text-xs font-semibold rounded-full capitalize transition-all ${
                      activeTab === "school" ? "bg-white text-on-background shadow-sm" : "text-on-surface-variant"
                    }`}
                  >
                    School
                  </button>
                </div>
              </div>

              {/* Editing Form */}
              <form onSubmit={handleSubmit} className="space-y-md">
                {activeTab === "info" ? (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                      <div className="space-y-xs">
                        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Child Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-surface-container-high border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                      <div className="space-y-xs">
                        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Grade Level</label>
                        <input
                          type="text"
                          name="grade"
                          value={formData.grade}
                          onChange={handleInputChange}
                          className="w-full bg-surface-container-high border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                      <div className="space-y-xs">
                        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Parent / Guardian Name</label>
                        <input
                          type="text"
                          name="parentName"
                          value={formData.parentName}
                          onChange={handleInputChange}
                          className="w-full bg-surface-container-high border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                      <div className="space-y-xs">
                        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Parent Email</label>
                        <input
                          type="email"
                          name="parentEmail"
                          value={formData.parentEmail}
                          onChange={handleInputChange}
                          className="w-full bg-surface-container-high border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-xs max-w-xs">
                      <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Parent Contact Phone</label>
                      <input
                        type="text"
                        name="parentPhone"
                        value={formData.parentPhone}
                        onChange={handleInputChange}
                        className="w-full bg-surface-container-high border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-xs">
                      <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">School Name</label>
                      <input
                        type="text"
                        name="school"
                        value={formData.school}
                        onChange={handleInputChange}
                        className="w-full bg-surface-container-high border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                      <div className="space-y-xs">
                        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Assigned Teacher</label>
                        <input
                          type="text"
                          name="teacher"
                          value={formData.teacher}
                          onChange={handleInputChange}
                          className="w-full bg-surface-container-high border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                      <div className="space-y-xs">
                        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Classroom Code</label>
                        <input
                          type="text"
                          name="classroom"
                          value={formData.classroom}
                          onChange={handleInputChange}
                          className="w-full bg-surface-container-high border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="pt-md border-t border-outline-variant/10 flex justify-end">
                  <button
                    type="submit"
                    className="bg-primary text-white font-title-md py-sm px-lg rounded-lg shadow-sm hover:scale-[0.98] active:scale-95 transition-all text-xs focus:outline-none"
                  >
                    Save Profile Settings
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Learning Journey Timeline */}
          <div className="custom-card p-lg space-y-md">
            <h3 className="font-title-md text-title-md text-on-surface font-semibold">Learning Journey Timeline</h3>
            <div className="relative pl-md border-l border-outline-variant/30 space-y-md ml-sm">
              {timelineEvents.map((ev, idx) => (
                <div key={idx} className="relative space-y-xs">
                  {/* Timeline point dot */}
                  <span className={`absolute -left-[27px] top-1 material-symbols-outlined rounded-full p-[2px] text-base ${ev.color}`}>
                    {ev.icon}
                  </span>
                  <div className="flex justify-between items-center">
                    <h4 className="font-label-md text-label-md text-on-surface font-bold text-xs">{ev.title}</h4>
                    <span className="text-[10px] text-on-surface-variant">{ev.date}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{ev.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Profile Widgets (col-span-5) */}
        <div className="col-span-1 md:col-span-5 space-y-md">
          {/* Cognitive Profile mappings card */}
          <div className="custom-card p-lg space-y-md">
            <h3 className="font-title-md text-title-md text-on-surface font-semibold">Developmental Profile</h3>
            
            {/* Learning style */}
            <div className="space-y-xs">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Learning Style</span>
              <div className="flex items-center gap-xs text-primary bg-primary-container/10 p-sm rounded-lg border border-primary/10">
                <span className="material-symbols-outlined text-[18px]">psychology</span>
                <span className="text-xs font-semibold">{child?.learningStyle}</span>
              </div>
            </div>

            {/* Strengths */}
            <div className="space-y-xs">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Cognitive Strengths</span>
              <div className="flex flex-wrap gap-xs">
                {child?.strengthProfile?.map((str, idx) => (
                  <span key={idx} className="bg-emerald-50 text-emerald-800 text-[11px] font-semibold px-md py-xs rounded-full border border-emerald-100">
                    {str}
                  </span>
                ))}
              </div>
            </div>

            {/* Weaknesses */}
            <div className="space-y-xs">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Clinical Support Areas</span>
              <div className="flex flex-wrap gap-xs">
                {child?.weaknessProfile?.map((wk, idx) => (
                  <span key={idx} className="bg-red-50 text-red-800 text-[11px] font-semibold px-md py-xs rounded-full border border-red-100">
                    {wk}
                  </span>
                ))}
              </div>
            </div>

            {/* Probability Metrics */}
            <div className="space-y-xs pt-xs border-t border-outline-variant/10">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Probability Metrics</span>
              <div className="space-y-sm text-xs text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Dyslexia probability</span>
                  <span className="font-semibold text-emerald-600">{child?.riskProfile?.dyslexiaProb}</span>
                </div>
                <div className="flex justify-between">
                  <span>ADHD focus variance</span>
                  <span className="font-semibold text-secondary">{child?.riskProfile?.adhdProb}</span>
                </div>
                <div className="flex justify-between">
                  <span>Sensory profile</span>
                  <span className="font-semibold text-on-background">{child?.riskProfile?.sensorySens}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Goal sliders card */}
          <div className="custom-card p-lg space-y-md">
            <h3 className="font-title-md text-title-md text-on-surface font-semibold">Progressive Goals</h3>
            <div className="space-y-md">
              {goals.map((goal) => (
                <div key={goal.id} className="space-y-xs">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-on-surface truncate pr-md">{goal.title}</span>
                    <span className="text-primary shrink-0">{goal.progress}%</span>
                  </div>
                  
                  {/* Slider to adjust progressive goals */}
                  <div className="flex items-center gap-sm">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={goal.progress}
                      onChange={(e) => handleGoalProgressChange(goal.id, e.target.value)}
                      className="w-full h-1 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                  <span className="text-[10px] text-on-surface-variant/80 block">Target: {goal.targetDate}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
