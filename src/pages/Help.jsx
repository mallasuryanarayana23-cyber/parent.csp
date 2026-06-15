import React, { useState } from "react";
import { useApp } from "../context/AppContext";

const Help = () => {
  const { showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketBody, setTicketBody] = useState("");
  const [isSubmittingTicket, setIsSubmittingTicket] = useState(false);

  // AI Help chat state
  const [chatMessages, setChatMessages] = useState([
    { sender: "assistant", text: "Hello! I am the NeuroLearn Support assistant. Ask me anything about foveal eye scans, reading levels, or teacher syncs." }
  ]);
  const [chatInput, setChatInput] = useState("");

  const faqs = [
    { q: "What does foveation stability measure?", a: "Foveation stability maps the child's capability to focus their gaze steadily on a word. Lapses indicate visual fatigue, which is common in early dyslexic patterns." },
    { q: "How are reading risk scores calculated?", a: "The Reading Risk is a combined metric analyzing sight word speed (WPM), phoneme blending latency, and vertical foveal regressions. Low risk represents scores below 25%." },
    { q: "How can I export reports to Mrs. Evelyn Carter?", a: "Navigate to the Reports page, select a monthly summary, and click 'Share with Teacher'. Input Mrs. Carter's email to securely send a HIPAA-certified report link." },
    { q: "What is eye tracking regression?", a: "A regression occurs when the child's gaze double-backs to re-read a word. Minor regressions are typical self-monitoring behaviors, while excessive regression indicates word blending obstacles." }
  ];

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendHelpChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { sender: "user", text: chatInput };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");

    setTimeout(() => {
      // Simulate answer based on keyword search
      const text = chatInput.toLowerCase();
      let reply = "I've logged your question. Our support team typically replies in 15 minutes. Try checking the FAQ panel on the right for immediate answers.";
      if (text.includes("fovea") || text.includes("eye")) {
        reply = "Eye tracking scans foveal coordinates to track jumps. To help, try increasing line-spacing to 2.0x in settings.";
      } else if (text.includes("teacher") || text.includes("share")) {
        reply = "To sync details, utilize the secure dispatch modal on the Reports screen.";
      }
      setChatMessages((prev) => [...prev, { sender: "assistant", text: reply }]);
    }, 800);
  };

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketBody.trim()) {
      showToast("Please fill in all ticket fields", "error");
      return;
    }
    setIsSubmittingTicket(true);
    setTimeout(() => {
      setIsSubmittingTicket(false);
      setTicketSubject("");
      setTicketBody("");
      showToast("Support ticket created! Mrs. Evelyn Carter notified.", "success");
    }, 1000);
  };

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Help & Support</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Resolve platform questions, query FAQs, and file educator support tickets.</p>
        </div>
      </section>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Left Column: AI Assistant Chat & Support Ticket (col-span-7) */}
        <div className="col-span-1 md:col-span-7 space-y-md">
          {/* AI Help Assistant Chat card */}
          <div className="custom-card p-lg flex flex-col justify-between h-[300px]">
            <h3 className="font-title-lg text-title-lg text-on-surface font-semibold flex items-center gap-sm border-b pb-xs border-outline-variant/10">
              <span className="material-symbols-outlined text-primary">support_agent</span>
              Support Assistant
            </h3>

            <div className="flex-1 overflow-y-auto space-y-sm my-md pr-xs">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-md p-sm px-md rounded-xl text-xs ${
                    msg.sender === "user" ? "bg-primary text-white rounded-br-none" : "bg-surface-container border border-outline-variant/20 rounded-bl-none text-on-background"
                  }`}>
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendHelpChat} className="flex gap-sm border-t border-outline-variant/10 pt-sm">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask support about eye scans, settings or reporting..."
                className="flex-1 bg-surface-container border border-outline-variant/30 rounded-lg px-md py-xs text-xs focus:ring-1 focus:ring-primary focus:outline-none"
              />
              <button
                type="submit"
                className="bg-primary text-white text-xs px-md py-xs rounded-lg font-semibold shadow-sm hover:brightness-95 active:scale-95 transition-all focus:outline-none flex items-center gap-xs"
              >
                <span>Ask</span>
                <span className="material-symbols-outlined text-[14px]">send</span>
              </button>
            </form>
          </div>

          {/* Support Ticket Submission Card */}
          <div className="custom-card p-lg space-y-md">
            <h3 className="font-title-lg text-title-lg text-on-surface font-semibold flex items-center gap-sm border-b pb-xs border-outline-variant/10">
              <span className="material-symbols-outlined text-secondary">confirmation_number</span>
              Submit Support Ticket
            </h3>

            <form onSubmit={handleTicketSubmit} className="space-y-sm text-sm">
              <div className="space-y-xs">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Subject</label>
                <input
                  type="text"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  placeholder="e.g. Request to connect Mrs. Carter's spelling targets"
                  required
                  className="w-full bg-surface-container border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              <div className="space-y-xs">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">Ticket Description</label>
                <textarea
                  value={ticketBody}
                  onChange={(e) => setTicketBody(e.target.value)}
                  placeholder="Describe details regarding sensory adjustments or clinician review requests..."
                  rows={3}
                  required
                  className="w-full bg-surface-container border border-outline-variant/35 rounded-lg px-md py-sm text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                ></textarea>
              </div>

              <div className="flex justify-end pt-xs">
                <button
                  type="submit"
                  disabled={isSubmittingTicket}
                  className="bg-secondary text-white text-xs py-sm px-md rounded-lg font-semibold shadow-sm hover:scale-[0.98] active:scale-95 transition-all focus:outline-none flex items-center gap-xs"
                >
                  {isSubmittingTicket ? "Submitting..." : "Submit Ticket"}
                  <span className="material-symbols-outlined text-[14px]">send</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: FAQ Search & Resources (col-span-5) */}
        <div className="col-span-1 md:col-span-5 space-y-md">
          {/* FAQ Search widget */}
          <div className="custom-card p-lg space-y-md flex flex-col justify-between h-full">
            <div className="space-y-md">
              <h3 className="font-title-lg text-title-lg text-on-surface font-semibold flex items-center gap-sm">
                <span className="material-symbols-outlined text-tertiary">quiz</span>
                Knowledge Database FAQ
              </h3>

              {/* Search input bar */}
              <div className="flex items-center bg-surface-container rounded-lg px-md py-xs border">
                <span className="material-symbols-outlined text-on-surface-variant mr-xs text-[18px]">search</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter FAQs (e.g. risk, fovea)..."
                  className="bg-transparent border-none text-xs w-full focus:outline-none outline-none"
                />
              </div>

              {/* Filtered FAQs */}
              <div className="space-y-md max-h-[300px] overflow-y-auto pr-xs">
                {filteredFaqs.length === 0 ? (
                  <p className="text-xs text-on-surface-variant/60 text-center py-md">No FAQs found matching your query.</p>
                ) : (
                  filteredFaqs.map((faq, idx) => (
                    <div key={idx} className="space-y-xs pb-sm border-b border-outline-variant/10 last:border-b-0">
                      <h4 className="font-semibold text-on-background text-xs">{faq.q}</h4>
                      <p className="text-xs text-on-surface-variant leading-relaxed">{faq.a}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
            
            {/* Additional Clinical Resource Links */}
            <div className="pt-md border-t border-outline-variant/10">
              <span className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-sm">Pediatric Resources</span>
              <div className="space-y-xs text-xs">
                <a href="#pediatric-reading" className="flex items-center justify-between p-sm rounded bg-primary-container/10 border text-primary border-primary/15 font-semibold">
                  <span>HIPAA Sensory Pacing Guide.pdf</span>
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
                <a href="#phonetic-blends" className="flex items-center justify-between p-sm rounded bg-secondary-container/10 border text-secondary border-secondary/15 font-semibold">
                  <span>Phonological Dyslexia Markers.pdf</span>
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;
