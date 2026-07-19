import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Status, Badge, Modal, EmptyState } from "../../components/ui";
import { fmtDate } from "../../lib/helpers";
import { Users, UserCheck, UserX, Search, Plus, ShieldBan, ShieldCheck } from "lucide-react";

const ROLE_LABELS = {
  government: "Government / STI", university: "University", tvet: "TVET",
  innovator: "Innovator", hub: "Hub Manager", receiver: "Application Receiver", committee: "Review Committee",
};
const ROLE_OPTIONS = ["government", "university", "tvet", "innovator", "hub", "receiver", "committee"];

export default function UserManagement() {
  const { state, dispatch } = useStore();
  const me = selectors.currentAccount(state);
  const [q, setQ] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "university" });

  const accounts = state.accounts;
  const filtered = accounts.filter((a) => {
    const matchesQ = !q.trim() || `${a.name} ${a.email}`.toLowerCase().includes(q.trim().toLowerCase());
    const matchesRole = roleFilter === "all" || a.role === roleFilter;
    const matchesStatus = statusFilter === "all" || (a.status || "active") === statusFilter;
    return matchesQ && matchesRole && matchesStatus;
  });

  const active = accounts.filter((a) => (a.status || "active") === "active").length;
  const suspended = accounts.filter((a) => a.status === "suspended").length;

  const setStatus = (a, status) => dispatch({ type: "UPDATE", collection: "accounts", id: a.id, patch: { status } });
  const invite = () => {
    if (!form.name.trim() || !form.email.trim()) return;
    if (accounts.some((a) => a.email.toLowerCase() === form.email.trim().toLowerCase())) return;
    dispatch({ type: "ADD", collection: "accounts", prefix: "acct", item: {
      name: form.name.trim(), email: form.email.trim(), role: form.role, password: "changeme1!",
      status: "onboarding", createdAt: new Date().toISOString().slice(0, 10), lastActive: null,
    } });
    setForm({ name: "", email: "", role: "university" });
    setOpen(false);
  };

  return (
    <div>
      <PageHeader title="User Management" subtitle="Manage every account on the platform: roles, access status, and new invitations."
        actions={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Invite User</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total users" value={accounts.length} icon={Users} />
        <StatCard label="Active" value={active} icon={UserCheck} />
        <StatCard label="Suspended" value={suspended} icon={UserX} />
        <StatCard label="Roles" value={new Set(accounts.map((a) => a.role)).size} icon={ShieldCheck} tone="accent" />
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="relative">
          <Search size={16} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
          <input className="input pl-9" style={{ width: 280 }} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email..." />
        </div>
        <select className="input" style={{ width: "auto" }} value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="all">All roles</option>
          {ROLE_OPTIONS.map((r) => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
        </select>
        <select className="input" style={{ width: "auto" }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="onboarding">Onboarding</option>
          <option value="suspended">Suspended</option>
        </select>
        {(q || roleFilter !== "all" || statusFilter !== "all") && (
          <button className="btn-ghost btn-sm" onClick={() => { setQ(""); setRoleFilter("all"); setStatusFilter("all"); }}>Clear Filters</button>
        )}
      </div>

      {filtered.length === 0 ? <EmptyState icon={Users} title="No users match" hint="Try a different search or clear the filters." action={<button className="btn-neutral" onClick={() => { setQ(""); setRoleFilter("all"); setStatusFilter("all"); }}>Clear Filters</button>} /> : (
        <div className="card overflow-x-auto">
          <table className="table-rims">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>User</th>
                <th style={{ textAlign: "left" }}>Role</th>
                <th style={{ textAlign: "left" }}>Status</th>
                <th style={{ textAlign: "left" }}>Last active</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => {
                const status = a.status || "active";
                const isMe = a.id === me?.id;
                return (
                  <tr key={a.id}>
                    <td>
                      <div className="font-semibold text-ink">{a.name}{isMe && <span className="text-xs font-normal text-muted"> (you)</span>}</div>
                      <div className="text-xs text-muted">{a.email}</div>
                    </td>
                    <td><Badge tone="info">{ROLE_LABELS[a.role] || a.role}</Badge></td>
                    <td><Status value={status} /></td>
                    <td className="text-secondary">{fmtDate(a.lastActive)}</td>
                    <td style={{ textAlign: "right" }}>
                      {status === "suspended" ? (
                        <button className="btn-neutral btn-sm" onClick={() => setStatus(a, "active")}><ShieldCheck size={14} /> Reactivate</button>
                      ) : (
                        <button className="btn-danger-outline btn-sm" disabled={isMe} title={isMe ? "You cannot suspend your own account" : ""} onClick={() => setStatus(a, "suspended")}><ShieldBan size={14} /> Suspend</button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Invite a user"
        footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={invite}>Send Invite</button></>}>
        <div className="space-y-3">
          <div><label className="label">Full name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Jane Doe" /></div>
          <div><label className="label">Email</label><input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@institution.ac.ug" /></div>
          <div><label className="label">Role</label><select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>{ROLE_OPTIONS.map((r) => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}</select></div>
          <p className="text-xs text-muted">The invited account starts in onboarding with a temporary password.</p>
        </div>
      </Modal>
    </div>
  );
}
