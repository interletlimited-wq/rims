import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowRight, Smartphone, Landmark, GraduationCap, Lightbulb, Briefcase, Boxes, MessagesSquare, Presentation, TrendingUp, Sparkles, BadgeCheck, Compass, Building2 } from "lucide-react";

const MENUS = {
  Platform: {
    columns: [
      { heading: "Build & belong", items: [
        { icon: Landmark, label: "Regional Innovation Hubs", desc: "Join, get vetted, access resources", hash: "/#hubs" },
        { icon: Boxes, label: "Innovators' Workspace", desc: "Projects, teams, documents", hash: "/#workspace" },
      ]},
      { heading: "Connect & grow", items: [
        { icon: MessagesSquare, label: "Collaboration Tools", desc: "Messaging, calls, networking, forum", hash: "/#collaboration" },
        { icon: Presentation, label: "Exhibitions & Showcase", desc: "Expos and the innovation showroom", hash: "/#exhibitions" },
        { icon: TrendingUp, label: "Commercialisation", desc: "Investor linkage, IP, grants", hash: "/#commercialisation" },
      ]},
    ],
    featured: { title: "One platform, the whole journey", body: "From a first idea to a funded venture - everything in one national backbone.", cta: "See How It Works", hash: "/#hubs" },
  },
  Solutions: {
    columns: [
      { heading: "Public & academic", items: [
        { icon: Landmark, label: "Government & STI", desc: "Coordinate and oversee the ecosystem", hash: "/#solutions" },
        { icon: GraduationCap, label: "Universities & TVETs", desc: "Run research and innovation end to end", hash: "/#solutions" },
      ]},
      { heading: "Innovators & capital", items: [
        { icon: Lightbulb, label: "Innovators & Researchers", desc: "Workspace, hub, mentorship, funding", hash: "/#solutions" },
        { icon: Briefcase, label: "Industry, Investors & Funders", desc: "Discover investment-ready innovation", hash: "/#solutions" },
      ]},
    ],
    featured: { title: "Built for everyone in the ecosystem", body: "Every participant pursues their own work - and strengthens the national whole.", cta: "Explore Solutions", hash: "/#solutions" },
  },
  Innovation: {
    columns: [
      { heading: "Intelligence", items: [
        { icon: Sparkles, label: "AI-Driven Career Guidance", desc: "Guidance matched to industry demand", to: "/career-guidance" },
        { icon: Compass, label: "Mentorship", desc: "Structured mentor-mentee programmes", hash: "/#guidance" },
      ]},
      { heading: "Skills & proof", items: [
        { icon: GraduationCap, label: "Capacity Building & Skills", desc: "Training and learning paths", soon: true },
        { icon: BadgeCheck, label: "Verifiable Credentials", desc: "Certificates and badges you can verify", soon: true },
      ]},
    ],
    featured: { title: "Intelligent by design", body: "RIMS doesn't just store your work - it actively connects it to what moves it forward.", cta: "Explore Career Guidance", to: "/career-guidance" },
  },
  About: {
    columns: [
      { heading: "The platform", items: [
        { icon: Building2, label: "About RIMS", desc: "The vision behind the platform", hash: "/#about" },
        { icon: MessagesSquare, label: "Contact", desc: "Get in touch with the team", hash: "/#contact" },
      ]},
      { heading: "Stay in touch", items: [
        { icon: Presentation, label: "News & Events", desc: "Across the ecosystem", soon: true },
        { icon: Smartphone, label: "Mobile App", desc: "iOS and Android - coming soon", soon: true },
      ]},
    ],
    featured: { title: "A national platform", body: "RIMS by Interlet - connecting Uganda's research and innovation.", cta: "Learn More", hash: "/#about" },
  },
};

const MENU_ICONS = { Platform: Boxes, Solutions: Briefcase, Innovation: Sparkles, About: Building2 };

