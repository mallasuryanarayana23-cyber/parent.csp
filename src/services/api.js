// Advanced API Service for NeuroLearn Parent Portal

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Detailed developmental data model
const mockDb = {
  child: {
    id: "child-leo",
    name: "Leo Richards",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3NgfED0pmEX-9unNyi6DtlSwDvVyMDYylYvvGyAF_6IeHrhRk4H0eQDyfMtxXJwLETjYd67n9YIinS1I9wejaBZLXieygYHKK2-TfR_Huxk5kLxaOKQqNDiO7lIEND04jmq3U1bsIzV4e9rCCmEBS8CBdHfkvxGwpI-7Urxr6YyD5dK5k_ISVFKFskjRiHg8tyxe1W8jhlOL_pCrxh5QLJRV2mEbrOm-Iu1dLWY5OYy0LdpPsPr8RLxdrIIL4enSDiI-xfW9_iJI",
    grade: "2nd Grade",
    school: "Bluebird Elementary",
    activeDays: 14,
    totalDays: 15,
    activitiesCount: 124,
    learningStyle: "Visual-Spatial Learner",
    strengthProfile: ["Visual Pattern Matching", "Spatial Relations", "Auditory Word Discrimination"],
    weaknessProfile: ["Phoneme-Grapheme Blending", "Rapid Automated Naming", "Saccadic Focus Pacing"],
    riskProfile: {
      dyslexiaProb: "Low (12%)",
      adhdProb: "Mild Focus Deficit",
      sensorySens: "Light & Screen Fatigue"
    },
    goals: [
      { id: "g1", title: "Reach Level 3 Reading Fluency", targetDate: "Oct 2026", progress: 68 },
      { id: "g2", title: "Complete 10 Focus Training Sessions", targetDate: "Jul 2026", progress: 90 },
      { id: "g3", title: "Improve Typographic Speed by 15%", targetDate: "Dec 2026", progress: 45 }
    ],
    achievements: [
      { id: "a1", icon: "emoji_events", title: "10-Day Streak", description: "Completed learning exercises daily" },
      { id: "a2", icon: "menu_book", title: "Phonics Master", description: "Decoded 100 complex words correctly" },
      { id: "a3", icon: "psychology", title: "Focus Champion", description: "Sustained focus over 15 minutes" }
    ],
    milestones: [
      { id: "m1", title: "Level 3 Fluency Achievement", date: "Oct 24, 2026", status: "Projected", icon: "flag" },
      { id: "m2", title: "Clinical Screening Review", date: "Nov 02, 2026", status: "Scheduled", icon: "event" },
      { id: "m3", title: "Sensory Typing Level 1", date: "Jun 10, 2026", status: "Completed", icon: "check_circle" }
    ],
    parent: {
      name: "Sarah Richards",
      email: "sarah.richards@example.com",
      phone: "+1 (555) 019-2834",
      relationship: "Mother"
    },
    schoolDetails: {
      principal: "Dr. Arthur Vance",
      teacher: "Mrs. Evelyn Carter",
      classroom: "Room 12B"
    }
  },

  dashboard: {
    healthScore: 89, // Child Learning Health Score
    readingRisk: 12,
    attentionScore: 88,
    overallGrade: "A-",
    streakCount: 8,
    growthVelocity: "+4.2%", // Growth Velocity index
    aiParentInsights: [
      {
        id: "insight-1",
        type: "success",
        text: "Leo's visual processing speed has improved by 14% this week. He is excellent at recognizing spatial patterns."
      },
      {
        id: "insight-2",
        type: "info",
        text: "Attention drops typically occur after 12 minutes of continuous reading. Consider introducing micro-breaks."
      },
      {
        id: "insight-3",
        type: "warning",
        text: "Voice modulation during phonemic exercises showed slight hesitation on multi-syllabic vowel sounds."
      }
    ],
    weeklySummary: {
      hoursSpent: 5.2,
      completedExercises: 18,
      accuracyRate: "91%",
      description: "Leo had a highly productive week. His focus sessions were highly consistent, particularly in the mornings. Reading speed increased by 5 words per minute."
    },
    monthlySummary: {
      hoursSpent: 21.8,
      completedExercises: 74,
      accuracyRate: "89%",
      description: "Throughout June, Leo maintained an 89% consistency rate. Reading fluency jumped from Level 2.1 to 2.4. Phonic retention showed minor drops on Tuesdays, indicating potential fatigue."
    },
    dailyRecommendations: [
      {
        id: "rec-1",
        title: "Sound Hunt Game",
        duration: "10 mins",
        type: "Phonemic awareness",
        description: "Hide objects around the room that start with the 'sh' or 'ch' sound. Have Leo call them out.",
        points: 50
      },
      {
        id: "rec-2",
        title: "Focus Circle Fixation",
        duration: "5 mins",
        type: "Attention Training",
        description: "Watch a bouncing green dot on screen without moving eyes. Helps train visual attention.",
        points: 30
      }
    ],
    growthTimeline: [
      { month: "Jan", reading: 40, focus: 50, memory: 45, coordination: 55, isForecast: false },
      { month: "Feb", reading: 45, focus: 55, memory: 48, coordination: 58, isForecast: false },
      { month: "Mar", reading: 58, focus: 52, memory: 55, coordination: 60, isForecast: false },
      { month: "Apr", reading: 72, focus: 68, memory: 65, coordination: 64, isForecast: false },
      { month: "May", reading: 85, focus: 78, memory: 75, coordination: 70, isForecast: false },
      { month: "Jun", reading: 95, focus: 82, memory: 80, coordination: 78, isForecast: false },
      // Forecast Data points
      { month: "Jul", reading: 99, focus: 85, memory: 83, coordination: 81, isForecast: true },
      { month: "Aug", reading: 104, focus: 87, memory: 85, coordination: 84, isForecast: true },
      { month: "Sep", reading: 110, focus: 90, memory: 88, coordination: 87, isForecast: true }
    ],
    aiSuggestions: [
      "Set a dedicated study workspace with natural daylight to reduce eye strain.",
      "Praise effort over correct answers to encourage resilience in phonological tasks.",
      "Try interactive storytelling where Leo dictates and you type out the characters."
    ]
  },

  assessments: {
    history: [
      {
        id: "as-1",
        name: "Reading & Phonological Assessment",
        date: "Jun 12, 2026",
        status: "Completed",
        category: "Reading",
        scores: { riskScore: 12, speed: "78 WPM", accuracy: "94%" },
        details: "Leo demonstrated excellent comprehension and word decoding. Slight deceleration noticed in pseudoword reading, showing minor phonetic processing delays.",
        aiExplanation: "The assessment shows that Leo processes text visually rather than audibly. He relies heavily on spelling patterns rather than phoneme-grapheme conversions. This explains his fast speed on known words but slowing down on new words.",
        strengths: ["Sight word vocabulary", "Paragraph reading comprehension"],
        weaknesses: ["Blending phonemes", "Pseudoword decoding"],
        interventions: [
          "Practice daily 5-minute onset-rime blending activities (e.g. c-at).",
          "Use color-coded letters (consonants blue, vowels red) during exercises.",
          "Adopt a large sans-serif font setting (e.g., OpenDyslexic or Comic Sans) at 16pt minimum."
        ],
        replayData: {
          type: "reading",
          text: "The quick brown fox jumps over the lazy dog.",
          steps: [
            { wordIndex: 0, duration: 150, regression: false },
            { wordIndex: 1, duration: 180, regression: false },
            { wordIndex: 2, duration: 250, regression: false },
            { wordIndex: 3, duration: 450, regression: true }, // Hesitation
            { wordIndex: 2, duration: 200, regression: true }, // Regressed back
            { wordIndex: 3, duration: 220, regression: false },
            { wordIndex: 4, duration: 160, regression: false },
            { wordIndex: 5, duration: 140, regression: false },
            { wordIndex: 6, duration: 190, regression: false },
            { wordIndex: 7, duration: 320, regression: false },
            { wordIndex: 8, duration: 280, regression: false }
          ]
        }
      },
      {
        id: "as-2",
        name: "Auditory Voice Feedback Scan",
        date: "May 28, 2026",
        status: "Completed",
        category: "Voice",
        scores: { clarity: "89%", responseTime: "0.6s", variance: "Low" },
        details: "High pitch accuracy, clear articulation. Mild struggle with voice inflection when encountering punctuation marks like question tags.",
        aiExplanation: "Leo's voice feedback highlights excellent phonological loop storage, meaning he remembers instructions well. The delay in response to punctuation is linked to a visual scanning lag, not cognitive voice capability.",
        strengths: ["Auditory sentence repetition", "Vowel articulation clarity"],
        weaknesses: ["Intonation adjustment", "Speed of articulation transition"],
        interventions: [
          "Engage in echo-reading where you read a sentence with exaggeration, and Leo repeats it.",
          "Use sound-matching tasks to build phonemic manipulation agility.",
          "Integrate micro-speech timers to reward prompt oral answers."
        ],
        replayData: {
          type: "voice",
          samples: [
            { time: 0.1, pitch: 220, decibel: 45 },
            { time: 0.3, pitch: 230, decibel: 55 },
            { time: 0.5, pitch: 225, decibel: 50 },
            { time: 0.7, pitch: 190, decibel: 30 }, // Hesitation drop
            { time: 0.9, pitch: 240, decibel: 60 },
            { time: 1.1, pitch: 250, decibel: 62 },
            { time: 1.3, pitch: 245, decibel: 58 }
          ]
        }
      },
      {
        id: "as-3",
        name: "Typing and Motor Control test",
        date: "May 10, 2026",
        status: "Completed",
        category: "Typing",
        scores: { speedWpm: 24, accuracyRate: "90%", keyStrayErrorRate: "4%" },
        details: "Strong hand-eye coordination. Left-hand key transitions are 8% slower than right-hand transitions.",
        aiExplanation: "His fine motor typing scan is highly normative for a 2nd grader. The discrepancy between hands indicates minor lateral motor planning variations, which are typical and usually self-correct.",
        strengths: ["Spacebar rhythm", "Visual key tracking"],
        weaknesses: ["Left hand outer columns (Q, A, Z keys)", "Double key strike pace"],
        interventions: [
          "Utilize ergonomic keyboards with larger key structures.",
          "Play hand-gymnastics and clay modeling games to reinforce left-hand thumb-finger opposition.",
          "Limit typing assessments to 8 minutes to avoid muscular fatigue."
        ],
        replayData: {
          type: "typing",
          keys: [
            { key: "T", latency: 200, correct: true },
            { key: "h", latency: 150, correct: true },
            { key: "e", latency: 180, correct: true },
            { key: " ", latency: 100, correct: true },
            { key: "q", latency: 450, correct: true }, // Left hand latency delay
            { key: "u", latency: 120, correct: true },
            { key: "x", latency: 320, correct: false }, // Typo
            { key: "backspace", latency: 110, correct: true },
            { key: "i", latency: 140, correct: true },
            { key: "c", latency: 170, correct: true },
            { key: "k", latency: 190, correct: true }
          ]
        }
      },
      {
        id: "as-4",
        name: "Infrared Eye Tracking Scan",
        date: "Apr 22, 2026",
        status: "Completed",
        category: "Eye Tracking",
        scores: { fixationStability: "High", saccadicJumps: "Normal", regressionsRate: "12%" },
        details: "Eye saccades are linear with occasional regression (back-tracking) during line changes. Perfect tracking on larger print sizes.",
        aiExplanation: "The eye tracking map shows stable foveation (focusing on words). Occasional regressions are typical as he double-checks meaning, reflecting a self-monitoring reading behavior, which is a strength.",
        strengths: ["Horizontal word tracking", "Stable gaze duration"],
        weaknesses: ["Vertical line transitions", "Small font tracking accuracy"],
        interventions: [
          "Incorporate a physical visual tracker card or pointer when reading print books.",
          "Increase text line spacing to 2.0x in learning interfaces.",
          "Play visual tracking games (e.g. follow-the-laser-pointer) 3 times weekly."
        ],
        replayData: {
          type: "eyetracking",
          points: [
            { x: 100, y: 150, duration: 180 },
            { x: 180, y: 150, duration: 200 },
            { x: 260, y: 152, duration: 220 },
            { x: 340, y: 154, duration: 400 }, // Fixation focus
            { x: 260, y: 151, duration: 160 }, // Regression jump back
            { x: 420, y: 155, duration: 250 },
            { x: 500, y: 158, duration: 210 },
            { x: 110, y: 220, duration: 350 }  // Row jump down
          ]
        }
      }
    ]
  },

  reports: [
    {
      id: "rep-1",
      title: "May 2026 Cognitive Summary Report",
      type: "Monthly Reports",
      date: "Jun 01, 2026",
      summary: "This report details Leo's development in focus endurance and reading speed. Reading risk remains low at 12% with a 5% increase in focus.",
      aiSummary: "Leo is displaying an upward trajectory in vocabulary retention. The implementation of the evening 'Sound Hunt' games has directly correlated with a 15% reduction in phonetic blending hesitation.",
      learningStory: "Leo showed stellar confidence this month. During reading trials, he laughed and clapped when solving the 'sh' phoneme match. His anxiety regarding long sentences is dropping.",
      roadmap: [
        { phase: "Phase 1: Blending agility", task: "Work on 3-syllable sight blends" },
        { phase: "Phase 2: Typographic stamina", task: "Extend keyboard exercises to 12 minutes" }
      ],
      fileUrl: "#download-rep-1",
      fileSize: "2.4 MB"
    },
    {
      id: "rep-2",
      title: "Q2 Progress Assessment Report",
      type: "Progress Reports",
      date: "May 15, 2026",
      summary: "Comprehensive multi-domain assessment covering reading, writing, and fine motor skills. Showcases consistent performance with A- average.",
      aiSummary: "Cross-domain coordination is high. Focus drills have successfully extended his continuous concentration threshold from 9 minutes to 13 minutes.",
      learningStory: "Leo responded enthusiastically to game-like interfaces. Keyboards felt less like work and more like play, contributing to faster left-hand motor coordination.",
      roadmap: [
        { phase: "Phase 1: Attention Stability", task: "Sustain eye tracking for 15 minutes" },
        { phase: "Phase 2: Articulation pacing", task: "Read aloud complex punctuation marks" }
      ],
      fileUrl: "#download-rep-2",
      fileSize: "4.8 MB"
    },
    {
      id: "rep-3",
      title: "Dyslexia Risk Screening Report",
      type: "Assessment Reports",
      date: "Apr 22, 2026",
      summary: "Standardized developmental screener indicating very low probability of structural reading issues.",
      aiSummary: "Phonological awareness is sound. Minor regressions in reading scans are indicative of self-correction behaviors rather than processing blockages.",
      learningStory: "This screening confirmed that Leo's hurdles are minor. The child felt relaxed during foveal tests, exhibiting excellent comprehension.",
      roadmap: [
        { phase: "Phase 1: Gaze control training", task: "Complete foveal tracking games" },
        { phase: "Phase 2: Auditory loop review", task: "Repeat multisyllabic sentences" }
      ],
      fileUrl: "#download-rep-3",
      fileSize: "1.9 MB"
    }
  ],

  notifications: [
    { id: "n-1", message: "New AI Parent Insight generated for Leo's Reading Progress.", read: false, time: "2 hours ago", icon: "psychology", color: "text-primary" },
    { id: "n-2", message: "Mrs. Evelyn Carter uploaded a classroom note.", read: false, time: "1 day ago", icon: "school", color: "text-secondary" },
    { id: "n-3", message: "Weekly Learning Summary is ready to view.", read: true, time: "2 days ago", icon: "description", color: "text-tertiary" },
    { id: "n-4", message: "Attention Score reached a new high of 88/100!", read: true, time: "3 days ago", icon: "star", color: "text-amber-500" }
  ]
};

