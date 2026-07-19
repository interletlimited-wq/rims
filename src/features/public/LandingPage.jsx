import { Link } from "react-router-dom";
import {
  ArrowRight, Landmark, GraduationCap, Lightbulb, Briefcase,
  Network, Boxes, MessagesSquare, Presentation, TrendingUp,
  Sparkles, BadgeCheck, Compass,
} from "lucide-react";
import { useStore } from "../../store/store";

const capabilities = [
  { icon: Landmark, title: "Regional Innovation Hubs", body: "Join a hub near you, get vetted, and access shared resources, mentorship, activities and competitions.", tag: "hubs" },
  { icon: Boxes, title: "Innovators' Workspace", body: "A digital and physical workspace for your projects, your team, and the documents that move them forward.", tag: "workspace" },
  { icon: MessagesSquare, title: "Collaboration Tools", body: "Private and group messaging, virtual calls and meetings, a national directory, and an open innovation forum.", tag: "collaboration" },
  { icon: Presentation, title: "Exhibitions & Showcase", body: "Virtual exhibitions and expos, and an innovation showroom that puts your work in front of the right people.", tag: "exhibitions" },
  { icon: TrendingUp, title: "Commercialisation & Linkage", body: "Reach industry, investors and funders. Manage IP, grants and projects from one place.", tag: "commercialisation" },
  { icon: Compass, title: "Mentorship & Guidance", body: "Structured mentorship and AI-driven career guidance, from a student's first year through to the market.", tag: "guidance" },
];

const audiences = [
  { icon: Landmark, label: "Government & STI", text: "Stand up regional hubs, set collaboration standards, and oversee the national ecosystem with live, data-driven insight." },
  { icon: GraduationCap, label: "Universities & TVETs", text: "Build your academic structure, onboard staff and students, and run research and innovation from proposal to recognition." },
  { icon: Lightbulb, label: "Innovators & Researchers", text: "Register into a hub, get a workspace, collaborate, showcase your work, and reach mentorship and funding." },
  { icon: Briefcase, label: "Industry, Investors & Funders", text: "Discover investment-ready innovation and talent from across the country, and back the ideas worth scaling." },
];

const aiFeatures = [
  { icon: Sparkles, title: "AI Career Guidance", body: "Personalised course and career recommendations, with reasons, matched to real industry demand." },
  { icon: Network, title: "Talent-Opportunity Matching", body: "Connects the right people to the right hubs, mentors, programmes and funding." },
  { icon: BadgeCheck, title: "Verifiable Credentials", body: "Skills and achievements recorded as credentials employers and partners can trust." },
];

function Eyebrow({ children }) {
  return <div className="text-xs uppercase tracking-[0.22em] text-ember font-semibold">{children}</div>;
}

