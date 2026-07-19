/* Career-guidance guide content.
   Front-end managed for the demo (no CMS/backend). `icon` maps to the ICONS
   table in GuideArticle.jsx: GraduationCap | BookOpen | Lightbulb | Compass | FileText | Sparkles.
   `cat` matches the filter chips: "For students" | "For innovators" | "Careers".
   `gradient` is a Tailwind gradient class string used in place of a photo. */

export const GUIDES = [
  {
    slug: "university-vs-tvet",
    title: "University or TVET: How to Choose",
    cat: "For students",
    icon: "GraduationCap",
    read: "6 min read",
    gradient: "from-navy-800 via-navy to-navy-600",
    excerpt:
      "They are ladders, not opposites. Here is how to decide which route fits you now - and how to move between them later.",
    tags: ["Study routes", "TVET", "University"],
    body: [
      { type: "p", text: "One of the most common questions prospective students ask is whether to go to university or take a technical and vocational (TVET) path. The honest answer: it depends on where you are, what you want, and how fast you need to be earning." },
      { type: "h", text: "What each route gives you" },
      { type: "list", items: [
        "University: depth, theory, and a route into research and specialist roles. Slower to the job market, stronger for careers that need a degree.",
        "TVET: hands-on, job-ready skills faster. Increasingly the engine of practical innovation, and often cheaper and shorter.",
      ]},
      { type: "h", text: "How to decide" },
      { type: "p", text: "Ask yourself two questions. First, do you learn best by doing or by studying theory? Second, do you need to be earning sooner, or can you invest more years now for a deeper qualification?" },
      { type: "list", items: [
        "Earn sooner, learn by doing → start with a TVET certificate or diploma.",
        "Research depth, specialist career → a university degree.",
        "Unsure → many start with TVET for skills, then ladder up to a degree while working.",
      ]},
      { type: "p", text: "Whichever you pick, it is not a dead end. The two systems connect, and progressing from a TVET qualification to a degree is a normal, well-trodden path." },
    ],
  },
  {
    slug: "stem-careers-in-demand",
    title: "STEM Careers in Demand in Uganda",
    cat: "Careers",
    icon: "Compass",
    read: "7 min read",
    gradient: "from-ink via-navy-800 to-navy",
    excerpt:
      "Where the jobs and the national priorities actually are - computing, engineering, energy, agri-tech and health sciences.",
    tags: ["Careers", "STEM", "Demand"],
    body: [
      { type: "p", text: "Choosing a field is easier when you know where demand is heading. These are the STEM areas with strong, durable demand in Uganda - and the kinds of roles each opens up." },
      { type: "h", text: "Computing & ICT" },
      { type: "p", text: "One of the fastest-growing demand areas: software engineering, data, cybersecurity and ICT support. Accessible through both university and TVET, and friendly to self-taught skills backed by real projects." },
      { type: "h", text: "Engineering & technical trades" },
      { type: "p", text: "Civil, mechanical and electrical work underpins construction, manufacturing and infrastructure. Strong at both degree and diploma level." },
      { type: "h", text: "Energy, environment & agriculture" },
      { type: "list", items: [
        "Renewable energy and off-grid power",
        "Agribusiness and agricultural technology",
        "Environmental and climate-focused roles",
      ]},
      { type: "h", text: "Health & life sciences" },
      { type: "p", text: "Biomedical, laboratory, nursing and health-science roles remain steady and high-demand, with clear routes at every level of study." },
    ],
  },
  {
    slug: "choosing-what-to-study",
    title: "Choosing What to Study: A Simple Framework",
    cat: "For students",
    icon: "BookOpen",
    read: "5 min read",
    gradient: "from-navy via-navy-800 to-ink",
    excerpt:
      "Three questions that cut through the noise - your level, your interests, and what the market actually needs.",
    tags: ["Study routes", "Framework"],
    body: [
      { type: "p", text: "If you feel lost about what to study, you are not behind - you just need a way to narrow things down. Start broad, then filter with three questions." },
      { type: "h", text: "1. What is your current level?" },
      { type: "p", text: "Finished O-Level, A-Level, or hold a certificate? Your level decides which programmes you can apply to directly, and which foundations to strengthen first." },
      { type: "h", text: "2. Where does your interest sit?" },
      { type: "list", items: [
        "Building and making things",
        "Computers and software",
        "Health and life sciences",
        "Energy, environment and agriculture",
      ]},
      { type: "h", text: "3. What does the market need?" },
      { type: "p", text: "Match your interest to fields in real demand (see the STEM careers guide). The sweet spot is where your interest and market demand overlap - that is where motivation and opportunity meet." },
    ],
  },
  {
    slug: "from-idea-to-prototype",
    title: "From Idea to Prototype in 90 Days",
    cat: "For innovators",
    icon: "Lightbulb",
    read: "8 min read",
    gradient: "from-navy-800 via-navy to-ink",
    excerpt:
      "Validate first, build second. A practical sprint from a rough idea to something real people can react to.",
    tags: ["Prototyping", "Validation", "Lifecycle"],
    body: [
      { type: "p", text: "The instinct to start building is good - but validate first. Speed of learning beats polish. Here is a simple 90-day arc from idea to a testable prototype." },
      { type: "h", text: "Weeks 1-3: Validate the problem" },
      { type: "p", text: "Confirm the problem is real. Talk to the people who actually have it. If they do not care about the problem, no amount of building will help." },
      { type: "h", text: "Weeks 4-8: Design the simplest version" },
      { type: "list", items: [
        "Define the single most important thing your solution must do",
        "Sketch it - paper, slides, anything",
        "Cut every feature that is not essential to that one job",
      ]},
      { type: "h", text: "Weeks 9-12: Build and test" },
      { type: "p", text: "Build a rough prototype and put it in front of real users. Watch what they do, not just what they say. Refine, document your work in a workspace, and you are ready for the next stage - a hub, mentorship and funding." },
    ],
  },
  {
    slug: "how-innovation-hubs-work",
    title: "How Regional Innovation Hubs Work",
    cat: "For innovators",
    icon: "Compass",
    read: "6 min read",
    gradient: "from-ink via-navy to-navy-600",
    excerpt:
      "Your local innovation home: how admission works, and what a hub actually gives you once you are in.",
    tags: ["Hubs", "Admission", "Mentorship"],
    body: [
      { type: "p", text: "A regional innovation hub is your local innovation home. Getting into one near you is usually the single highest-leverage move an early innovator can make." },
      { type: "h", text: "How admission works" },
      { type: "p", text: "You apply to a hub, and your application is reviewed by an intake team and a review committee before a hub manager makes the final decision. It is structured so promising innovators get proper attention." },
      { type: "h", text: "What a hub gives you" },
      { type: "list", items: [
        "A digital and physical workspace for your projects and team",
        "Mentorship matched to where you are",
        "Capacity-building, activities and competitions",
        "Routes to funding, industry and market access",
      ]},
      { type: "p", text: "If you are not sure where to start, start here: find a hub near you and learn how to apply." },
    ],
  },
  {
    slug: "funding-your-innovation",
    title: "Funding Your Innovation: Grants, Investors and Linkage",
    cat: "For innovators",
    icon: "FileText",
    read: "7 min read",
    gradient: "from-navy-700 via-navy-800 to-ink",
    excerpt:
      "Funding follows evidence. Understand the path from a working prototype to grants, investors and market linkage.",
    tags: ["Funding", "Commercialisation", "Growth"],
    body: [
      { type: "p", text: "Funding comes once you have something worth backing. Chasing money before you have evidence usually wastes everyone's time - including yours." },
      { type: "h", text: "The usual path" },
      { type: "list", items: [
        "Get into a hub and build a working prototype",
        "Gather evidence: real users, real feedback, early traction",
        "Then pursue grants, investors and commercialisation support",
      ]},
      { type: "h", text: "Where the money comes from" },
      { type: "p", text: "The platform's commercialisation and linkage tools connect you to industry, investors and funders, and surface grants and sponsorship. Different sources suit different stages - grants and competitions early, investors as you show growth." },
      { type: "h", text: "What backers look for" },
      { type: "p", text: "Evidence that the problem is real, that your solution works, and that you can execute. Protect your IP, keep your documentation in order, and be ready to show - not just tell." },
    ],
  },
];

export function getGuide(slug) {
  return GUIDES.find((g) => g.slug === slug) || null;
}
