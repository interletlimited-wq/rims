// Rich demo seed data for RIMS. All mock - no backend.

export const seed = {
  accounts: [
    { id: "acct_gov", role: "government", name: "MoICT / STI Administrator", email: "admin@moict.go.ug", password: "gov123", org: "Ministry of ICT & National Guidance" },
    { id: "acct_uni_mak", role: "university", name: "Makerere University Admin", email: "admin@mak.ac.ug", password: "uni123", universityId: "uni_makerere" },
    { id: "acct_inv", role: "innovator", name: "Brian Kato", email: "brian@innovate.ug", password: "inv123", innovatorId: "inv_1" },
    { id: "acct_hub", role: "hub", name: "Dr. Sarah Nankya", email: "manager@centralhub.go.ug", password: "hub123", hubId: "hub_central" },
    { id: "acct_receiver", role: "receiver", name: "James Okware (Receiver)", email: "receiver@centralhub.go.ug", password: "rec123", hubId: "hub_central" },
    { id: "acct_com_chair", role: "committee", committeeRole: "chair", name: "Dr. Alice Namu (Chair)", email: "chair@centralhub.go.ug", password: "com123", hubId: "hub_central" },
    { id: "acct_com_sec", role: "committee", committeeRole: "secretary", name: "Mr. Henry Wasswa (Secretary)", email: "secretary@centralhub.go.ug", password: "com123", hubId: "hub_central" },
    { id: "acct_com_m1", role: "committee", committeeRole: "member", name: "Mr. Peter Oloya (Member)", email: "peter@centralhub.go.ug", password: "com123", hubId: "hub_central" },
    { id: "acct_com_m2", role: "committee", committeeRole: "member", name: "Ms. Faith Among (Member)", email: "faith@centralhub.go.ug", password: "com123", hubId: "hub_central" },
    { id: "acct_com_m3", role: "committee", committeeRole: "member", name: "Mr. Sam Kato (Member)", email: "samk@centralhub.go.ug", password: "com123", hubId: "hub_central" },
  ],

  hubs: [
    { id: "hub_central", name: "Central Regional Innovation Hub", region: "Central", managerName: "Dr. Sarah Nankya", status: "active", focusAreas: ["Health Tech", "Fintech", "AgriTech"], description: "Anchor hub serving Kampala and the central region.", standards: { dataSharing: "Open within hub, opt-in across hubs", ipPolicy: "Creator-owned, hub holds non-exclusive showcase rights", reportingFrequency: "Quarterly", qualityBenchmark: "Stage-gate review at prototype and pilot", participationCriteria: "Vetted innovators and registered institutions" } },
    { id: "hub_western", name: "Western Regional Innovation Hub", region: "Western", managerName: "Mr. Julius Akampa", status: "active", focusAreas: ["Agriculture", "Renewable Energy", "Tourism"], description: "Supports the western region with agriculture and clean energy.", standards: { dataSharing: "Open within hub", ipPolicy: "Creator-owned", reportingFrequency: "Bi-annual", qualityBenchmark: "Peer review", participationCriteria: "Open to vetted applicants" } },
    { id: "hub_eastern", name: "Eastern Regional Innovation Hub", region: "Eastern", managerName: "Ms. Grace Adongo", status: "active", focusAreas: ["Manufacturing", "Education Tech", "Water & Sanitation"], description: "Industrial-leaning hub fostering manufacturing and edtech.", standards: { dataSharing: "Restricted, MOU-based", ipPolicy: "Negotiated per project", reportingFrequency: "Quarterly", qualityBenchmark: "Industry mentor sign-off", participationCriteria: "Vetted innovators" } },
    { id: "hub_northern", name: "Northern Regional Innovation Hub", region: "Northern", managerName: "Mr. Okello Brian", status: "onboarding", focusAreas: ["AgriTech", "Social Innovation", "Climate Resilience"], description: "Newest hub, focused on climate resilience and social innovation.", standards: { dataSharing: "Open within hub", ipPolicy: "Creator-owned", reportingFrequency: "Quarterly", qualityBenchmark: "Stage-gate review", participationCriteria: "Open to vetted applicants" } },
  ],

  universities: [
    { id: "uni_makerere", name: "Makerere University", region: "Central", status: "active", onboardedAt: "2025-09-01" },
    { id: "uni_mbarara", name: "Mbarara University of Science & Technology", region: "Western", status: "onboarding", onboardedAt: "2026-02-15" },
    { id: "uni_gulu", name: "Gulu University", region: "Northern", status: "onboarding", onboardedAt: "2026-04-10" },
  ],

  innovators: [
    { id: "inv_1", type: "individual", name: "Brian Kato", hubId: "hub_central", status: "approved", workspaceId: "ws_1", applicationStatus: "submitted", profile: { bio: "Mobile health app developer", field: "Health Tech" }, showcase: { projectsDone: [ { id: "sc_a1", title: "ClinicQueue", description: "SMS-based queue system piloted in 3 rural clinics." }, { id: "sc_a2", title: "MamaAlert", description: "Maternal health reminder system via USSD." } ], impact: [ { id: "sc_i1", title: "Reduced wait times", description: "Cut average clinic wait by 40% in pilot sites." } ], industries: ["Healthcare", "Public Sector"], technologies: ["React Native", "Twilio", "Node.js"], researchAreas: ["Digital health", "Health informatics"], clients: ["Mukono District Health Office"] } },
    { id: "inv_2", type: "entity", name: "GreenPower Labs Ltd", hubId: "hub_western", status: "approved", workspaceId: "ws_2", applicationStatus: "submitted", profile: { bio: "Solar microgrid startup", field: "Renewable Energy" }, showcase: { projectsDone: [ { id: "sc_b1", title: "SolarShare Microgrid", description: "Pay-as-you-go community microgrid serving 200 homes." } ], impact: [ { id: "sc_bi1", title: "Clean energy access", description: "Powered 200+ off-grid households in Western Uganda." } ], industries: ["Energy", "AgriTech"], technologies: ["IoT", "Embedded C", "Solar PV"], researchAreas: ["Renewable energy", "Energy storage"], clients: ["Kasese Cooperative"] } },
    { id: "inv_3", type: "individual", name: "Diana Auma", hubId: "hub_central", status: "pending", workspaceId: null, applicationStatus: "submitted", profile: { bio: "Fintech researcher", field: "Fintech" } },
    { id: "inv_4", type: "individual", name: "Moses Tumusiime", hubId: "hub_eastern", status: "pending", workspaceId: null, applicationStatus: "submitted", profile: { bio: "Water purification inventor", field: "Water & Sanitation" } },
    { id: "inv_5", type: "entity", name: "EduReach Africa", hubId: "hub_eastern", status: "approved", workspaceId: "ws_3", applicationStatus: "submitted", profile: { bio: "EdTech social enterprise", field: "Education Tech" } },
    { id: "inv_6", type: "individual", name: "Sandra Nalwoga", hubId: "hub_western", status: "approved", workspaceId: "ws_4", applicationStatus: "submitted", profile: { bio: "Agro-processing innovator", field: "Agriculture" } },
    { id: "inv_7", type: "individual", name: "Joel Ofwono", hubId: "hub_northern", status: "pending", workspaceId: null, applicationStatus: "submitted", profile: { bio: "Climate resilience researcher", field: "Climate" } },
    { id: "inv_8", type: "entity", name: "MakeIT Research Org", hubId: "hub_central", status: "approved", workspaceId: "ws_5", applicationStatus: "submitted", profile: { bio: "Applied manufacturing research", field: "Manufacturing" }, showcase: { projectsDone: [ { id: "sc_c1", title: "Local CNC Tooling", description: "Affordable CNC tooling for small workshops." } ], impact: [ { id: "sc_ci1", title: "Cost reduction", description: "Lowered tooling costs by 60% for 12 SMEs." } ], industries: ["Manufacturing"], technologies: ["CNC", "CAD", "3D printing"], researchAreas: ["Advanced manufacturing"], clients: ["Katwe Metal Workers Assoc."] } },
    { id: "inv_9", type: "individual", name: "Rebecca Atim", hubId: "hub_central", status: "pending", workspaceId: null, applicationStatus: "submitted", profile: { bio: "AgriTech drone mapping", field: "AgriTech" } },
  ],

  projects: [
    { id: "prj_1", ownerId: "inv_1", kind: "innovation", title: "ClinicQueue", summary: "SMS-based clinic queue management for rural health centres.", discipline: "STEM", progress: "prototype", team: ["Brian Kato"], collaborators: ["EduReach Africa"] },
    { id: "prj_2", ownerId: "inv_2", kind: "innovation", title: "SolarShare Microgrid", summary: "Pay-as-you-go community solar microgrid controller.", discipline: "STEM", progress: "testing", team: ["GreenPower Labs"], collaborators: [] },
    { id: "prj_5", ownerId: "inv_8", kind: "research", title: "Local Tooling for Light Manufacturing", summary: "Affordable CNC tooling research.", discipline: "STEM", progress: "idea", team: ["MakeIT Research Org"], collaborators: [] },
  ],

  // ---- Hub mentorship programmes ----
  mentorshipProgrammes: [
    { id: "men_1", hubId: "hub_central", title: "HealthTech Founder Mentorship", mentor: "Dr. Sarah Nankya", slots: 5, applicants: ["inv_1", "inv_3"], description: "12-week founder mentorship for health innovations." },
    { id: "men_2", hubId: "hub_western", title: "Clean Energy Scale-up Clinic", mentor: "Mr. Julius Akampa", slots: 4, applicants: ["inv_2"], description: "Scaling support for renewable energy ventures." },
    { id: "men_3", hubId: "hub_central", title: "Fintech Regulatory Readiness", mentor: "Ms. Aidah Kavuma", slots: 6, applicants: ["inv_3"], description: "Navigating BoU regulation for fintech innovators." },
  ],

  // ---- Hub activities / competitions ----
  activities: [
    { id: "act_1", hubId: "hub_central", title: "National Health Innovation Challenge", type: "competition", deadline: "2026-08-30", participants: ["inv_1"], prize: "UGX 20M + incubation" },
    { id: "act_2", hubId: "hub_eastern", title: "Manufacturing 4.0 Hackathon", type: "challenge", deadline: "2026-07-15", participants: ["inv_5", "inv_8"], prize: "Industry pilot" },
    { id: "act_3", hubId: "hub_central", title: "AgriTech Demo Day", type: "competition", deadline: "2026-09-20", participants: ["inv_9"], prize: "Investor showcase" },
  ],

  // ---- Hub resources / facilities ----
  resources: [
    { id: "res_1", hubId: "hub_central", name: "Prototyping Lab", category: "Facility", availability: "available", notes: "3D printers, electronics bench, soldering." },
    { id: "res_2", hubId: "hub_central", name: "Pitch & Conference Room", category: "Facility", availability: "available", notes: "Seats 40, AV equipped." },
    { id: "res_3", hubId: "hub_central", name: "High-performance Workstation", category: "Equipment", availability: "in-use", notes: "GPU workstation for ML workloads." },
    { id: "res_4", hubId: "hub_eastern", name: "CNC Workshop", category: "Facility", availability: "available", notes: "Light manufacturing tooling." },
  ],

  // ---- Programmes / opportunities distributed through hubs ----
  programmes: [
    { id: "pgm_1", hubId: "hub_central", title: "GoU Innovation Seed Fund (Round 3)", source: "Government of Uganda", type: "Funding", deadline: "2026-07-31", description: "Up to UGX 50M for early-stage innovations." },
    { id: "pgm_2", hubId: "hub_central", title: "Korea-Uganda Digital Skills Fellowship", source: "External (Korea ICT)", type: "Capacity building", deadline: "2026-08-10", description: "8-week fellowship in digital product skills." },
    { id: "pgm_3", hubId: "hub_western", title: "FAO AgriValue Grant", source: "Multilateral (FAO)", type: "Funding", deadline: "2026-09-01", description: "Grants for agriculture value-addition." },
  ],

  // ---- Career guidance (public) ----
  careerPaths: [
    { id: "cp_swe", title: "Software Engineering", discipline: "STEM", description: "Designing and building software systems.", relatedProgrammes: ["BSc Computer Science", "BSc Information Systems"], exampleJobs: ["Software Engineer", "Mobile Developer", "DevOps Engineer"], requiredSkills: ["Programming", "Problem solving", "Systems design"] },
    { id: "cp_data", title: "Data Science & AI", discipline: "STEM", description: "Turning data into insight and intelligent systems.", relatedProgrammes: ["BSc Computer Science", "MSc Computer Science"], exampleJobs: ["Data Scientist", "ML Engineer", "Data Analyst"], requiredSkills: ["Statistics", "Programming", "Machine learning"] },
    { id: "cp_writer", title: "Writing, Media & Communication", discipline: "Humanities", description: "Crafting and shaping narratives across media.", relatedProgrammes: ["BA Literature"], exampleJobs: ["Content Strategist", "Editor", "Communications Officer"], requiredSkills: ["Writing", "Critical thinking", "Research"] },
    { id: "cp_policy", title: "Public Policy & Social Research", discipline: "Humanities", description: "Researching society and shaping policy.", relatedProgrammes: ["BA Literature"], exampleJobs: ["Policy Analyst", "Researcher", "Programme Officer"], requiredSkills: ["Analysis", "Communication", "Research methods"] },
  ],
  guidanceMaterials: [
    { id: "gm_1", title: "Choosing a University Programme: A Starter Guide", type: "guide", discipline: "General", summary: "How to match your interests and strengths to a course." },
    { id: "gm_2", title: "STEM Careers in Uganda: What's in Demand", type: "article", discipline: "STEM", summary: "An overview of high-demand technical careers and their paths." },
    { id: "gm_3", title: "Why the Humanities Matter for Innovation", type: "article", discipline: "Humanities", summary: "How humanities skills drive design, ethics and adoption." },
  ],

  // academic data kept minimal here (used by University console)
  academicNodes: [
    { id: "col_cocis", universityId: "uni_makerere", parentId: null, type: "College", name: "College of Computing & Information Sciences", headStaffId: null },
    { id: "sch_cs", universityId: "uni_makerere", parentId: "col_cocis", type: "School", name: "School of Computing & IT", headStaffId: null },
    { id: "dep_cs", universityId: "uni_makerere", parentId: "sch_cs", type: "Department", name: "Department of Computer Science", headStaffId: null },
    { id: "prog_bsc_cs", universityId: "uni_makerere", parentId: "dep_cs", type: "Programme", name: "BSc Computer Science", headStaffId: null },
    { id: "col_chuss", universityId: "uni_makerere", parentId: null, type: "College", name: "College of Humanities & Social Sciences", headStaffId: null },
    { id: "dep_lit", universityId: "uni_makerere", parentId: "col_chuss", type: "Department", name: "Department of Literature", headStaffId: null },
    { id: "prog_ba_lit", universityId: "uni_makerere", parentId: "dep_lit", type: "Programme", name: "BA Literature", headStaffId: null },
  ],
  staff: [],
  committees: [],
  students: [
    { id: "stu_1", universityId: "uni_makerere", name: "Trevor Mugisha", programmeNodeId: "prog_bsc_cs", level: "undergraduate", year: "2025/2026", status: "active" },
    { id: "stu_3", universityId: "uni_makerere", name: "Samuel Otim", programmeNodeId: "prog_bsc_cs", level: "graduate", year: "2025/2026", status: "active" },
  ],
  independentGroups: [],
  threads: [
    { id: "thread_hub_central", kind: "channel", hubId: "hub_central", name: "Central Hub - Public Channel" },
  ],
  meetings: [
    { id: "mtg_1", hostId: "inv_1", title: "ClinicQueue ↔ MakeIT sync", when: "2026-06-05T14:00:00Z", agenda: "Discuss collaboration on tooling and pilot logistics.", attendees: ["inv_8"], externals: ["partner@health.go.ug"], instant: false, createdAt: "2026-06-01T09:00:00Z" },
  ],
  connections: [
    { id: "conn_seed", from: "inv_1", to: "inv_8", status: "accepted", ts: "2026-05-26T08:00:00Z" },
  ],
  documents: [
    { id: "doc_1", projectId: "prj_1", name: "ClinicQueue_Concept.pdf", type: "PDF", size: "412 KB", encrypted: false, passphrase: null, uploadedAt: "2026-05-15T10:00:00Z" },
    { id: "doc_2", projectId: "prj_1", name: "Pilot_Results.xlsx", type: "Spreadsheet", size: "88 KB", encrypted: true, passphrase: "demo123", uploadedAt: "2026-05-20T09:00:00Z" },
  ],
  forumThreads: [
    { id: "ft_1", hubId: "hub_central", title: "Looking for a co-developer (Flutter)", body: "Building a health app, need a mobile dev to collaborate.", authorId: "inv_1", authorName: "Brian Kato", ts: "2026-05-27T10:00:00Z" },
    { id: "ft_2", hubId: "hub_central", title: "Anyone used the prototyping lab?", body: "How do I book the 3D printers?", authorId: "inv_8", authorName: "MakeIT Research Org", ts: "2026-05-29T14:20:00Z" },
  ],
  forumReplies: [
    { id: "fr_1", threadId: "ft_1", authorId: "inv_8", authorName: "MakeIT Research Org", body: "I might know someone - will connect you.", ts: "2026-05-27T11:30:00Z" },
  ],
  messages: [
    { id: "m1", threadId: "thread_hub_central", senderId: "inv_1", senderName: "Brian Kato", body: "Hello everyone, excited to be part of the hub!", ts: "2026-05-28T08:30:00Z" },
    { id: "m2", threadId: "thread_hub_central", senderId: "inv_8", senderName: "MakeIT Research Org", body: "Welcome Brian! Looking forward to collaborating.", ts: "2026-05-28T09:05:00Z" },
  ],
  researchProcesses: [],
  academicCalendar: {},
};
