import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../../store/store";
import { ArrowRight, KeyRound } from "lucide-react";

const roleHome = { government: "/government", university: "/university", tvet: "/tvet", innovator: "/innovator", hub: "/hub", receiver: "/receiver", committee: "/committee", manager: "/hub" };

// Representative accounts for the evaluation panel - one per console.
const DEMO_CARDS = [
  { id: "acct_gov", label: "Government / STI" },
  { id: "acct_uni_mak", label: "University Admin" },
  { id: "acct_tvet", label: "TVET Institute" },
  { id: "acct_inv", label: "Innovator" },
  { id: "acct_hub", label: "Hub Manager" },
  { id: "acct_receiver", label: "Application Receiver" },
  { id: "acct_com_chair", label: "Review Committee" },
];

export default function Login() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setError("");
    const acct = state.accounts.find((a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password);
    if (!acct) { setError("Invalid email or password."); return; }
    dispatch({ type: "LOGIN", email, password });
    navigate(roleHome[acct.role] || "/");
  };

  const quick = (acct) => {
    dispatch({ type: "LOGIN", email: acct.email, password: acct.password });
    navigate(roleHome[acct.role] || "/");
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to your RIMS account.">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label">Email</label>
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.org" />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" />
        </div>
        {error && <p className="text-sm text-danger-text">{error}</p>}
        <button className="btn-primary w-full justify-center py-2.5">Log In <ArrowRight size={16} /></button>
      </form>
      <p className="text-sm text-slate-500 mt-5 text-center">
        No account? <Link to="/register" className="text-navy font-semibold hover:underline">Register</Link>
      </p>
      <div className="mt-8 border-t border-hairline pt-5">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-ink mb-1">
          <KeyRound size={14} /> Demo accounts for evaluation
        </div>
        <p className="text-xs text-secondary mb-3">Click any card to sign in - no password needed.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {DEMO_CARDS.map((card) => {
            const a = state.accounts.find((x) => x.id === card.id);
            if (!a) return null;
            return (
              <button key={card.id} type="button" onClick={() => quick(a)}
                className="text-left rounded-[2px] border border-hairline p-3 hover:border-navy hover:bg-navy-50 transition group">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink">{card.label}</span>
                  <ArrowRight size={14} className="text-muted group-hover:text-navy" />
                </div>
                <div className="text-xs text-secondary mt-0.5 truncate">{a.name}</div>
                <div className="text-xs text-muted mt-0.5 font-mono truncate">{a.email}</div>
              </button>
            );
          })}
        </div>
        <details className="mt-3">
          <summary className="text-xs text-secondary cursor-pointer hover:text-navy">All demo accounts and passwords</summary>
          <select
            className="input mt-2"
            defaultValue=""
            onChange={(e) => { const a = state.accounts.find((x) => x.id === e.target.value); if (a) quick(a); }}
          >
            <option value="" disabled>Select an account to sign in…</option>
            {Object.entries(state.accounts.reduce((g, a) => { (g[a.role] = g[a.role] || []).push(a); return g; }, {})).map(([role, accts]) => (
              <optgroup key={role} label={role.toUpperCase()}>
                {accts.map((a) => (
                  <option key={a.id} value={a.id}>{a.name} - {a.email} ({a.password})</option>
                ))}
              </optgroup>
            ))}
          </select>
        </details>
      </div>
    </AuthLayout>
  );
}

export function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex relative bg-[#0c1830] text-white p-12 flex-col justify-between overflow-hidden">
        <div className="pointer-events-none absolute -top-20 -right-16 h-80 w-80 rounded-full bg-accent/20 blur-[100px]" />
        <Link to="/" className="relative flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-accent grid place-items-center font-extrabold">R</div>
          <div className="font-display text-xl font-semibold">RIMS</div>
        </Link>
        <div className="relative">
          <h2 className="font-display text-4xl font-semibold leading-tight">One platform for Uganda's research & innovation.</h2>
          <p className="text-white/60 mt-4 max-w-sm">Government, universities, innovators, industry and funders - connected on a single national backbone.</p>
        </div>
        <div className="relative text-xs text-white/40">© {new Date().getFullYear()} RIMS by Interlet Limited</div>
      </div>
      <div className="flex items-center justify-center p-6 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-6">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-lg bg-accent grid place-items-center font-extrabold text-white">R</div>
              <div className="font-display text-xl font-semibold text-navy">RIMS</div>
            </Link>
          </div>
          <h1 className="font-display text-3xl font-semibold text-navy">{title}</h1>
          {subtitle && <p className="text-slate-500 mt-1 mb-7">{subtitle}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}
