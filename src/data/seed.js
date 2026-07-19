// Rich demo seed data for RIMS. All mock - no backend.

export const seed = {
  accounts: [
    { id: "acct_gov", role: "government", name: "MoICT / STI Administrator", email: "admin@moict.go.ug", password: "gov123", org: "Ministry of ICT & National Guidance", status: "active", createdAt: "2025-08-01", lastActive: "2026-07-19" },
    { id: "acct_uni_mak", role: "university", name: "Makerere University Admin", email: "admin@mak.ac.ug", password: "uni123", universityId: "uni_makerere", status: "active", createdAt: "2025-09-01", lastActive: "2026-07-18" },
    { id: "acct_uni_mbarara", role: "university", name: "Mbarara UST Admin", email: "admin@must.ac.ug", password: "uni123", universityId: "uni_mbarara", status: "active", createdAt: "2026-02-15", lastActive: "2026-07-10" },
    { id: "acct_uni_gulu", role: "university", name: "Gulu University Admin", email: "admin@gu.ac.ug", password: "uni123", universityId: "uni_gulu", status: "onboarding", createdAt: "2026-04-10", lastActive: "2026-07-02" },
    { id: "acct_tvet", role: "tvet", name: "Nakawa VTI Admin", email: "admin@nvti.ac.ug", password: "tvet123", tvetId: "tvet_nakawa", status: "active", createdAt: "2025-10-05", lastActive: "2026-07-17" },
    { id: "acct_tvet2", role: "tvet", name: "Elgon Technical Admin", email: "admin@eti.ac.ug", password: "tvet123", tvetId: "tvet_elgon", status: "active", createdAt: "2026-03-20", lastActive: "2026-07-12" },
    { id: "acct_inv", role: "innovator", name: "Brian Kato", email: "brian@innovate.ug", password: "inv123", innovatorId: "inv_1", status: "active", createdAt: "2026-01-12", lastActive: "2026-07-19" },
    { id: "acct_inv_susp", role: "innovator", name: "Kenneth Ssali", email: "kenneth@innovate.ug", password: "inv123", innovatorId: null, status: "suspended", createdAt: "2026-02-02", lastActive: "2026-05-30" },
    { id: "acct_hub", role: "hub", name: "Dr. Sarah Nankya", email: "manager@centralhub.go.ug", password: "hub123", hubId: "hub_central", status: "active", createdAt: "2025-09-10", lastActive: "2026-07-18" },
    { id: "acct_receiver", role: "receiver", name: "James Okware (Receiver)", email: "receiver@centralhub.go.ug", password: "rec123", hubId: "hub_central", status: "active", createdAt: "2025-09-15", lastActive: "2026-07-16" },
    { id: "acct_com_chair", role: "committee", committeeRole: "chair", name: "Dr. Alice Namu (Chair)", email: "chair@centralhub.go.ug", password: "com123", hubId: "hub_central", status: "active", createdAt: "2025-09-15", lastActive: "2026-07-15" },
    { id: "acct_com_sec", role: "committee", committeeRole: "secretary", name: "Mr. Henry Wasswa (Secretary)", email: "secretary@centralhub.go.ug", password: "com123", hubId: "hub_central", status: "active", createdAt: "2025-09-15", lastActive: "2026-07-14" },
    { id: "acct_com_m1", role: "committee", committeeRole: "member", name: "Mr. Peter Oloya (Member)", email: "peter@centralhub.go.ug", password: "com123", hubId: "hub_central", status: "active", createdAt: "2025-09-16", lastActive: "2026-07-11" },
    { id: "acct_com_m2", role: "committee", committeeRole: "member", name: "Ms. Faith Among (Member)", email: "faith@centralhub.go.ug", password: "com123", hubId: "hub_central", status: "active", createdAt: "2025-09-16", lastActive: "2026-07-09" },
    { id: "acct_com_m3", role: "committee", committeeRole: "member", name: "Mr. Sam Kato (Member)", email: "samk@centralhub.go.ug", password: "com123", hubId: "hub_central", status: "active", createdAt: "2025-09-16", lastActive: "2026-07-08" },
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

    // ---- Live hub-admission workflow: three applications seeded at three stages so the four-console workflow is visible without registering ----
    // Stage 1: awaiting intake in the Application Receiver console
    {
      id: "inv_app1", type: "individual", name: "Grace Nakato", hubId: "hub_central",
      status: "pending", workspaceId: null, applicationStatus: "submitted", workflowStage: "receiver",
      profile: { kind: "individual", field: "Health Tech", contact: "grace.nakato@example.ug", location: "Kampala", bio: "Nurse and health-informatics innovator." },
      application: {
        innovationTitle: "TeleClinic Uganda", discipline: "STEM", stage: "Prototype",
        summary: "A teleconsultation platform connecting rural patients to doctors over low-bandwidth video and USSD.",
        problem: "Rural health centres are understaffed and patients travel hours to see a doctor, delaying urgent care.",
        why: "Central Hub's health-tech focus and prototyping lab are the right fit to pilot and refine the platform.",
        support: ["Mentorship", "Funding", "Workspace / Facilities"],
        team: "Grace Nakato, Isaac Mwesigwa", links: "teleclinic.ug", progress: "Working prototype tested with two clinics.",
        submittedAt: "2026-07-15T09:20:00Z",
      },
    },
    // Stage 2: forwarded and with the Review Committee, with recorded assessments
    {
      id: "inv_app2", type: "entity", name: "PayFarm Ltd", hubId: "hub_central",
      status: "pending", workspaceId: null, applicationStatus: "submitted", workflowStage: "committee_review",
      profile: { kind: "entity", representative: "Ronald Kaggwa", sector: "Fintech / AgriTech", regNo: "URSB-2024-118342", yearFounded: "2023", contact: "hello@payfarm.ug", location: "Kampala", bio: "Digital wallet and input-credit platform for smallholder farmers." },
      application: {
        innovationTitle: "PayFarm Wallet", discipline: "STEM", stage: "Testing / Pilot",
        summary: "A mobile wallet that lets farmers save, receive payments and access input credit scored on their sales history.",
        problem: "Smallholder farmers are unbanked and cannot access affordable credit for seeds and fertiliser.",
        why: "Central Hub's fintech mentorship and regulatory-readiness programme match our BoU compliance needs.",
        support: ["Funding", "Mentorship", "Networking"],
        team: "Ronald Kaggwa, Diana Aceng, Paul Mugume", links: "payfarm.ug", progress: "Piloted with 300 farmers in Mukono and Wakiso.",
        submittedAt: "2026-07-08T11:00:00Z",
      },
      review: {
        receivedBy: "James Okware (Receiver)", receivedAt: "2026-07-09T08:30:00Z",
        votes: [
          { by: "Dr. Alice Namu (Chair)", decision: "recommend", comment: "Strong traction and a clear regulatory path. Recommend.", at: "2026-07-11T10:15:00Z" },
          { by: "Mr. Henry Wasswa (Secretary)", decision: "recommend", comment: "Well-scoped pilot with real farmer adoption.", at: "2026-07-11T10:40:00Z" },
        ],
      },
    },
    // Stage 3: passed committee, awaiting Hub Manager final approval
    {
      id: "inv_app3", type: "individual", name: "Daniel Ssemwanga", hubId: "hub_central",
      status: "pending", workspaceId: null, applicationStatus: "submitted", workflowStage: "manager_decision",
      profile: { kind: "individual", field: "AgriTech", contact: "daniel.ssemwanga@example.ug", location: "Kampala", bio: "Agricultural engineer building low-cost crop sensors." },
      application: {
        innovationTitle: "CropSense Soil Monitor", discipline: "STEM", stage: "Prototype",
        summary: "Solar-powered soil-moisture and nutrient sensors that send irrigation advice to farmers by SMS.",
        problem: "Farmers over- or under-irrigate because they lack affordable soil data, cutting yields.",
        why: "Central Hub's agritech network and demo-day access will help validate and distribute the sensors.",
        support: ["Equipment", "Funding", "Training"],
        team: "Daniel Ssemwanga, Rachel Nabirye", links: "cropsense.ug", progress: "Field-tested on five farms over one season.",
        submittedAt: "2026-06-28T07:45:00Z",
      },
      review: {
        receivedBy: "James Okware (Receiver)", receivedAt: "2026-06-29T09:00:00Z",
        votes: [
          { by: "Dr. Alice Namu (Chair)", decision: "recommend", comment: "Practical, affordable and field-validated.", at: "2026-07-02T09:30:00Z" },
          { by: "Mr. Henry Wasswa (Secretary)", decision: "recommend", comment: "Clear impact on yields.", at: "2026-07-02T09:45:00Z" },
          { by: "Mr. Peter Oloya (Member)", decision: "recommend", comment: "Supports smallholder productivity directly.", at: "2026-07-02T10:00:00Z" },
          { by: "Ms. Faith Among (Member)", decision: "not_recommend", comment: "Would like a clearer go-to-market plan.", at: "2026-07-02T10:10:00Z" },
          { by: "Mr. Sam Kato (Member)", decision: "recommend", comment: "Strong technical prototype.", at: "2026-07-02T10:20:00Z" },
        ],
        minutes: "Committee reviewed the CropSense application on 2 Jul 2026. Four of five members recommended admission, with one reservation pending a clearer go-to-market plan. The chair consolidated in favour of forwarding to the Hub Manager.",
        minutesFile: "committee-minutes.pdf",
        minutesBy: "Mr. Henry Wasswa (Secretary)", minutesAt: "2026-07-02T11:00:00Z",
        chairDecision: "forward",
        chairNote: "Committee recommends admission by a 4-1 majority. Forwarding for final approval.",
        chairBy: "Dr. Alice Namu (Chair)", chairAt: "2026-07-02T11:30:00Z",
      },
    },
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
    { id: "col_cocis", universityId: "uni_makerere", parentId: null, type: "College", name: "College of Computing & Information Sciences", headStaffId: "st_mukasa" },
    { id: "sch_cs", universityId: "uni_makerere", parentId: "col_cocis", type: "School", name: "School of Computing & IT", headStaffId: null },
    { id: "dep_cs", universityId: "uni_makerere", parentId: "sch_cs", type: "Department", name: "Department of Computer Science", headStaffId: "st_nabbanja" },
    { id: "prog_bsc_cs", universityId: "uni_makerere", parentId: "dep_cs", type: "Programme", name: "BSc Computer Science", headStaffId: "st_okello" },
    { id: "col_chuss", universityId: "uni_makerere", parentId: null, type: "College", name: "College of Humanities & Social Sciences", headStaffId: "st_nakimuli" },
    { id: "dep_lit", universityId: "uni_makerere", parentId: "col_chuss", type: "Department", name: "Department of Literature", headStaffId: "st_wanyama" },
    { id: "prog_ba_lit", universityId: "uni_makerere", parentId: "dep_lit", type: "Programme", name: "BA Literature", headStaffId: null },
  ],
  // Staff carry stacking roles (a person can be a dean, a professor and a committee chair at once).
  staff: [
    { id: "st_mukasa", universityId: "uni_makerere", name: "Prof. Robert Mukasa", title: "Dean", nodeId: "col_cocis", email: "r.mukasa@mak.ac.ug", roles: ["Dean, College of Computing & Information Sciences", "Professor of Computer Science", "Research & Innovation Committee Chair"] },
    { id: "st_nabbanja", universityId: "uni_makerere", name: "Dr. Agnes Nabbanja", title: "Head of Department", nodeId: "dep_cs", email: "a.nabbanja@mak.ac.ug", roles: ["Head, Department of Computer Science", "Senior Lecturer", "Postgraduate Supervisor"] },
    { id: "st_okello", universityId: "uni_makerere", name: "Mr. David Okello", title: "Lecturer", nodeId: "prog_bsc_cs", email: "d.okello@mak.ac.ug", roles: ["Lecturer", "Coordinator, BSc Computer Science", "Undergraduate Supervisor"] },
    { id: "st_atuhaire", universityId: "uni_makerere", name: "Dr. Milly Atuhaire", title: "Senior Lecturer", nodeId: "dep_cs", email: "m.atuhaire@mak.ac.ug", roles: ["Senior Lecturer", "Research & Innovation Committee Secretary", "Postgraduate Supervisor"] },
    { id: "st_nakimuli", universityId: "uni_makerere", name: "Prof. Sarah Nakimuli", title: "Dean", nodeId: "col_chuss", email: "s.nakimuli@mak.ac.ug", roles: ["Dean, College of Humanities & Social Sciences", "Professor of Literature"] },
    { id: "st_wanyama", universityId: "uni_makerere", name: "Dr. Peter Wanyama", title: "Head of Department", nodeId: "dep_lit", email: "p.wanyama@mak.ac.ug", roles: ["Head, Department of Literature", "Lecturer", "Postgraduate Supervisor"] },
  ],
  // Research & Innovation committees at three tiers: university, college and department.
  committees: [
    { id: "com_uni_ric", universityId: "uni_makerere", tier: "University", name: "University Research & Innovation Committee", nodeId: null, chairStaffId: "st_mukasa", members: ["st_mukasa", "st_nakimuli", "st_atuhaire"] },
    { id: "com_cocis_rc", universityId: "uni_makerere", tier: "College", name: "CoCIS Research & Innovation Committee", nodeId: "col_cocis", chairStaffId: "st_mukasa", members: ["st_mukasa", "st_nabbanja", "st_okello"] },
    { id: "com_cs_rc", universityId: "uni_makerere", tier: "Department", name: "Computer Science R&I Committee", nodeId: "dep_cs", chairStaffId: "st_nabbanja", members: ["st_nabbanja", "st_okello", "st_atuhaire"] },
  ],
  students: [
    { id: "stu_1", universityId: "uni_makerere", name: "Trevor Mugisha", programmeNodeId: "prog_bsc_cs", level: "undergraduate", year: "2025/2026", status: "active" },
    { id: "stu_3", universityId: "uni_makerere", name: "Samuel Otim", programmeNodeId: "prog_bsc_cs", level: "graduate", year: "2025/2026", status: "active" },
    { id: "stu_4", universityId: "uni_makerere", name: "Patience Nakalema", programmeNodeId: "prog_bsc_cs", level: "undergraduate", year: "2025/2026", status: "active" },
    { id: "stu_5", universityId: "uni_makerere", name: "Ivan Kirabo", programmeNodeId: "prog_bsc_cs", level: "graduate", year: "2025/2026", status: "active" },
    { id: "stu_6", universityId: "uni_makerere", name: "Brenda Akullo", programmeNodeId: "prog_ba_lit", level: "undergraduate", year: "2025/2026", status: "active" },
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

  // ---- TVET institutions (simpler than universities: flat trade departments + trainees, no committee tiers) ----
  tvets: [
    { id: "tvet_nakawa", name: "Nakawa Vocational Training Institute", region: "Central", status: "active", principal: "Eng. Robert Ssekandi", onboardedAt: "2025-10-05" },
    { id: "tvet_elgon", name: "Elgon Technical Institute", region: "Eastern", status: "active", principal: "Ms. Betty Chelangat", onboardedAt: "2026-03-20" },
    { id: "tvet_lugogo", name: "Lugogo Vocational Training Centre", region: "Central", status: "onboarding", principal: "Mr. Ivan Kirya", onboardedAt: "2026-05-18" },
  ],
  // Flat list of trade departments (each maps to a broad category used across the R&I module).
  tvetDepartments: [
    { id: "td_auto", tvetId: "tvet_nakawa", name: "Automotive Mechanics", category: "Engineering", instructor: "Mr. Julius Waiswa", trades: ["Motor vehicle repair", "Diesel systems"] },
    { id: "td_elec", tvetId: "tvet_nakawa", name: "Electrical Installation", category: "Engineering", instructor: "Ms. Sarah Nabukeera", trades: ["Domestic wiring", "Solar installation"] },
    { id: "td_build", tvetId: "tvet_nakawa", name: "Building & Construction", category: "Vocational", instructor: "Mr. Charles Opio", trades: ["Bricklaying", "Concrete practice"] },
    { id: "td_ict", tvetId: "tvet_nakawa", name: "ICT & Computing", category: "Technology", instructor: "Ms. Diana Ampeire", trades: ["Computer repair", "Web basics", "Networking"] },
    { id: "td_weld", tvetId: "tvet_nakawa", name: "Welding & Metal Fabrication", category: "Engineering", instructor: "Mr. Tom Ochieng", trades: ["Arc welding", "Sheet metal"] },
    { id: "td_fashion", tvetId: "tvet_nakawa", name: "Fashion & Design", category: "Business", instructor: "Ms. Grace Nalubega", trades: ["Tailoring", "Garment design"] },
    { id: "td_carp", tvetId: "tvet_elgon", name: "Carpentry & Joinery", category: "Vocational", instructor: "Mr. Simon Masaba", trades: ["Furniture making", "Roofing"] },
    { id: "td_agri", tvetId: "tvet_elgon", name: "Agriculture Mechanisation", category: "Agriculture", instructor: "Ms. Ruth Chebet", trades: ["Farm machinery", "Irrigation"] },
    { id: "td_plumb", tvetId: "tvet_elgon", name: "Plumbing & Water Technology", category: "Vocational", instructor: "Mr. Alex Wandera", trades: ["Pipe fitting", "Water systems"] },
  ],
  trainees: [
    { id: "tr_1", tvetId: "tvet_nakawa", name: "Isaac Mugisha", departmentId: "td_auto", programme: "Motor Vehicle Mechanics", level: "Certificate", year: "2025/2026", status: "active" },
    { id: "tr_2", tvetId: "tvet_nakawa", name: "Patricia Auma", departmentId: "td_elec", programme: "Electrical Installation", level: "Diploma", year: "2025/2026", status: "active" },
    { id: "tr_3", tvetId: "tvet_nakawa", name: "Denis Kato", departmentId: "td_ict", programme: "Computer Maintenance", level: "Certificate", year: "2025/2026", status: "active" },
    { id: "tr_4", tvetId: "tvet_nakawa", name: "Miriam Nakato", departmentId: "td_fashion", programme: "Fashion & Garment Design", level: "Diploma", year: "2025/2026", status: "active" },
    { id: "tr_5", tvetId: "tvet_nakawa", name: "Joseph Ecuru", departmentId: "td_weld", programme: "Welding & Fabrication", level: "Certificate", year: "2025/2026", status: "active" },
    { id: "tr_6", tvetId: "tvet_elgon", name: "Rachel Chepkemoi", departmentId: "td_agri", programme: "Agriculture Mechanisation", level: "Diploma", year: "2025/2026", status: "active" },
    { id: "tr_7", tvetId: "tvet_elgon", name: "Emmanuel Wafula", departmentId: "td_carp", programme: "Carpentry & Joinery", level: "Certificate", year: "2025/2026", status: "active" },
    { id: "tr_8", tvetId: "tvet_nakawa", name: "Brenda Achieng", departmentId: "td_build", programme: "Building & Construction", level: "Certificate", year: "2025/2026", status: "active" },
  ],

  // ---- Research & Innovation module (national): ongoing projects by category, groups, competitions, awards ----
  researchProjects: [
    { id: "rp_1", title: "Low-Cost Prosthetic Limb (3D-Printed)", category: "Engineering", institution: "Makerere University", lead: "Dr. Agnes Nabbanja", status: "ongoing", stage: "Prototype", year: 2026, fundingUGX: 45000000, teamSize: 6, summary: "Affordable 3D-printed prosthetics tailored for rural amputees." },
    { id: "rp_2", title: "Drought-Resistant Cassava Trials", category: "Science", institution: "Mbarara UST", lead: "Prof. Julius Byaruhanga", status: "ongoing", stage: "Field trial", year: 2026, fundingUGX: 62000000, teamSize: 9, summary: "Breeding and field-testing drought-tolerant cassava varieties." },
    { id: "rp_3", title: "Swahili-English Speech Translation Engine", category: "Technology", institution: "Makerere University", lead: "Mr. David Okello", status: "ongoing", stage: "Model training", year: 2026, fundingUGX: 38000000, teamSize: 5, summary: "On-device speech translation for low-bandwidth clinics and schools." },
    { id: "rp_4", title: "Smallholder Agri-Credit Scoring Model", category: "Business", institution: "Central Regional Innovation Hub", lead: "Ronald Kaggwa (PayFarm)", status: "funded", stage: "Pilot", year: 2026, fundingUGX: 50000000, teamSize: 4, summary: "Credit scoring from farm sales history to unlock input loans." },
    { id: "rp_5", title: "Solar Refrigeration for Rural Clinics", category: "Engineering", institution: "GreenPower Labs", lead: "Sandra Nalwoga", status: "ongoing", stage: "Pilot", year: 2026, fundingUGX: 71000000, teamSize: 7, summary: "Off-grid solar cold-chain for vaccines and produce." },
    { id: "rp_6", title: "Affordable CNC Tooling for Small Workshops", category: "Vocational", institution: "Nakawa Vocational Training Institute", lead: "Mr. Tom Ochieng", status: "ongoing", stage: "Prototype", year: 2026, fundingUGX: 18000000, teamSize: 5, summary: "Locally fabricated CNC tooling to upskill metal workshops." },
    { id: "rp_7", title: "USSD Maternal Health Reminders", category: "Health", institution: "Makerere University", lead: "Grace Nakato", status: "published", stage: "Completed", year: 2025, fundingUGX: 22000000, teamSize: 4, summary: "USSD reminders shown to cut missed antenatal visits." },
    { id: "rp_8", title: "Precision Irrigation Soil Sensors", category: "Agriculture", institution: "Elgon Technical Institute", lead: "Ms. Ruth Chebet", status: "ongoing", stage: "Field trial", year: 2026, fundingUGX: 29000000, teamSize: 6, summary: "Solar soil-moisture sensors advising irrigation by SMS." },
    { id: "rp_9", title: "Community Microgrid Load Controller", category: "Engineering", institution: "GreenPower Labs", lead: "Eng. Peter Ssentongo", status: "ongoing", stage: "Pilot", year: 2026, fundingUGX: 54000000, teamSize: 8, summary: "Smart controller balancing pay-as-you-go microgrid demand." },
    { id: "rp_10", title: "Local Language Learning App for TVET", category: "Technology", institution: "Lugogo Vocational Training Centre", lead: "Ms. Diana Ampeire", status: "ongoing", stage: "Beta", year: 2026, fundingUGX: 15000000, teamSize: 4, summary: "Mobile app teaching trade theory in local languages." },
    { id: "rp_11", title: "Recycled-Plastic Building Blocks", category: "Vocational", institution: "Nakawa Vocational Training Institute", lead: "Mr. Charles Opio", status: "ongoing", stage: "Prototype", year: 2026, fundingUGX: 20000000, teamSize: 6, summary: "Interlocking blocks from recycled plastic waste." },
    { id: "rp_12", title: "Antimicrobial Resistance Surveillance Dashboard", category: "Science", institution: "Makerere University", lead: "Dr. Milly Atuhaire", status: "funded", stage: "Development", year: 2026, fundingUGX: 66000000, teamSize: 7, summary: "National dashboard aggregating lab AMR data." },
    { id: "rp_13", title: "Cold-Press Oil Extraction for Cooperatives", category: "Business", institution: "Mbarara UST", lead: "Ms. Josephine Kembabazi", status: "completed", stage: "Completed", year: 2025, fundingUGX: 24000000, teamSize: 5, summary: "Value-addition kit boosting farmer-cooperative margins." },
    { id: "rp_14", title: "Flood Early-Warning Sensor Network", category: "Technology", institution: "Gulu University", lead: "Dr. Okello Bosco", status: "ongoing", stage: "Field trial", year: 2026, fundingUGX: 41000000, teamSize: 6, summary: "Low-cost river sensors sending flood alerts to communities." },
  ],
  researchGroups: [
    { id: "rg_1", name: "Digital Health Innovation Lab", category: "Health", lead: "Dr. Milly Atuhaire", institution: "Makerere University", members: 14, projects: 5, status: "active" },
    { id: "rg_2", name: "Renewable Energy Research Group", category: "Engineering", lead: "Eng. Peter Ssentongo", institution: "GreenPower Labs", members: 11, projects: 4, status: "active" },
    { id: "rg_3", name: "Applied AI & Language Technologies", category: "Technology", lead: "Mr. David Okello", institution: "Makerere University", members: 9, projects: 3, status: "active" },
    { id: "rg_4", name: "Agricultural Mechanisation Cluster", category: "Agriculture", lead: "Ms. Ruth Chebet", institution: "Elgon Technical Institute", members: 8, projects: 3, status: "active" },
    { id: "rg_5", name: "Advanced Manufacturing & Tooling Guild", category: "Vocational", lead: "Mr. Tom Ochieng", institution: "Nakawa Vocational Training Institute", members: 7, projects: 2, status: "active" },
    { id: "rg_6", name: "Enterprise & Value-Addition Group", category: "Business", lead: "Ms. Josephine Kembabazi", institution: "Mbarara UST", members: 6, projects: 2, status: "active" },
  ],
  competitions: [
    { id: "comp_1", title: "National Research & Innovation League 2026", category: "Technology", host: "MoICT / STI", deadline: "2026-09-30", status: "open", prize: "UGX 100M pool + incubation", entrants: 42 },
    { id: "comp_2", title: "Young Engineers Challenge", category: "Engineering", host: "Central Regional Innovation Hub", deadline: "2026-08-20", status: "open", prize: "UGX 25M + mentorship", entrants: 28 },
    { id: "comp_3", title: "AgriTech Innovation Prize", category: "Agriculture", host: "FAO & MoICT", deadline: "2026-07-25", status: "judging", prize: "UGX 30M + market linkage", entrants: 35 },
    { id: "comp_4", title: "TVET Skills & Innovation Expo", category: "Vocational", host: "MoES & MoICT", deadline: "2026-10-15", status: "upcoming", prize: "Equipment grants", entrants: 0 },
    { id: "comp_5", title: "HealthTech Founders Cup 2025", category: "Health", host: "Central Regional Innovation Hub", deadline: "2025-11-30", status: "closed", prize: "UGX 20M + incubation", entrants: 31 },
  ],
  bestAnnualProjects: [
    { id: "bap_1", year: 2025, category: "Health", projectTitle: "USSD Maternal Health Reminders", awardee: "Grace Nakato", institution: "Makerere University", award: "National Innovation of the Year", citation: "Cut missed antenatal visits by 38% across pilot districts." },
    { id: "bap_2", year: 2025, category: "Engineering", projectTitle: "Community Solar Microgrid", awardee: "GreenPower Labs", institution: "Western Regional Innovation Hub", award: "Best Engineering Project", citation: "Powered 200+ off-grid households sustainably." },
    { id: "bap_3", year: 2025, category: "Business", projectTitle: "Cold-Press Oil Extraction for Cooperatives", awardee: "Josephine Kembabazi", institution: "Mbarara UST", award: "Best Enterprise Innovation", citation: "Raised cooperative margins by 45% through value addition." },
    { id: "bap_4", year: 2024, category: "Vocational", projectTitle: "Local CNC Tooling", awardee: "MakeIT Research Org", institution: "Nakawa Vocational Training Institute", award: "Best Vocational Innovation", citation: "Lowered tooling costs by 60% for 12 SMEs." },
    { id: "bap_5", year: 2024, category: "Technology", projectTitle: "Swahili-English Translation Engine (v1)", awardee: "David Okello", institution: "Makerere University", award: "Best Technology Project", citation: "Enabled offline translation for rural clinics." },
    { id: "bap_6", year: 2024, category: "Agriculture", projectTitle: "Precision Irrigation Sensors (Pilot)", awardee: "Ruth Chebet", institution: "Elgon Technical Institute", award: "Best Agricultural Innovation", citation: "Improved water-use efficiency by 30% in trials." },
  ],

  // ---- Academic research (university): undergraduate & postgraduate work by college/faculty ----
  academicResearch: [
    { id: "ar_1", universityId: "uni_makerere", title: "Offline-First Clinic Records App", level: "Undergraduate", degree: "BSc", college: "College of Computing & Information Sciences", department: "Computer Science", student: "Trevor Mugisha", supervisor: "Dr. Agnes Nabbanja", year: 2026, status: "ongoing", category: "Technology", abstract: "A progressive web app that keeps clinic records available without a network connection." },
    { id: "ar_2", universityId: "uni_makerere", title: "Federated Learning for Health Data Privacy", level: "Postgraduate", degree: "MSc", college: "College of Computing & Information Sciences", department: "Computer Science", student: "Samuel Otim", supervisor: "Dr. Milly Atuhaire", year: 2026, status: "ongoing", category: "Technology", abstract: "Training shared models across hospitals without moving patient data." },
    { id: "ar_3", universityId: "uni_makerere", title: "Low-Resource NLP for Ugandan Languages", level: "Postgraduate", degree: "PhD", college: "College of Computing & Information Sciences", department: "Computer Science", student: "Ivan Kirabo", supervisor: "Prof. Robert Mukasa", year: 2025, status: "published", category: "Technology", abstract: "Speech and text models for Luganda, Runyankole and Acholi." },
    { id: "ar_4", universityId: "uni_makerere", title: "Mobile Money Fraud Detection", level: "Postgraduate", degree: "MSc", college: "College of Computing & Information Sciences", department: "Information Systems", student: "Patience Nakalema", supervisor: "Dr. Agnes Nabbanja", year: 2026, status: "ongoing", category: "Technology", abstract: "Graph-based detection of fraudulent mobile-money transaction patterns." },
    { id: "ar_5", universityId: "uni_makerere", title: "Oral Narratives and National Identity", level: "Undergraduate", degree: "BA", college: "College of Humanities & Social Sciences", department: "Literature", student: "Brenda Akullo", supervisor: "Dr. Peter Wanyama", year: 2026, status: "ongoing", category: "Humanities", abstract: "How oral storytelling shapes ideas of nationhood in northern Uganda." },
    { id: "ar_6", universityId: "uni_makerere", title: "Media Framing of Innovation Policy", level: "Postgraduate", degree: "MA", college: "College of Humanities & Social Sciences", department: "Journalism & Communication", student: "Joan Nabukenya", supervisor: "Prof. Sarah Nakimuli", year: 2026, status: "under_review", category: "Humanities", abstract: "A discourse analysis of how national media cover science and innovation." },
    { id: "ar_7", universityId: "uni_makerere", title: "Community Radio and Civic Participation", level: "Undergraduate", degree: "BA", college: "College of Humanities & Social Sciences", department: "Journalism & Communication", student: "Alex Mwesigwa", supervisor: "Prof. Sarah Nakimuli", year: 2025, status: "completed", category: "Humanities", abstract: "The role of community radio in local governance and turnout." },
    { id: "ar_8", universityId: "uni_makerere", title: "Low-Cost Micro-Hydro Water Turbine", level: "Undergraduate", degree: "BSc", college: "College of Engineering, Design, Art & Technology", department: "Mechanical Engineering", student: "Daniel Wamala", supervisor: "Eng. Peter Ssentongo", year: 2026, status: "ongoing", category: "Engineering", abstract: "A cheap micro-hydro turbine for off-grid rural streams." },
    { id: "ar_9", universityId: "uni_makerere", title: "Seismic-Resilient Low-Cost Housing", level: "Postgraduate", degree: "MSc", college: "College of Engineering, Design, Art & Technology", department: "Civil Engineering", student: "Grace Nabatanzi", supervisor: "Dr. John Ssekitoleko", year: 2025, status: "completed", category: "Engineering", abstract: "Affordable building methods that withstand seismic loads." },
    { id: "ar_10", universityId: "uni_makerere", title: "Solar Dryer for Post-Harvest Loss", level: "Undergraduate", degree: "BSc", college: "College of Engineering, Design, Art & Technology", department: "Agricultural Engineering", student: "Moses Kirya", supervisor: "Dr. John Ssekitoleko", year: 2026, status: "ongoing", category: "Engineering", abstract: "A low-cost solar crop dryer to cut post-harvest losses." },
    { id: "ar_11", universityId: "uni_makerere", title: "Drought-Tolerant Bean Varieties", level: "Undergraduate", degree: "BSc", college: "College of Agricultural & Environmental Sciences", department: "Crop Science", student: "Esther Nakintu", supervisor: "Prof. Julius Byaruhanga", year: 2026, status: "ongoing", category: "Agriculture", abstract: "Screening and selecting bean lines for drought tolerance." },
    { id: "ar_12", universityId: "uni_makerere", title: "Soil Microbiome and Crop Yield", level: "Postgraduate", degree: "PhD", college: "College of Agricultural & Environmental Sciences", department: "Soil Science", student: "Robert Kaggwa", supervisor: "Prof. Julius Byaruhanga", year: 2026, status: "ongoing", category: "Science", abstract: "How soil microbial communities affect smallholder crop yields." },
  ],

  // ---- Events (hosted by hubs; innovators register) ----
  events: [
    { id: "ev_1", hubId: "hub_central", title: "Health Tech Design Sprint", type: "Workshop", date: "2026-08-05", time: "09:00", mode: "In-person", venue: "Central Hub Prototyping Lab, Kampala", capacity: 30, registrations: ["inv_1"], status: "upcoming", host: "Dr. Sarah Nankya", description: "A hands-on one-day sprint taking a health idea from problem to paper prototype, with mentor feedback." },
    { id: "ev_2", hubId: "hub_central", title: "Investor Pitch Night", type: "Networking", date: "2026-08-15", time: "17:30", mode: "Hybrid", venue: "Central Hub Auditorium + Online", capacity: 60, registrations: [], status: "upcoming", host: "Central Hub Partnerships", description: "Selected innovators pitch to a panel of investors and funders, followed by structured networking." },
    { id: "ev_3", hubId: "hub_central", title: "Intro to IP & Patents", type: "Seminar", date: "2026-07-10", time: "14:00", mode: "Virtual", venue: "Online (Zoom)", capacity: 100, registrations: ["inv_1", "inv_8"], status: "completed", host: "URSB Guest Speaker", description: "The basics of protecting your innovation: patents, trademarks, copyright and trade secrets." },
    { id: "ev_4", hubId: "hub_central", title: "Grant Writing Bootcamp", type: "Bootcamp", date: "2026-08-22", time: "09:30", mode: "In-person", venue: "Central Hub Training Room", capacity: 25, registrations: [], status: "upcoming", host: "Ms. Aidah Kavuma", description: "A practical bootcamp on structuring competitive grant applications, with a live worked example." },
    { id: "ev_5", hubId: "hub_western", title: "Clean Energy Demo Day", type: "Demo Day", date: "2026-09-12", time: "10:00", mode: "In-person", venue: "Mbarara Innovation Grounds", capacity: 40, registrations: [], status: "upcoming", host: "Mr. Julius Akampa", description: "Renewable energy innovators demo working prototypes to partners, utilities and county officials." },
    { id: "ev_6", hubId: "hub_eastern", title: "Manufacturing 4.0 Training", type: "Training", date: "2026-07-01", time: "09:00", mode: "In-person", venue: "Eastern Hub CNC Workshop", capacity: 20, registrations: ["inv_5"], status: "completed", host: "Ms. Grace Adongo", description: "Introduction to digital manufacturing: CAD, CNC and rapid prototyping for small workshops." },
  ],

  // ---- Exhibitions & showcase (virtual expos, physical exhibitions, innovation showrooms) ----
  exhibitions: [
    {
      id: "exh_1", title: "National Innovation Expo 2026", theme: "Innovation for National Development",
      type: "Physical Exhibition", status: "upcoming", startDate: "2026-10-10", endDate: "2026-10-14",
      mode: "In-person", venue: "UMA Showgrounds, Lugogo, Kampala", host: "MoICT / STI", hubId: null,
      categories: ["Health", "Engineering", "Agriculture", "ICT", "Manufacturing"],
      visitors: 0, interestedInnovators: ["inv_1"],
      description: "The flagship annual exhibition bringing together universities, TVETs, hubs, industry and funders to showcase Uganda's best research and innovation across every sector.",
      exhibitors: [
        { name: "Brian Kato", project: "ClinicQueue", booth: "A-12", category: "Health" },
        { name: "GreenPower Labs", project: "SolarShare Microgrid", booth: "B-03", category: "Engineering" },
        { name: "PayFarm Ltd", project: "PayFarm Wallet", booth: "C-21", category: "Agriculture" },
        { name: "MakeIT Research Org", project: "Local CNC Tooling", booth: "B-08", category: "Manufacturing" },
      ],
      highlights: ["Ministerial keynote and national innovation awards", "Investor matchmaking lounge", "University & TVET research pavilion", "Live product demonstrations"],
    },
    {
      id: "exh_2", title: "Virtual HealthTech Showroom", theme: "Digital Health for All",
      type: "Innovation Showroom", status: "live", startDate: "2026-07-01", endDate: "2026-07-31",
      mode: "Virtual", venue: "Online (RIMS Showroom)", host: "Central Regional Innovation Hub", hubId: "hub_central",
      categories: ["Health"],
      visitors: 1240, interestedInnovators: ["inv_1"],
      description: "An always-on virtual showroom featuring vetted digital-health innovations from the central region, with recorded demos and direct contact with founders.",
      exhibitors: [
        { name: "Brian Kato", project: "ClinicQueue", booth: "V-01", category: "Health" },
        { name: "Grace Nakato", project: "TeleClinic Uganda", booth: "V-02", category: "Health" },
        { name: "Diana Auma", project: "AfyaData", booth: "V-03", category: "Health" },
      ],
      highlights: ["24/7 virtual booths with recorded demos", "Direct-to-founder messaging", "Weekly live Q&A sessions"],
    },
    {
      id: "exh_3", title: "Western Region AgriExpo 2026", theme: "Feeding the Future",
      type: "Virtual Expo", status: "upcoming", startDate: "2026-09-05", endDate: "2026-09-08",
      mode: "Hybrid", venue: "Mbarara Grounds + Online", host: "Western Regional Innovation Hub", hubId: "hub_western",
      categories: ["Agriculture", "Engineering"],
      visitors: 0, interestedInnovators: [],
      description: "A regional expo spotlighting agricultural technology, value addition and clean-energy innovations from the western region.",
      exhibitors: [
        { name: "GreenPower Labs", project: "SolarShare Microgrid", booth: "AE-05", category: "Engineering" },
        { name: "Sandra Nalwoga", project: "Agro-Processing Kit", booth: "AE-11", category: "Agriculture" },
      ],
      highlights: ["Cooperative buyer sessions", "Clean-energy demonstration field", "Value-addition masterclasses"],
    },
    {
      id: "exh_4", title: "Youth Innovation Showcase 2025", theme: "Young Minds, Big Solutions",
      type: "Physical Exhibition", status: "closed", startDate: "2025-11-20", endDate: "2025-11-22",
      mode: "In-person", venue: "Kololo Independence Grounds, Kampala", host: "MoICT / STI", hubId: null,
      categories: ["ICT", "Health", "Vocational"],
      visitors: 3200, interestedInnovators: [],
      description: "A national showcase of student and youth innovations from universities and TVETs, closing with the Youth Innovator of the Year award.",
      exhibitors: [
        { name: "MakeIT Research Org", project: "Local CNC Tooling", booth: "Y-14", category: "Vocational" },
        { name: "Trevor Mugisha", project: "Offline Clinic Records", booth: "Y-02", category: "ICT" },
        { name: "Denis Kato", project: "Repair Café Toolkit", booth: "Y-19", category: "Vocational" },
      ],
      highlights: ["Youth Innovator of the Year awarded to MakeIT Research Org", "3,200 visitors over three days", "18 industry partners scouting talent"],
    },
  ],

  // ---- Platform settings (MoICT System Settings module) ----
  settings: {
    platform: { name: "RIMS", tagline: "Research & Innovation Management System", supportEmail: "support@moict.go.ug", defaultRegion: "Central", maintenanceMode: false, publicRegistration: true },
    workflow: { committeeSize: 5, committeeQuorum: 3, reportingFrequency: "Quarterly", autoApproveInnovators: false, requireMinutes: true },
    categories: { research: ["Engineering", "Science", "Technology", "Business", "Vocational", "ICT", "Health", "Agriculture"], disciplines: ["STEM", "Humanities", "Cross-disciplinary"] },
    security: { passwordMinLength: 8, requireSymbols: true, twoFactor: false, sessionTimeoutMins: 60 },
    integrations: { emailNotifications: true, smsNotifications: false, dataSharingApi: false, calendarSync: true },
    branding: { primary: "#1F3864", accent: "#FF9F43" },
  },
};
