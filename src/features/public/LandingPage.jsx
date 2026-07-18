import { Link } from "react-router-dom";
import { useStore } from "../../store/store";
import {
  Landmark, Building2, Lightbulb, Compass, ArrowRight,
  Network, GraduationCap, Briefcase, ShieldCheck, Globe2,
} from "lucide-react";

const pillars = [
  { icon: Compass, title: "Mentorship & AI-Driven Career Guidance", body: "Personalised, always-on guidance from the first year of study, matching talent to paths, mentors and real industry demand." },
  { icon: Network, title: "Research & Innovation League", body: "Interuniversity competitions across STEM and the humanities, carried forward into IP, promotion and funding." },
  { icon: GraduationCap, title: "Capacity Building & Skills", body: "Hands-on training and verifiable credentials that turn ideas into ventures, and study into employment." },
  { icon: Globe2, title: "Research & Innovation Automation", body: "The full lifecycle on one national backbone - discoverable to hubs, industry, investors and funders." },
];

const actors = [
  { icon: Landmark, label: "Government / STI", text: "Stand up regional hubs, set collaboration standards, and oversee the ecosystem with data-driven insight." },
  { icon: Building2, label: "Universities", text: "Onboard, build your academic structure, and run research from proposal to committee approval." },
  { icon: Lightbulb, label: "Innovators & Researchers", text: "Register into a hub, get a workspace, collaborate remotely, and reach mentorship and funding." },
  { icon: Briefcase, label: "Industry & Funders", text: "Discover investment-ready innovations and university talent across the country." },
];

export default function LandingPage() {
  const { state } = useStore();
  const stats = [
    [String(state.hubs.length), "Regional hubs"],
    [String(state.universities.length), "Universities"],
    [String(state.innovators.length), "Innovators"],
  ];
  return (
    <div className="landing min-h-screen bg-[#0c1830] text-white">
      {/* top nav - sticky */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#0c1830]/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-accent grid place-items-center font-extrabold">R</div>
          <div className="leading-tight">
            <div className="font-display text-xl font-semibold tracking-tight">RIMS</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-white/50">Enhancing Research &amp; Innovation</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
          <a href="#pillars" className="hover:text-white transition">Pillars</a>
          <a href="#ecosystem" className="hover:text-white transition">Ecosystem</a>
          <Link to="/career-guidance" className="hover:text-white transition">Career Guidance</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/login" className="text-sm font-semibold text-white/80 hover:text-white px-4 py-2">Log in</Link>
          <Link to="/register" className="btn-cta bg-accent text-white hover:brightness-110 text-sm">Get started <ArrowRight size={15} /></Link>
        </div>
      </div>
      </header>

      {/* hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-24 h-[460px] w-[460px] rounded-full bg-accent/20 blur-[120px]" />
          <div className="absolute top-40 -left-24 h-[380px] w-[380px] rounded-full bg-[#2E5496]/25 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-14 pb-16 md:pt-16 md:pb-20">
          <div className="max-w-3xl">
            <div className="reveal reveal-1 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70 mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              A national platform for Uganda's research & innovation
            </div>
            <h1 className="reveal reveal-2 font-display text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
              The connective layer that was always
              <span className="text-accent"> missing.</span>
            </h1>
            <p className="reveal reveal-3 mt-5 text-lg text-white/70 max-w-xl leading-relaxed">
              One backbone linking institutions, regional hubs, industry, investors and funders -
              so talent, ideas and capital finally find one another.
            </p>
            <div className="reveal reveal-4 mt-7 flex flex-wrap items-center gap-3">
              <Link to="/register" className="btn-cta bg-accent text-white hover:brightness-110 px-5 py-3 text-base">
                Create an account <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn-cta border border-white/20 text-white hover:bg-white/10 px-5 py-3 text-base">
                Log in
              </Link>
              <Link to="/career-guidance" className="btn-cta text-white/70 hover:text-white px-3 py-3 text-base">
                Explore career guidance
              </Link>
            </div>

            <div className="reveal reveal-5 mt-10 flex gap-10">
              {stats.map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-xl font-semibold text-white">{n}</div>
                  <div className="text-xs text-white/50 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* pillars */}
      <section id="pillars" className="relative bg-white text-slate-800 rounded-t-[2.5rem]">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Four pillars</div>
              <h2 className="font-display text-4xl font-semibold text-navy mt-2">From the classroom to the market</h2>
            </div>
            <p className="text-slate-500 max-w-md">Four interlocking pillars that carry an idea through its full journey - and keep the people behind it connected at every step.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p) => (
              <div key={p.title} className="group rounded-2xl border border-slate-200 p-6 hover:border-navy hover:shadow-lg transition-all">
                <div className="h-12 w-12 rounded-xl bg-navy-50 text-navy grid place-items-center group-hover:bg-navy group-hover:text-white transition-colors">
                  <p.icon size={22} />
                </div>
                <h3 className="font-semibold text-navy mt-5 leading-snug">{p.title}</h3>
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ecosystem */}
      <section id="ecosystem" className="bg-slate-50 text-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">One ecosystem</div>
            <h2 className="font-display text-4xl font-semibold text-navy mt-2">Every actor, one platform</h2>
            <p className="text-slate-500 mt-3">Each participant pursues their own work while contributing to a shared national goal.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {actors.map((a) => (
              <div key={a.label} className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="h-11 w-11 rounded-xl bg-accent-50 text-accent grid place-items-center">
                  <a.icon size={20} />
                </div>
                <h3 className="font-semibold text-navy mt-4">{a.label}</h3>
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-navy text-white">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <ShieldCheck className="mx-auto text-accent" size={32} />
          <h2 className="font-display text-4xl font-semibold mt-5">Build the ecosystem with us</h2>
          <p className="text-white/70 mt-3 max-w-xl mx-auto">
            Government, universities, innovators and funders - join the platform that turns scattered
            effort into a coordinated national programme.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/register" className="btn-cta bg-accent text-white hover:brightness-110 px-6 py-3 text-base">Get started <ArrowRight size={18} /></Link>
            <Link to="/login" className="btn-cta border border-white/20 text-white hover:bg-white/10 px-6 py-3 text-base">Log in</Link>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="bg-[#0c1830] text-white/60">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div>© {new Date().getFullYear()} RIMS by Interlet Limited</div>
          <div className="flex items-center gap-6">
            <a href="https://www.interlet.net" className="hover:text-white transition">www.interlet.net</a>
            <span>+256 774 910575</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
