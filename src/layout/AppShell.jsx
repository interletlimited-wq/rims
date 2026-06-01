import { NavLink, useNavigate, Link } from "react-router-dom";
import { useStore, selectors } from "../store/store";
import { Landmark, Building2, Lightbulb, Network, RotateCcw, LogOut, ChevronDown } from "lucide-react";
import { useState } from "react";

const roleIcon = { government: Landmark, university: Building2, innovator: Lightbulb, hub: Network };
const roleLabel = { government: "Government / STI", university: "University", innovator: "Innovator", hub: "Hub Manager", receiver: "Application Receiver", committee: "Review Committee" };

const NAV = {
  government: [
    { to: "/government", label: "Dashboard", end: true },
    { to: "/government/hubs", label: "Regional Hubs" },
    { to: "/government/onboarding", label: "University Onboarding" },
    { to: "/government/approvals", label: "Innovator Approvals" },
    { to: "/government/standards", label: "Collaboration Standards" },
  ],
  university: [
    { to: "/university", label: "Dashboard", end: true },
    { to: "/university/structure", label: "Academic Structure" },
    { to: "/university/staff", label: "Staff & Committees" },
    { to: "/university/students", label: "Students" },
    { to: "/university/research", label: "Research & Innovations" },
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
            <div className="text-sm font-semibold text-slate-800">{acct.name}</div>
            <div className="text-xs text-slate-500">{acct.email}</div>
          </div>
          <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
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
  const role = state.session?.role || state.role;
  let nav = NAV[role] || [];
  if (role === "innovator") {
    const inv = state.innovators.find((i) => i.id === selectors.currentAccount(state)?.innovatorId);
    if (inv && inv.status === "approved") {
      nav = [
        { to: "/innovator", label: "Workspace", end: true },
        { to: "/innovator/projects", label: "My Projects" },
        { to: "/innovator/opportunities", label: "Opportunities" },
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
    <div className="min-h-screen flex">
      <aside className="w-64 shrink-0 bg-navy text-white flex flex-col">
        <Link to="/" className="px-5 py-5 border-b border-white/10 block">
          <div className="text-xl font-extrabold tracking-tight font-display">RIMS</div>
          <div className="text-[11px] text-white/60 leading-tight mt-0.5">Enhancing Research &amp; Innovation</div>
        </Link>
        <div className="px-4 py-3 flex items-center gap-2 text-white/80 text-sm border-b border-white/10">
          <Icon size={16} /><span>{roleLabel[role] || role}</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}
              className={({ isActive }) => `block px-3 py-2 rounded-lg text-sm transition ${isActive ? "bg-white/15 font-semibold" : "text-white/75 hover:bg-white/10"}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-3 py-4 border-t border-white/10">
          <button className="w-full btn text-white/70 hover:bg-white/10 justify-center"
            onClick={() => { if (confirm("Reset all demo data to the seeded state? You will be logged out.")) { dispatch({ type: "RESET" }); } }}>
            <RotateCcw size={15} /> Reset demo data
          </button>
          <div className="text-[10px] text-white/40 text-center mt-3">RIMS by Interlet Limited</div>
        </div>
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div className="text-sm text-slate-400">Research &amp; Innovation Management System</div>
          <UserMenu />
        </header>
        <main className="flex-1 p-6 overflow-y-auto bg-slate-50">{children}</main>
      </div>
    </div>
  );
}
