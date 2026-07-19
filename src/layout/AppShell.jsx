import { NavLink, useNavigate, useLocation, Link } from "react-router-dom";
import { useStore, selectors } from "../store/store";
import { Landmark, Building2, Lightbulb, Network, Wrench, RotateCcw, LogOut, ChevronDown, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

// Collapsible nav group with a chevron toggle (e.g. Research & Innovation submenu).
function NavGroup({ item, onNavigate }) {
  const { pathname } = useLocation();
  const childActive = item.children.some((c) => pathname === c.to || pathname.startsWith(c.to + "/"));
  const [open, setOpen] = useState(childActive);
  // Auto-open when navigating to one of its pages; stays as toggled otherwise.
  useEffect(() => { if (childActive) setOpen(true); }, [childActive]);
  return (
    <div>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-[2px] text-sm transition ${childActive ? "text-white font-semibold" : "text-white/75 hover:bg-white/10"}`}>
        <span>{item.label}</span>
        <ChevronDown size={16} className={`transition-transform ${open ? "" : "-rotate-90"}`} />
      </button>
      {open && (
        <div className="space-y-1 mt-1">
          {item.children.map((c) => (
            <NavLink key={c.to} to={c.to} end={c.end} onClick={onNavigate}
              className={({ isActive }) => `block pl-6 pr-3 py-2 rounded-[2px] text-sm transition ${isActive ? "bg-white/15 font-semibold" : "text-white/75 hover:bg-white/10"}`}>
              {c.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

const roleIcon = { government: Landmark, university: Building2, tvet: Wrench, innovator: Lightbulb, hub: Network };
const roleLabel = { government: "Government / STI", university: "University", tvet: "TVET Institute", innovator: "Innovator", hub: "Hub Manager", receiver: "Application Receiver", committee: "Review Committee" };

const NAV = {
  government: [
    { to: "/government", label: "Dashboard", end: true },
    { to: "/government/hubs", label: "Regional Hubs" },
    { to: "/government/onboarding", label: "University Onboarding" },
    { to: "/government/approvals", label: "Innovator Approvals" },
    { to: "/government/standards", label: "Collaboration Standards" },
    { label: "Research & Innovation", children: [
      { to: "/government/research/projects", label: "Projects" },
      { to: "/government/research/groups", label: "Research Groups" },
      { to: "/government/research/competitions", label: "Competitions" },
      { to: "/government/research/awards", label: "Best Projects" },
    ] },
    { to: "/government/users", label: "User Management" },
    { to: "/government/settings", label: "System Settings" },
  ],
  university: [
    { to: "/university", label: "Dashboard", end: true },
    { to: "/university/structure", label: "Academic Structure" },
    { to: "/university/staff", label: "Staff & Committees" },
    { to: "/university/students", label: "Students" },
    { label: "Research & Innovation", children: [
      { to: "/university/research/projects", label: "Projects" },
      { to: "/university/research/groups", label: "Research Groups" },
      { to: "/university/research/academic", label: "Academic Research" },
      { to: "/university/research/competitions", label: "Competitions" },
      { to: "/university/research/awards", label: "Best Projects" },
    ] },
  ],
  tvet: [
    { to: "/tvet", label: "Dashboard", end: true },
    { to: "/tvet/programmes", label: "Trade Departments" },
    { to: "/tvet/trainees", label: "Trainees" },
    { label: "Research & Innovation", children: [
      { to: "/tvet/research/projects", label: "Projects" },
      { to: "/tvet/research/groups", label: "Research Groups" },
      { to: "/tvet/research/competitions", label: "Competitions" },
      { to: "/tvet/research/awards", label: "Best Projects" },
    ] },
  ],
  innovator: [
    { to: "/innovator", label: "Workspace", end: true },
  ],
  receiver: [
    { to: "/receiver", label: "Application Intake", end: true },
  ],
  committee: [
    { to: "/committee", label: "Review Committee", end: true },
  ],
  hub: [
    { to: "/hub", label: "Hub Overview", end: true },
    { to: "/hub/approvals", label: "Final Approval" },
    { to: "/hub/members", label: "Members & Approvals" },
    { to: "/hub/mentorship", label: "Mentorship" },
    { to: "/hub/activities", label: "Activities" },
    { to: "/hub/events", label: "Events" },
    { to: "/hub/exhibitions", label: "Exhibitions" },
    { to: "/hub/resources", label: "Resources" },
    { to: "/hub/programmes", label: "Programmes" },
  ],
};

function UserMenu() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const acct = selectors.currentAccount(state);
  if (!acct) return null;
  return (
    <div className="relative">
      <button className="btn-outline" onClick={() => setOpen((o) => !o)}>
        <span className="h-6 w-6 rounded-full bg-navy text-white grid place-items-center text-xs font-bold">{acct.name.charAt(0)}</span>
        <span className="hidden sm:inline">{acct.name}</span>
        <ChevronDown size={16} />
      </button>
      {open && (
        <div className="absolute right-0 mt-1 w-56 card p-1 z-30">
          <div className="px-3 py-2 border-b border-slate-100">
            <div className="text-sm font-semibold text-ink">{acct.name}</div>
            <div className="text-xs text-secondary">{acct.email}</div>
          </div>
          <button className="w-full text-left px-3 py-2 rounded-[2px] text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
            onClick={() => { dispatch({ type: "LOGOUT" }); setOpen(false); navigate("/"); }}>
            <LogOut size={15} /> Log out
          </button>
        </div>
      )}
    </div>
  );
}

export default function AppShell({ children }) {
  const { state, dispatch } = useStore();
  const [navOpen, setNavOpen] = useState(false);
  const role = state.session?.role || state.role;
  let nav = NAV[role] || [];
  if (role === "innovator") {
    const inv = state.innovators.find((i) => i.id === selectors.currentAccount(state)?.innovatorId);
    if (inv && inv.status === "approved") {
      nav = [
        { to: "/innovator", label: "Workspace", end: true },
        { to: "/innovator/projects", label: "My Projects" },
        { to: "/innovator/opportunities", label: "Opportunities" },
        { to: "/innovator/events", label: "Events" },
        { to: "/innovator/exhibitions", label: "Exhibitions" },
        { to: "/innovator/messages", label: "Messages" },
        { to: "/innovator/forum", label: "Forum" },
        { to: "/innovator/profile", label: "Profile & Team" },
        { to: "/innovator/connect", label: "Innovator Connect" },
        { to: "/innovator/meetings", label: "Meetings" },
      ];
    }
  }
  const Icon = roleIcon[role] || Landmark;
  return (
    <div className="min-h-screen desktop:flex">
      {/* Scrim on mobile when the drawer is open */}
      {navOpen && <div className="fixed inset-0 bg-slate-900/40 z-30 desktop:hidden" onClick={() => setNavOpen(false)} aria-hidden="true" />}

      <aside className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 bg-navy text-white flex flex-col transform transition-transform duration-200
        ${navOpen ? "translate-x-0" : "-translate-x-full"} desktop:translate-x-0 desktop:static desktop:z-auto`}>
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
          <Link to="/" className="block" onClick={() => setNavOpen(false)}>
            <div className="text-xl font-extrabold tracking-tight font-display">RIMS</div>
            <div className="text-[11px] text-white/60 leading-tight mt-0.5">Enhancing Research &amp; Innovation</div>
          </Link>
          <button className="desktop:hidden text-white/70 hover:text-white" onClick={() => setNavOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>
        <div className="px-4 py-3 flex items-center gap-2 text-white/80 text-sm border-b border-white/10">
          <Icon size={20} strokeWidth={1.75} /><span>{roleLabel[role] || role}</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {nav.map((item) => item.children ? (
            <NavGroup key={item.label} item={item} onNavigate={() => setNavOpen(false)} />
          ) : (
            <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setNavOpen(false)}
              className={({ isActive }) => `block px-3 py-2 rounded-[2px] text-sm transition ${isActive ? "bg-white/15 font-semibold" : "text-white/75 hover:bg-white/10"}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-3 py-4 border-t border-white/10">
          <button className="w-full btn-ghost text-white/70 hover:bg-white/10"
            onClick={() => { if (confirm("Reset all demo data to the seeded state? You will be logged out.")) { dispatch({ type: "RESET" }); } }}>
            <RotateCcw size={16} /> Reset Demo Data
          </button>
          <div className="text-[10px] text-white/40 text-center mt-3">RIMS by Interlet Limited</div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-hairline flex items-center justify-between px-4 desktop:px-6">
          <div className="flex items-center gap-3">
            <button className="desktop:hidden text-secondary hover:text-navy" onClick={() => setNavOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
            <div className="text-sm text-muted hidden sm:block">Research &amp; Innovation Management System</div>
          </div>
          <UserMenu />
        </header>
        <main className="flex-1 px-4 tablet:px-5 desktop:px-6 py-6 overflow-y-auto bg-page">{children}</main>
      </div>
    </div>
  );
}
