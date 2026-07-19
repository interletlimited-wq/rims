import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { GUIDES } from "./guidesData";
import {
  ArrowRight, GraduationCap, Lightbulb, Compass, Send,
  Sparkles, Clock, ChevronRight, RotateCcw,
} from "lucide-react";

/* ============================================================
   AI-DRIVEN CAREER GUIDANCE  (front-end managed for the demo)
   - Two journeys: prospective students (university & TVET, STEM),
     and young innovators (full innovation lifecycle).
   - Each journey opens a SIMULATED guided conversation.
   The simulated branching (getGuidanceResponse) stands in for a
   real AI engine; resources come from guidesData (front-end).
   ============================================================ */

/* ---- Simulated branching guidance scripts ---- */
const JOURNEYS = {
  student: {
    key: "student",
    icon: GraduationCap,
    label: "Choosing what to study",
    blurb: "For prospective applicants joining university and TVET - find the STEM path that fits your level and interests.",
    opener: "Let's find a course that fits you. What's your current level?",
    steps: [
      {
        q: "What's your current level?",
        options: ["Finished O-Level (UCE)", "Finished A-Level (UACE)", "Hold a Certificate / Diploma", "Still deciding"],
      },
      {
        q: "Which area pulls you most?",
        options: ["Building & making things", "Computers & software", "Health & life sciences", "Energy, environment & agriculture"],
      },
      {
        q: "Do you lean more towards...",
        options: ["Hands-on, practical skills (TVET)", "Theory & research (University)", "A mix of both", "Not sure yet"],
      },
    ],
  },
  innovator: {
    key: "innovator",
    icon: Lightbulb,
    label: "Starting your innovation journey",
    blurb: "For young innovators - guidance from the very basics through to building, testing and commercialising your idea.",
    opener: "Let's place where you are on the innovation journey. Which sounds most like you right now?",
    steps: [
      {
        q: "Where are you right now?",
        options: ["I just have an interest, no idea yet", "I have an idea but don't know where to start", "I'm building a prototype", "I have something working and want to grow it"],
      },
      {
        q: "What do you need most?",
        options: ["Understanding the basics", "Skills & training", "A team or mentor", "Funding & market access"],
      },
      {
        q: "Are you connected to a hub or institution?",
        options: ["Not yet", "I'm at a university / TVET", "I'm near a regional hub", "Not sure what those are"],
      },
    ],
  },
};

/* The simulated "AI" response - rule-based. */
function getGuidanceResponse(journeyKey, answers) {
  // answers: array of chosen option strings
  if (journeyKey === "student") {
    const [level = "", area = "", lean = ""] = answers;
    const fieldMap = {
      "Building & making things": "engineering and technical trades (civil, mechanical, electrical) - strong at both university and TVET level",
      "Computers & software": "computing, software engineering, data and ICT - one of the fastest-growing demand areas in Uganda",
      "Health & life sciences": "biomedical, laboratory, nursing and health sciences - steady, high-demand careers",
      "Energy, environment & agriculture": "renewable energy, agribusiness, environmental and agricultural technology - central to national priorities",
    };
    const routeNote = lean.includes("Practical") || lean.includes("Hands")
      ? "Since you lean practical, a TVET diploma or certificate gets you skilled and employable faster, and you can still ladder up to a degree later."
      : lean.includes("Theory")
      ? "Since you lean towards theory and research, a university degree gives you depth and opens research and specialist roles."
      : "A mix suits you - many start with a TVET qualification for hands-on skills, then progress to a degree. Both routes connect.";
    return {
      headline: "Here's a direction that fits",
      body: `Based on your interest in ${area.toLowerCase() || "your chosen area"}, look at ${fieldMap[area] || "STEM fields aligned to your strengths"}. ${routeNote}`,
      next: level.includes("O-Level")
        ? "At your level, focus on strong sciences and maths now - they keep the most STEM doors open."
        : "Your level lets you apply directly into these programmes - shortlist 2-3 and check entry requirements.",
      chips: ["See related programmes", "What jobs do these lead to?", "University vs TVET - how to choose", "Start Over"],
    };
  }
  // innovator
  const [stage = "", need = "", connected = ""] = answers;
  const stageMap = {
    "I just have an interest, no idea yet": "You're at the spark stage - that's a great place to start. Focus on exposure: explore problems around you, follow what excites you, and learn the basics of how ideas become projects.",
    "I have an idea but don't know where to start": "You're at the idea stage. Your next move is to validate it - who has this problem, and is your idea a real solution? Then turn it into a simple plan.",
    "I'm building a prototype": "You're at the prototype stage. Now you need feedback loops - test with real users, refine, and start documenting your work in a workspace.",
    "I have something working and want to grow it": "You're at the growth stage. Your focus shifts to mentorship, funding, IP protection and market access - exactly what hubs and the commercialisation tools support.",
  };
  const needMap = {
    "Understanding the basics": "Start with the guides below and capacity-building resources - they cover innovation fundamentals step by step.",
    "Skills & training": "Look for capacity-building programmes and mentorship through a regional hub.",
    "A team or mentor": "Join a regional innovation hub - it connects you to mentors, activities and other innovators.",
    "Funding & market access": "You'll want commercialisation and linkage - reaching industry, investors and funders through the platform.",
  };
  const connectNote = connected.includes("Not sure")
    ? "Tip: a regional hub is your local innovation home - it vets and supports innovators, offers workspace, mentorship and competitions. Getting into one is the single best next step."
    : connected.includes("Not yet")
    ? "Joining a regional hub near you is the strongest next step - it unlocks workspace, mentorship and funding routes."
    : "Good - being linked to an institution or hub already puts the right support within reach.";
  return {
    headline: "Your next steps",
    body: `${stageMap[stage] || ""} ${needMap[need] || ""}`,
    next: connectNote,
    chips: ["How do hubs work?", "Show me capacity-building resources", "Explain the innovation lifecycle", "Start Over"],
  };
}