// Simulated AI Parent Coach replies
const coachReplies = [
  "Hi Sarah! Based on Leo's recent voice scans, he is doing great with sound articulation, but sometimes hesitates on complex vowels. Try playing 'Vowel Rhyme' for 5 minutes today.",
  "Hello! Leo's eye tracking regressions are at 12%, which is quite normal. To help with his row transitions, try placing a ruler under the line he is reading.",
  "Great question! A 10-day learning streak shows high consistency. I suggest focusing on short 10-minute kinetic tasks today to prevent screen eye-fatigue."
];

let coachReplyIndex = 0;

export const apiService = {
  async getChildProfile() {
    await sleep(400);
    return { ...mockDb.child };
  },

  async updateChildProfile(profileData) {
    await sleep(600);
    mockDb.child = {
      ...mockDb.child,
      ...profileData,
      parent: { ...mockDb.child.parent, ...profileData.parent },
      schoolDetails: { ...mockDb.child.schoolDetails, ...profileData.schoolDetails }
    };
    return { ...mockDb.child };
  },

  async getDashboardData() {
    await sleep(500);
    return {
      childSummary: {
        activeDays: mockDb.child.activeDays,
        totalDays: mockDb.child.totalDays,
        activitiesCount: mockDb.child.activitiesCount
      },
      ...mockDb.dashboard
    };
  },

  async getAssessments() {
    await sleep(450);
    return [...mockDb.assessments.history];
  },

  async getReports() {
    await sleep(400);
    return [...mockDb.reports];
  },

  async getNotifications() {
    await sleep(200);
    return [...mockDb.notifications];
  },

  async markNotificationAsRead(id) {
    mockDb.notifications = mockDb.notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    return [...mockDb.notifications];
  },

  async clearAllNotifications() {
    mockDb.notifications = [];
    return [];
  },

  // Interactive AI Coach API simulation
  async sendCoachMessage(chatHistory) {
    await sleep(1000);
    const reply = coachReplies[coachReplyIndex % coachReplies.length];
    coachReplyIndex++;
    return {
      sender: "coach",
      text: reply,
      time: "Just now"
    };
  },

  // Share with Teacher simulation
  async shareReportWithTeacher(reportId, email, note) {
    await sleep(800);
    if (!email.includes("@")) {
      throw new Error("Invalid email address.");
    }
    return {
      success: true,
      message: `Report successfully dispatched to teacher at ${email}`
    };
  }
};