function MegaItem({ c, setOpen }) {
  const Inner = (
    <div className="group/item flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-parchment transition-colors">
      <div className="h-9 w-9 shrink-0 rounded-lg bg-navy/5 text-navy grid place-items-center group-hover/item:bg-navy group-hover/item:text-white transition-colors">
        <c.icon size={17} />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-ink">{c.label}</span>
          {c.soon && <span className="text-[9px] uppercase tracking-wide text-ember bg-ember/10 px-1.5 py-0.5 rounded">Soon</span>}
        </div>
        <div className="text-xs text-ink/45 mt-0.5 leading-snug">{c.desc}</div>
      </div>
    </div>
  );
  if (c.to) return <Link to={c.to} onClick={() => setOpen && setOpen(null)}>{Inner}</Link>;
  if (c.hash) return <a href={c.hash} onClick={() => setOpen && setOpen(null)}>{Inner}</a>;
  return <div className="cursor-default">{Inner}</div>;
}

function MegaMenu({ name, open, setOpen, light }) {
  const data = MENUS[name];
  const isOpen = open === name;
  const Icon = MENU_ICONS[name];
  return (
    <div className="relative" onMouseEnter={() => setOpen(name)} onMouseLeave={() => setOpen(null)}>
      <button className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors ${light ? "text-white/80 hover:text-white" : "text-ink hover:text-navy"}`}>
        {Icon && <Icon size={15} className="opacity-70" />}
        {name}
        <ChevronDown size={14} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2">
          <div className="w-[680px] rounded-2xl border border-ink/10 bg-white shadow-2xl shadow-ink/10 overflow-hidden">
            <div className="grid grid-cols-[1fr_1fr_0.9fr]">
              {data.columns.map((col) => (
                <div key={col.heading} className="p-3">
                  <div className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-[0.18em] text-ink/35 font-semibold">{col.heading}</div>
                  {col.items.map((c) => <MegaItem key={c.label} c={c} setOpen={setOpen} />)}
                </div>
              ))}
              <div className="bg-ink p-6 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-ember font-semibold mb-2">Featured</div>
                  <div className="font-display text-lg font-semibold text-white leading-snug">{data.featured.title}</div>
                  <p className="text-xs text-white/55 mt-2 leading-relaxed">{data.featured.body}</p>
                </div>
                {data.featured.to
                  ? <Link to={data.featured.to} className="inline-flex items-center gap-1.5 text-ember text-sm font-medium mt-4 hover:gap-2.5 transition-all">{data.featured.cta} <ArrowRight size={15} /></Link>
                  : <a href={data.featured.hash} className="inline-flex items-center gap-1.5 text-ember text-sm font-medium mt-4 hover:gap-2.5 transition-all">{data.featured.cta} <ArrowRight size={15} /></a>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PublicHeader({ transparent = false }) {
  const [open, setOpen] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const light = transparent && !scrolled;
  return (
    <header className={`sticky top-0 z-40 transition-all ${scrolled ? "bg-white border-b border-ink/10 shadow-sm" : transparent ? "bg-transparent border-b border-transparent" : "bg-white border-b border-ink/10"}`}>
      <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-navy grid place-items-center text-white font-display font-semibold">R</div>
          <div className="leading-tight">
            <div className={`font-display text-lg font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>RIMS</div>
            <div className={`text-[9px] uppercase tracking-[0.18em] ${light ? "text-white/55" : "text-ink/45"}`}>Research &amp; Innovation</div>
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-1">
          {Object.keys(MENUS).map((name) => (
            <span key={name} className="flex items-center">
              {name === "About" && (
                <Link to="/login" onClick={() => setOpen(null)} className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors ${light ? "text-white/80 hover:text-white" : "text-ink hover:text-navy"}`}><MessagesSquare size={15} /> Innovation Forum</Link>
              )}
              <MegaMenu name={name} open={open} setOpen={setOpen} light={light} />
            </span>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-2">
          <Link to="/login" className={`px-4 py-2 text-sm font-medium transition-colors ${light ? "text-white/80 hover:text-white" : "text-ink hover:text-navy"}`}>Log In</Link>
          <Link to="/register" className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${light ? "bg-white text-ink hover:bg-white/90" : "bg-navy text-white hover:bg-navy-800"}`}>Get Started <ArrowRight size={15} /></Link>
        </div>
        <button className={`lg:hidden p-2 ${light ? "text-white" : "text-ink"}`} onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
      </div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-parchment shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between px-5 h-16 border-b border-ink/10">
              <span className="font-display text-lg font-semibold text-ink">Menu</span>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-ink"><X size={22} /></button>
            </div>
            <div className="px-3 py-4">
              {Object.entries(MENUS).map(([name, data]) => (
                <div key={name} className="mb-4">
                  <div className="px-3 text-xs uppercase tracking-wide text-ink/40 font-semibold mb-1">{name}</div>
                  {data.columns.flatMap((col) => col.items).map((c) => {
                    const label = <div className="flex items-center gap-2 px-3 py-2 text-sm text-ink/80">{c.label}{c.soon && <span className="text-[9px] uppercase text-ember bg-ember/10 px-1.5 py-0.5 rounded">Soon</span>}</div>;
                    if (c.to) return <Link key={c.label} to={c.to} onClick={() => setMobileOpen(false)}>{label}</Link>;
                    if (c.hash) return <a key={c.label} href={c.hash} onClick={() => setMobileOpen(false)}>{label}</a>;
                    return <div key={c.label}>{label}</div>;
                  })}
                </div>
              ))}
              <Link to="/login" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-ink/80 mb-2">
                <MessagesSquare size={16} className="text-navy" /> Innovation Forum
              </Link>
              <div className="px-3 pt-4 border-t border-ink/10 space-y-2">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="block w-full text-center py-2.5 rounded-lg border border-ink/15 text-sm font-medium text-ink">Log In</Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="block w-full text-center py-2.5 rounded-lg bg-navy text-white text-sm font-medium">Get Started</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function PublicFooter() {
  const cols = [
    { title: "Platform", links: ["Regional Innovation Hubs", "Workspaces", "Collaboration Tools", "Exhibitions & Showcase", "Commercialisation"] },
    { title: "Solutions", links: ["Government & STI", "Universities & TVETs", "Innovators & Researchers", "Industry & Investors"] },
    { title: "Innovation", links: ["AI Career Guidance", "Capacity Building", "Digital Credentials"] },
    { title: "About", links: ["About RIMS", "News & Events", "Contact"] },
  ];
  return (
    <footer className="bg-ink text-white/70">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-9 w-9 rounded-lg bg-ember grid place-items-center text-white font-display font-semibold">R</div>
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold text-white">RIMS</div>
                <div className="text-[9px] uppercase tracking-[0.18em] text-white/40">Research &amp; Innovation</div>
              </div>
            </div>
            <p className="text-sm text-white/55 max-w-xs leading-relaxed">Uganda's national platform connecting research, innovation, institutions and capital into one coordinated ecosystem.</p>
            <div className="mt-6">
              <div className="text-xs uppercase tracking-wide text-white/40 mb-2 flex items-center gap-1.5"><Smartphone size={13} /> Mobile app</div>
              <div className="flex gap-2">
                <span className="inline-flex items-center rounded-lg border border-white/15 px-3 py-2 text-xs text-white/60">App Store - Soon</span>
                <span className="inline-flex items-center rounded-lg border border-white/15 px-3 py-2 text-xs text-white/60">Google Play - Soon</span>
              </div>
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-semibold text-white mb-3">{col.title}</div>
              <ul className="space-y-2">
                {col.links.map((l) => <li key={l}><span className="text-sm text-white/55 hover:text-white transition-colors cursor-pointer">{l}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <div>&copy; {new Date().getFullYear()} RIMS by Interlet Limited. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="https://www.interlet.net" className="hover:text-white transition-colors">www.interlet.net</a>
            <span>+256 774 910575</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function PublicLayout({ children, hideFooter = false, heroTransparent = false }) {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="min-h-screen bg-parchment text-ink flex flex-col">
      <PublicHeader transparent={heroTransparent} />
      <main className="flex-1">{children}</main>
      {!hideFooter && <PublicFooter />}
    </div>
  );
}
