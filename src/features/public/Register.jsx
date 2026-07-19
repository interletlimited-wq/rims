import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../../store/store";
import { AuthLayout } from "./Login";
import { rules, validateFields } from "../../lib/validate";
import { ArrowRight, Info, User, Building } from "lucide-react";

const ACCOUNT_TYPES = [
  { id: "innovator", label: "Innovator / Researcher" },
  { id: "university", label: "University" },
  { id: "tvet", label: "TVET" },
  { id: "government", label: "Government / STI" },
];

export default function Register() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();
  const [type, setType] = useState("innovator");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "", innovatorType: "individual" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [formError, setFormError] = useState("");

  const schema = {
    name: [rules.required, rules.minLen(2)],
    email: [rules.email],
    password: [rules.strongPassword],
    confirmPassword: [rules.required],
  };

  // extra cross-field check: confirmPassword must match password
  const withMatch = (errs) => {
    const e = { ...errs };
    if (!e.confirmPassword && form.confirmPassword !== form.password) {
      e.confirmPassword = "Passwords do not match.";
    }
    return e;
  };

  const set = (k, v) => {
    const next = { ...form, [k]: v };
    setForm(next);
    if (touched[k]) { const base = validateFields(next, schema); const e = { ...base }; if (!e.confirmPassword && next.confirmPassword !== next.password) e.confirmPassword = "Passwords do not match."; setErrors(e); } // live re-check once touched
  };
  const blur = (k) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(withMatch(validateFields(form, schema)));
  };

  const submit = (e) => {
    e.preventDefault();
    setFormError("");
    const errs = withMatch(validateFields(form, schema));
    setErrors(errs);
    setTouched({ name: true, email: true, password: true, confirmPassword: true });
    if (Object.keys(errs).length > 0) return;
    if (state.accounts.some((a) => a.email.toLowerCase() === form.email.toLowerCase())) {
      setFormError("An account with this email already exists."); return;
    }
    dispatch({ type: "SIGNUP_INNOVATOR", innovatorType: form.innovatorType, name: form.name.trim(), email: form.email.trim(), password: form.password });
    navigate("/innovator");
  };

  const inputClass = (k) => `input ${errors[k] && touched[k] ? "border-red-400 focus:border-red-400 focus:ring-red-400" : ""}`;
  const Err = ({ k }) => (errors[k] && touched[k] ? <p className="text-xs text-danger-text mt-1">{errors[k]}</p> : null);

  return (
    <AuthLayout title="Create your account" subtitle="Join the national research & innovation ecosystem.">
      <div className="grid grid-cols-2 gap-2 mb-6">
        {ACCOUNT_TYPES.map((t) => (
          <button key={t.id} onClick={() => setType(t.id)}
            className={`rounded-lg border p-2.5 text-xs font-semibold transition ${type === t.id ? "border-navy bg-navy text-white" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}>
            {t.label}
          </button>
        ))}
      </div>

      {type === "innovator" && (
        <form onSubmit={submit} noValidate className="space-y-4">
          <div>
            <label className="label">I am registering as</label>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => set("innovatorType", "individual")}
                className={`rounded-lg border px-3 py-3 text-sm flex items-center justify-center gap-2 ${form.innovatorType === "individual" ? "border-navy bg-navy-50 text-navy font-semibold" : "border-slate-200 text-slate-600"}`}>
                <User size={16} /> Individual
              </button>
              <button type="button" onClick={() => set("innovatorType", "entity")}
                className={`rounded-lg border px-3 py-3 text-sm flex items-center justify-center gap-2 ${form.innovatorType === "entity" ? "border-navy bg-navy-50 text-navy font-semibold" : "border-slate-200 text-slate-600"}`}>
                <Building size={16} /> Entity / Organisation
              </button>
            </div>
          </div>
          <div>
            <label className="label">{form.innovatorType === "entity" ? "Organisation name" : "Full name"}</label>
            <input className={inputClass("name")} value={form.name} onChange={(e) => set("name", e.target.value)} onBlur={() => blur("name")} placeholder={form.innovatorType === "entity" ? "e.g. GreenPower Labs Ltd" : "e.g. Jane Doe"} />
            <Err k="name" />
          </div>
          <div>
            <label className="label">Email</label>
            <input className={inputClass("email")} value={form.email} onChange={(e) => set("email", e.target.value)} onBlur={() => blur("email")} placeholder="you@example.org" />
            <Err k="email" />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" className={inputClass("password")} value={form.password} onChange={(e) => set("password", e.target.value)} onBlur={() => blur("password")} placeholder="Min 8 chars, letter, number & symbol" />
            <Err k="password" />
          </div>
          <div>
            <label className="label">Confirm password</label>
            <input type="password" className={inputClass("confirmPassword")} value={form.confirmPassword} onChange={(e) => set("confirmPassword", e.target.value)} onBlur={() => blur("confirmPassword")} placeholder="Re-enter your password" />
            <Err k="confirmPassword" />
          </div>
          {formError && <p className="text-sm text-danger-text">{formError}</p>}
          <button className="btn-primary w-full justify-center py-2.5">Create Account <ArrowRight size={16} /></button>
          <p className="text-xs text-slate-400 text-center">After signing up, you'll complete a guided application to a regional hub.</p>
        </form>
      )}

      {type === "university" && (
        <div className="rounded-lg border border-slate-200 p-5 text-sm text-slate-600 space-y-3">
          <div className="flex items-start gap-2"><Info size={18} className="text-navy shrink-0 mt-0.5" /><p>Universities are onboarded by the <strong>Ministry of ICT &amp; National Guidance</strong>, which provisions a University Admin account.</p></div>
          <div className="text-slate-500">Contact: <span className="font-medium">admin@moict.go.ug</span></div>
          <Link to="/login" className="btn-outline">Go to Login</Link>
        </div>
      )}

      {type === "tvet" && (
        <div className="rounded-lg border border-slate-200 p-5 text-sm text-slate-600 space-y-3">
          <div className="flex items-start gap-2"><Info size={18} className="text-navy shrink-0 mt-0.5" /><p>TVET institutions are onboarded by the <strong>Ministry of ICT &amp; National Guidance</strong>, which provisions a TVET Admin account.</p></div>
          <div className="text-slate-500">Contact: <span className="font-medium">admin@moict.go.ug</span></div>
          <Link to="/login" className="btn-outline">Go to Login</Link>
        </div>
      )}

      {type === "government" && (
        <div className="rounded-lg border border-slate-200 p-5 text-sm text-slate-600 space-y-3">
          <div className="flex items-start gap-2"><Info size={18} className="text-navy shrink-0 mt-0.5" /><p>Government / STI accounts are provisioned internally and cannot be self-registered.</p></div>
          <Link to="/login" className="btn-outline">Go to Login</Link>
        </div>
      )}

      <p className="text-sm text-slate-500 mt-6 text-center">
        Already have an account? <Link to="/login" className="text-navy font-semibold hover:underline">Log In</Link>
      </p>
    </AuthLayout>
  );
}