/* ---- Free-text intent engine (rule-based).
   answerFreeText interprets what the user types and replies, journey-aware. */
const INTENTS = [
  {
    keys: ["course", "study", "programme", "program", "degree", "what should i study", "which course", "subject"],
    reply: (j) => j === "student"
      ? "To point you to the right course, the biggest factors are your level and where your interest sits. STEM fields in strong demand here include computing and ICT, engineering and technical trades, renewable energy, agricultural technology, and health sciences. If you tell me your A-Level subjects or interest area, I can narrow it down."
      : "Even as an innovator, the right course can sharpen you - computing, engineering, and design-related fields tend to support innovation best. But you can also build skills through capacity-building and mentorship without a full degree. What are you trying to build?",
    chips: ["Computing & ICT", "Engineering & trades", "Health sciences", "University vs TVET"],
  },
  {
    keys: ["tvet", "university", "vocational", "which route", "diploma", "certificate"],
    reply: () => "University gives depth, theory and a path into research and specialist roles. TVET gives hands-on, job-ready skills faster - and is increasingly the engine of practical innovation. They're ladders, not opposites: you can start with a TVET certificate, work, then progress to a degree. Which matters more to you right now - earning sooner, or research depth?",
    chips: ["Earn sooner", "Research depth", "A mix of both", "Read the Full Guide"],
  },
  {
    keys: ["fund", "money", "invest", "investor", "grant", "capital", "sponsor", "finance"],
    reply: () => "Funding comes once you have something worth backing. The platform's commercialisation and linkage tools connect you to industry, investors and funders, and surface grants and sponsorship. The usual path: get into a hub, build a working prototype with evidence, then pursue funding routes. Where are you on that path?",
    chips: ["I have a prototype", "Still an idea", "How do hubs help?", "Read about Commercialisation"],
  },
  {
    keys: ["hub", "regional hub", "join", "where do i start", "community"],
    reply: () => "A regional innovation hub is your local innovation home. It vets and admits innovators, then gives you workspace, mentorship, capacity-building, competitions, and routes to funding and market. Getting into a hub near you is usually the single highest-leverage move. Want to know how admission works?",
    chips: ["How does admission work?", "What do hubs offer?", "Find a hub", "Read the Hub Guide"],
  },
  {
    keys: ["prototype", "build", "start building", "mvp", "make", "develop"],
    reply: () => "Building is the right instinct - but validate first. Spend time confirming the problem is real with actual users, design the simplest version that helps, then build a rough prototype and put it in front of people. Speed of learning beats polish. Have you tested your idea with real users yet?",
    chips: ["Not yet", "Yes, I have feedback", "The 90-day guide", "What's the lifecycle?"],
  },
  {
    keys: ["mentor", "guidance", "help me", "advice", "coach"],
    reply: () => "Mentorship is one of the fastest ways to avoid months of mistakes. Regional hubs run mentorship programmes that match you with experienced people. To get there, the step is joining a hub. Would you like to know how hubs and mentorship connect?",
    chips: ["How to join a hub", "What is mentorship?", "Ask an Expert", "Browse Guides"],
  },
  {
    keys: ["idea", "don't know", "dont know", "lost", "confused", "where do i begin", "basics", "beginner"],
    reply: (j) => j === "innovator"
      ? "That's a completely normal place to be. Start at the spark stage: explore problems around you, follow what genuinely interests you, and learn the basics of how ideas become projects. You don't need the perfect idea yet - you need exposure and momentum. Want a simple starting framework?"
      : "No problem - start broad. Pick a foundational STEM area that keeps doors open, and use your first year to narrow down. Tell me what subjects or topics you enjoy and I'll suggest directions.",
    chips: ["The innovation lifecycle", "Starting framework", "What interests me?", "Browse Guides"],
  },
];