export default function LandingPage() {
  const { state } = useStore();
  // Live counts from the demo store where available; the rest are representative figures.
  const stats = [
    { value: String(state.hubs.length), label: "Regional innovation hubs" },
    { value: String(state.universities.length), label: "Institutions & TVETs" },
    { value: String(state.innovators.length), label: "Innovators & researchers" },
    { value: "85", label: "R&I groups" },
    { value: "9", label: "Upcoming competitions" },
    { value: "6", label: "Virtual exhibitions" },
    { value: "140", label: "Investors, funders & industry" },
    { value: "30+", label: "Active expos" },
  ];

  return (
    <div className="landing">
      {/* ---------------- HERO ---------------- */}
      <section className="relative -mt-[68px] h-[550px] flex items-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy to-ink">
          <div className="absolute inset-0 opacity-[0.18] pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff33 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/25" />
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-10 pt-[68px]">
          <div className="max-w-3xl pl-2 md:pl-6">
            <div className="reveal reveal-1 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] tracking-wide text-white/80 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              A NATIONAL PLATFORM FOR UGANDA'S RESEARCH &amp; INNOVATION
            </div>
            <h1 className="reveal reveal-2 font-hero text-[1.7rem] md:text-[2.1rem] lg:text-[2.3rem] font-semibold leading-[1.25] tracking-tight max-w-2xl">
              Where Research Becomes <span className="text-ember font-semibold">Innovation</span>, and Innovation Finds Its Future.
            </h1>
            <p className="reveal reveal-3 mt-6 text-base md:text-lg text-white/70 max-w-lg leading-relaxed">
              RIMS connects institutions, regional hubs, innovators, industry and funders on one national backbone - so ideas, talent and capital finally find one another.
            </p>
            <div className="reveal reveal-4 mt-8 flex flex-wrap items-center gap-3">
              <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-ember px-6 py-3 text-base font-medium text-white hover:brightness-110 transition shadow-lg shadow-ember/25">
                Create an Account <ArrowRight size={18} />
              </Link>
              <a href="#hubs" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3 text-base font-medium text-white hover:bg-white/10 transition">
                See How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- VISION (two-tone: white text left + full-height navy panel right) ---------------- */}
      <section id="about" className="bg-white border-b border-ink/10 pt-[10px]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[3fr_1fr] items-stretch min-h-[420px]">
            {/* left: the words */}
            <div className="flex flex-col justify-center py-14 pr-10">
              <Eyebrow>The agenda</Eyebrow>
              <h2 className="font-hero text-xl md:text-[1.7rem] font-medium text-ink mt-3 leading-[1.35] max-w-3xl">
                For too long, Uganda's research and innovation has lived in scattered pockets. RIMS brings it onto one coordinated national stage.
              </h2>
              <p className="text-ink/60 mt-5 max-w-2xl leading-relaxed">
                From a student's first idea to a funded venture, every step has lived in a different place - a different system, a different silo. RIMS is the connective layer: institutions, hubs, innovators, industry and government, working in one ecosystem with a shared goal.
              </p>
            </div>
            {/* right: full-height navy panel, square edges, flush right, touches section bottom */}
            <div className="relative overflow-hidden flex">
              <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-800 to-ink">
                <div className="absolute inset-0 opacity-[0.15] pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff33 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/35" />
              </div>
              <div className="relative p-8 flex flex-col justify-center text-white">
                <div className="text-[11px] uppercase tracking-[0.2em] text-ember font-semibold">One national backbone</div>
                <h3 className="font-hero text-xl md:text-2xl font-semibold mt-3 leading-snug">
                  From scattered effort to a coordinated programme.
                </h3>
                <p className="text-sm text-white/70 mt-3 leading-relaxed">
                  Join the platform connecting Uganda's institutions, hubs, innovators and funders - and be part of the national story.
                </p>
                <a href="#hubs" className="inline-flex items-center gap-2 mt-6 rounded-lg bg-ember px-5 py-3 text-sm font-medium text-white hover:brightness-110 transition w-fit shadow-lg shadow-ember/20">
                  See How It Works <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ---------------- CAPABILITIES ---------------- */}
      <section className="relative bg-[#eef2f9] border-y border-ink/5">
        <div className="absolute inset-0 opacity-[0.4] pointer-events-none" style={{ backgroundImage: "radial-gradient(#13233f22 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div id="hubs" className="relative max-w-7xl mx-auto px-6 py-20 md:py-24">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <Eyebrow>What you can do</Eyebrow>
            <h2 className="font-hero text-2xl md:text-3xl font-medium text-ink mt-3 leading-snug">One Platform, the Whole Journey</h2>
          </div>
          <p className="text-ink/55 max-w-md">Everything an idea needs to travel from the classroom or lab to the market - and everyone it needs to meet along the way.</p>
        </div>
        <div id="workspace" className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.map((c) => (
            <Link key={c.title} id={c.tag} to="/register" className="group rounded-2xl border border-ink/10 bg-white p-6 hover:border-navy/40 hover:shadow-xl hover:shadow-ink/5 hover:-translate-y-1 transition-all duration-200 flex flex-col">
              <div className="h-12 w-12 rounded-xl bg-navy/5 text-navy grid place-items-center group-hover:bg-navy group-hover:text-white transition-colors">
                <c.icon size={22} />
              </div>
              <h3 className="font-hero text-lg font-semibold text-ink mt-5">{c.title}</h3>
              <p className="text-sm text-ink/55 mt-2 leading-relaxed flex-1">{c.body}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ember opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                Learn More <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
        <div id="collaboration" /><div id="exhibitions" /><div id="commercialisation" /><div id="guidance" />
        </div>
      </section>

      {/* ---------------- AUDIENCES ---------------- */}
      <section id="solutions" className="relative bg-ink text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.15] pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff22 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/40 to-ink/90 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-24">
          <div className="max-w-2xl mb-14">
            <div className="text-xs uppercase tracking-[0.22em] text-ember font-semibold">Who it's for</div>
            <h2 className="font-hero text-2xl md:text-3xl font-medium text-white mt-3 leading-snug">Built for Everyone in the Ecosystem</h2>
            <p className="text-white/55 mt-4 leading-relaxed">Each participant pursues their own work - and every contribution strengthens the national whole.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
            {audiences.map((a) => (
              <div key={a.label} className="bg-ink/70 p-8 hover:bg-ink/50 transition-colors">
                <div className="h-11 w-11 rounded-xl bg-ember/15 text-ember grid place-items-center">
                  <a.icon size={20} />
                </div>
                <h3 className="font-hero text-xl font-semibold text-white mt-5">{a.label}</h3>
                <p className="text-sm text-white/55 mt-3 leading-relaxed">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- AI / INNOVATION ---------------- */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Eyebrow>Intelligent by Design</Eyebrow>
            <h2 className="font-hero text-2xl md:text-3xl font-medium text-ink mt-3 leading-snug">
              Guidance and Matching, Powered by AI
            </h2>
            <p className="text-ink/60 mt-5 leading-relaxed max-w-lg">
              RIMS doesn't just store your work - it actively connects it. AI-driven career guidance helps students find their path, and intelligent matching links innovation to the mentors, programmes and capital that move it forward.
            </p>
            <Link to="/career-guidance" className="inline-flex items-center gap-2 mt-7 text-ember font-medium hover:gap-3 transition-all">
              Explore Career Guidance <ArrowRight size={17} />
            </Link>
          </div>
          <div className="space-y-4">
            {aiFeatures.map((f) => (
              <div key={f.title} className="flex gap-4 rounded-2xl border border-ink/10 bg-white p-5">
                <div className="h-11 w-11 shrink-0 rounded-xl bg-ember/10 text-ember grid place-items-center">
                  <f.icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-ink">{f.title}</h3>
                  <p className="text-sm text-ink/55 mt-1 leading-relaxed">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CLOSING (two-tone: statement + live stats panel) ---------------- */}
      <section id="contact" className="bg-white border-t border-ink/10 border-b-4 border-b-[#D96313]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 items-stretch min-h-[440px]">
            {/* left: closing statement */}
            <div className="flex flex-col justify-center py-16 pr-0 lg:pr-12">
              <Eyebrow>Join the movement</Eyebrow>
              <h2 className="font-hero text-2xl md:text-3xl font-medium text-ink mt-3 leading-snug max-w-md">
                Be Part of the National Innovation Story.
              </h2>
              <p className="text-ink/60 mt-5 max-w-md leading-relaxed">
                Government, universities and TVETs, innovators, industry and funders - join the platform turning scattered effort into a coordinated national programme.
              </p>
              <Link to="/register" className="inline-flex items-center gap-2 mt-7 rounded-lg bg-ember px-7 py-3.5 text-base font-medium text-white hover:brightness-110 transition w-fit shadow-lg shadow-ember/20">
                Get Started <ArrowRight size={18} />
              </Link>
            </div>

            {/* right: stats panel - dark gradient background */}
            <div className="relative overflow-hidden flex items-center">
              <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy to-ink">
                <div className="absolute inset-0 opacity-[0.15] pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff33 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
                <div className="absolute inset-0 bg-gradient-to-br from-ink/80 via-ink/50 to-navy/40" />
              </div>
              <div className="relative w-full p-10 md:p-12">
                <div className="text-[11px] uppercase tracking-[0.2em] text-ember font-semibold mb-6">The ecosystem today</div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-7">
                  {stats.map((st) => (
                    <div key={st.label}>
                      <div className="font-hero text-3xl font-semibold text-white">{st.value}</div>
                      <div className="text-xs text-white/55 mt-1 leading-snug">{st.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