function answerFreeText(journey, text) {
  const t = (text || "").toLowerCase();
  const hit = INTENTS.find((intent) => intent.keys.some((k) => t.includes(k)));
  if (hit) {
    return { body: hit.reply(journey), chips: hit.chips };
  }
  // fallback
  return {
    body: "I can help with choosing what to study, understanding university vs TVET, getting started as an innovator, joining a hub, mentorship, and routes to funding. Ask me about any of those - or pick a shortcut below.",
    chips: journey === "student"
      ? ["Which course fits me?", "University vs TVET", "STEM careers in demand", "Browse Guides"]
      : ["Where do I start?", "How do hubs work?", "Funding & market", "Browse Guides"],
  };
}

export default function CareerGuidanceHome() {
  const [journey, setJourney] = useState(null);      // "student" | "innovator" | null
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [messages, setMessages] = useState([]);       // {role, text}
  const [result, setResult] = useState(null);
  const [resFilter, setResFilter] = useState("All");
  const convoRef = useRef(null);
  const [input, setInput] = useState("");
  const [chatOpen, setChatOpen] = useState(false); // free-text mode unlocked after guided opener

  useEffect(() => {
    if (convoRef.current) convoRef.current.scrollTop = convoRef.current.scrollHeight;
  }, [messages, result]);

  function startJourney(key) {
    const j = JOURNEYS[key];
    setJourney(key);
    setStepIdx(0);
    setAnswers([]);
    setResult(null);
    setMessages([{ role: "ai", text: j.opener }]);
    document.getElementById("guide")?.scrollIntoView({ behavior: "smooth" });
  }

  function chooseOption(opt) {
    const j = JOURNEYS[journey];
    const newAnswers = [...answers, opt];
    const userMsg = { role: "user", text: opt };
    const nextIdx = stepIdx + 1;

    if (nextIdx < j.steps.length) {
      setMessages((m) => [...m, userMsg, { role: "ai", text: j.steps[nextIdx].q }]);
      setAnswers(newAnswers);
      setStepIdx(nextIdx);
    } else {
      const r = getGuidanceResponse(journey, newAnswers);
      setMessages((m) => [...m, userMsg,
        { role: "ai", text: r.headline, result: r },
        { role: "ai", text: "You can now ask me anything - type your question below, or tap a suggestion." },
      ]);
      setAnswers(newAnswers);
      setResult(r);
      setChatOpen(true);
    }
  }

  function respond(text) {
    const a = answerFreeText(journey, text);
    setMessages((m) => [...m, { role: "user", text }, { role: "ai", text: a.body, chips: a.chips }]);
  }
  function handleChip(chip) {
    if (chip === "Start Over") { startJourney(journey); return; }
    if (/browse guides|read /i.test(chip)) {
      document.getElementById("resources")?.scrollIntoView({ behavior: "smooth" });
    }
    setResult(null);
    respond(chip);
  }
  function handleSend() {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setResult(null);
    respond(text);
  }

  const currentStep = journey != null && !result ? JOURNEYS[journey].steps[stepIdx] : null;
  const filteredResources = resFilter === "All" ? GUIDES : GUIDES.filter((r) => r.cat === resFilter);
  const resCats = ["All", "For students", "For innovators", "Careers"];

  return (
    <div className="font-sans text-ink">
      {/* HERO */}
      <section className="relative -mt-[68px] h-[460px] flex items-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy to-ink">
          <div className="absolute inset-0 opacity-[0.15] pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff33 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        </div>
        <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-10 pt-[68px]">
          <div className="max-w-2xl pl-2 md:pl-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] tracking-wide text-white/80 mb-5">
              <Sparkles size={13} className="text-ember" /> AI-DRIVEN CAREER GUIDANCE
            </div>
            <h1 className="font-hero text-3xl md:text-[2.5rem] font-semibold leading-[1.18] tracking-tight">
              Find Your Path in Research and Innovation.
            </h1>
            <p className="mt-5 text-base md:text-lg text-white/70 max-w-xl leading-relaxed">
              Whether you're choosing what to study or starting an innovation journey, get guidance matched to your level, your interests, and what Uganda actually needs.
            </p>
          </div>
        </div>
      </section>

      {/* CHOOSE YOUR JOURNEY */}
      <section className="bg-white border-b border-ink/10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <div className="text-xs uppercase tracking-[0.22em] text-ember font-semibold">Start Here</div>
            <h2 className="font-hero text-2xl md:text-3xl font-medium text-ink mt-3 leading-snug">Which Journey Are You On?</h2>
            <p className="text-ink/60 mt-3 leading-relaxed">Pick the one that fits. The guide will ask a few quick questions, then point you in the right direction.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {Object.values(JOURNEYS).map((j) => {
              const active = journey === j.key;
              return (
                <button key={j.key} onClick={() => startJourney(j.key)}
                  className={`group text-left rounded-2xl border p-7 transition-all hover:-translate-y-1 ${active ? "border-navy bg-navy-50 shadow-lg" : "border-ink/10 bg-white hover:border-navy/40 hover:shadow-lg"}`}>
                  <div className="h-12 w-12 rounded-xl bg-navy/5 text-navy grid place-items-center group-hover:bg-navy group-hover:text-white transition-colors">
                    <j.icon size={24} />
                  </div>
                  <h3 className="font-hero text-xl font-semibold text-ink mt-5">{j.label}</h3>
                  <p className="text-sm text-ink/55 mt-2 leading-relaxed">{j.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ember">
                    Start the Guide <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* GUIDANCE CONVERSATION */}
      <section id="guide" className="bg-[#eef2f9] py-16 md:py-20 border-b border-ink/10">
        <div className="max-w-3xl mx-auto px-6">
          <div className="mb-6">
            <div className="text-xs uppercase tracking-[0.22em] text-ember font-semibold">Your Guide</div>
            <h2 className="font-hero text-2xl md:text-3xl font-medium text-ink mt-3 leading-snug">Let's Talk It Through</h2>
            <p className="text-ink/60 mt-3 leading-relaxed">Answer a few quick questions and get pointed in the right direction.</p>
          </div>

          {!journey ? (
            <div className="rounded-2xl border border-ink/10 bg-white p-10 text-center">
              <Compass size={32} className="mx-auto text-navy/40" />
              <p className="text-ink/55 mt-4">Pick a journey above to start the guided conversation.</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-ink/10 bg-white overflow-hidden shadow-sm">
              {/* convo header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-ink/10 bg-white">
                <div className="flex items-center gap-2.5">
                  <span className="h-8 w-8 rounded-lg bg-navy text-white grid place-items-center"><Sparkles size={15} /></span>
                  <span className="font-medium text-ink text-sm">RIMS Guide</span>
                </div>
                <button onClick={() => startJourney(journey)} className="inline-flex items-center gap-1.5 text-xs text-ink/50 hover:text-navy transition-colors">
                  <RotateCcw size={13} /> Restart
                </button>
              </div>
              {/* messages */}
              <div ref={convoRef} className="px-5 py-5 space-y-3 max-h-[360px] overflow-y-auto">
                {messages.map((m, i) => (
                  <div key={i} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                    <div className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "bg-navy text-white rounded-br-sm" : "bg-slate-100 text-ink rounded-bl-sm"}`}>
                      {m.result ? (
                        <div>
                          <div className="font-semibold text-ink">{m.result.headline}</div>
                          <p className="mt-1.5 text-ink/80">{m.result.body}</p>
                          <p className="mt-2 text-ink/80">{m.result.next}</p>
                        </div>
                      ) : m.text}
                    </div>
                    {m.role === "ai" && m.chips && (
                      <div className="flex flex-wrap gap-2 mt-2 max-w-[82%]">
                        {m.chips.map((c) => (
                          <button key={c} onClick={() => handleChip(c)}
                            className="rounded-full border border-ember/30 bg-white px-3 py-1 text-xs text-ember hover:bg-ember hover:text-white transition-colors">
                            {c}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {/* options / chips */}
              <div className="px-5 py-4 border-t border-ink/10 bg-slate-50/50">
                {currentStep ? (
                  <div className="flex flex-wrap gap-2">
                    {currentStep.options.map((opt) => (
                      <button key={opt} onClick={() => chooseOption(opt)}
                        className="rounded-full border border-navy/25 bg-white px-3.5 py-1.5 text-sm text-navy hover:bg-navy hover:text-white transition-colors">
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : chatOpen ? (
                  <div className="flex items-center gap-2">
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      placeholder="Ask me anything about courses, hubs, funding..."
                      className="flex-1 rounded-lg border border-ink/15 bg-white px-3.5 py-2.5 text-sm focus:border-navy outline-none"
                    />
                    <button onClick={handleSend} className="h-10 w-10 rounded-lg bg-navy text-white grid place-items-center hover:bg-navy-800 transition-colors shrink-0">
                      <Send size={16} />
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* RESOURCES */}
      <section id="resources" className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-ember font-semibold">Read & Explore</div>
              <h2 className="font-hero text-2xl md:text-3xl font-medium text-ink mt-3 leading-snug">Guides and Resources</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {resCats.map((c) => (
                <button key={c} onClick={() => setResFilter(c)}
                  className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${resFilter === c ? "bg-navy text-white" : "border border-ink/15 text-ink/60 hover:bg-slate-100"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredResources.map((r) => (
              <Link key={r.slug} to={`/career-guidance/guides/${r.slug}`} className="group rounded-2xl border border-ink/10 bg-white overflow-hidden hover:border-navy/40 hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col">
                <div className="relative h-40 overflow-hidden">
                  <div className={`h-full w-full bg-gradient-to-br ${r.gradient} group-hover:scale-105 transition-transform duration-300`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-sm text-[11px] uppercase tracking-wide font-semibold text-navy px-2.5 py-1">{r.cat}</span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-hero text-lg font-semibold text-ink leading-snug group-hover:text-navy transition-colors">{r.title}</h3>
                  <p className="text-sm text-ink/55 mt-2 leading-relaxed flex-1">{r.excerpt}</p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-ink/5">
                    <span className="inline-flex items-center gap-1.5 text-xs text-ink/40"><Clock size={13} /> {r.read}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-ember opacity-0 group-hover:opacity-100 transition-opacity">Read <ChevronRight size={14} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-xs text-ink/40 mt-6">More guides are being added.</p>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-ink text-white py-16 md:py-20" style={{ borderBottom: "4px solid #D96313" }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Sparkles size={28} className="mx-auto text-ember" />
          <h2 className="font-hero text-2xl md:text-3xl font-medium mt-4 leading-snug">Guidance That Grows with You.</h2>
          <p className="text-white/65 mt-4 leading-relaxed max-w-xl mx-auto">
            This is an early preview. The full version uses AI to give personalised recommendations, match you to real programmes and opportunities, and guide you through every stage - from choosing a course to commercialising an innovation.
          </p>
          <Link to="/register" className="inline-flex items-center gap-2 mt-7 rounded-lg bg-ember px-7 py-3.5 text-base font-medium text-white hover:brightness-110 transition shadow-lg shadow-ember/20">
            Create an Account <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
