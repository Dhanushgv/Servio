import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";
import { providersApi, requestsApi, servicesApi } from "../api/servicesApi";
import { PageSpinner, Spinner } from "../components/ui/Spinner";
import { Alert } from "../components/ui/Alert";
import { Card } from "../components/ui/Card";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Input, Select, Textarea } from "../components/ui/Input";
import { Navigate } from "react-router-dom";
import {
  Shield, Users, FileText, Layers, CheckCircle2, XCircle,
  Plus, Trash2, Star, MapPin, IndianRupee,
} from "lucide-react";

const TABS = [
  { id: "providers", label: "Provider Approvals", icon: Users   },
  { id: "requests",  label: "All Bookings",        icon: FileText },
  { id: "services",  label: "Manage Services",     icon: Layers  },
];

// ── Provider approval tab ────────────────────────────────────────────────────
function ProvidersTab() {
  const { data: providers, loading, error, refetch } = useFetch(providersApi.adminGetAll, []);
  const [actionLoading, setActionLoading] = useState(null);
  const [actionError,   setActionError]   = useState(null);

  const handleApprove = async (id, action) => {
    setActionLoading(id + action);
    setActionError(null);
    try {
      await providersApi.adminApprove(id, action);
      refetch();
    } catch (err) {
      setActionError(err.response?.data?.detail || "Action failed.");
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) return <PageSpinner />;
  if (error)   return <Alert type="error" message={error} />;

  const pending  = (providers || []).filter((p) => !p.is_approved);
  const approved = (providers || []).filter((p) =>  p.is_approved);

  return (
    <div className="space-y-6">
      {actionError && <Alert type="error" message={actionError} />}

      {/* Pending */}
      <div>
        <h3 className="font-display font-semibold text-ink mb-3 flex items-center gap-2">
          Pending approval
          <span className="badge bg-amber-50 text-amber-700 border border-amber-100">{pending.length}</span>
        </h3>
        {pending.length === 0 ? (
          <p className="text-sm text-ink-muted">No pending applications.</p>
        ) : (
          <div className="space-y-3">
            {pending.map((p) => (
              <Card key={p.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-ink">{p.username}</p>
                  <p className="text-sm text-ink-secondary">{p.service_name}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-ink-muted">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{p.location}</span>
                    <span className="flex items-center gap-1"><IndianRupee className="w-3 h-3" />₹{p.hourly_rate}/hr</span>
                    <span>{p.experience} yrs exp</span>
                  </div>
                  {p.bio && <p className="text-xs text-ink-muted mt-1 line-clamp-1">{p.bio}</p>}
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => handleApprove(p.id, "approve")}
                    disabled={!!actionLoading}
                    className="btn-primary py-2 text-xs">
                    {actionLoading === p.id + "approve" ? <Spinner size="sm" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                    Approve
                  </button>
                  <button onClick={() => handleApprove(p.id, "reject")}
                    disabled={!!actionLoading}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium
                      bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 transition-colors">
                    {actionLoading === p.id + "reject" ? <Spinner size="sm" /> : <XCircle className="w-3.5 h-3.5" />}
                    Reject
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Approved */}
      {approved.length > 0 && (
        <div>
          <h3 className="font-display font-semibold text-ink mb-3 flex items-center gap-2">
            Approved
            <span className="badge bg-brand-50 text-brand-700 border border-brand-100">{approved.length}</span>
          </h3>
          <div className="card divide-y divide-surface-100">
            {approved.map((p) => (
              <div key={p.id} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-ink">{p.username}</p>
                  <p className="text-xs text-ink-muted">{p.service_name} · {p.location}</p>
                </div>
                <div className="flex items-center gap-2">
                  {p.avg_rating && (
                    <span className="flex items-center gap-1 text-xs text-amber-600 font-medium">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />{p.avg_rating}
                    </span>
                  )}
                  <button onClick={() => handleApprove(p.id, "reject")} disabled={!!actionLoading}
                    className="text-xs text-red-500 hover:text-red-700 transition-colors">
                    Revoke
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── All requests tab ─────────────────────────────────────────────────────────
function RequestsTab() {
  const { data: requests, loading, error } = useFetch(requestsApi.adminGetAll, []);

  if (loading) return <PageSpinner />;
  if (error)   return <Alert type="error" message={error} />;

  return (
    <div>
      <p className="text-sm text-ink-muted mb-4">{requests?.length || 0} total bookings</p>
      {!requests?.length ? (
        <p className="text-sm text-ink-muted">No bookings yet.</p>
      ) : (
        <div className="card divide-y divide-surface-100">
          {requests.map((r) => (
            <div key={r.id} className="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-3 gap-2">
              <div>
                <p className="text-sm font-medium text-ink">
                  {r.service_name} — <span className="text-ink-secondary">{r.username}</span>
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-ink-muted mt-0.5">
                  <span>{r.location}</span>
                  {r.scheduled_date && <span>· {new Date(r.scheduled_date).toLocaleDateString("en-IN")}</span>}
                  {r.provider_username && <span>· Provider: {r.provider_username}</span>}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {r.total_price && (
                  <span className="text-xs font-semibold text-ink">₹{Number(r.total_price).toLocaleString("en-IN")}</span>
                )}
                <StatusBadge status={r.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Manage services tab ──────────────────────────────────────────────────────
const ICON_OPTIONS = ["wrench","droplets","zap","hammer","paintbucket","bug","package","sparkles"];
const CATEGORY_OPTIONS = [
  "cleaning","plumbing","electrical","carpentry","painting","appliance","pest","other"
];

function ServicesTab() {
  const { data: services, loading, error, refetch } = useFetch(servicesApi.getAll, []);
  const [form, setForm] = useState({
    name:"", description:"", category:"other", icon:"wrench", base_price:"", duration_hrs:"1"
  });
  const [saving,  setSaving]  = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [formError, setFormError] = useState(null);

  const handleChange = (e) => {
    setFormError(null);
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name.trim())     { setFormError("Name is required."); return; }
    if (!form.base_price || Number(form.base_price) <= 0) { setFormError("Enter a valid price."); return; }
    setSaving(true);
    try {
      await servicesApi.create({
        ...form,
        base_price:   Number(form.base_price),
        duration_hrs: Number(form.duration_hrs),
      });
      setForm({ name:"", description:"", category:"other", icon:"wrench", base_price:"", duration_hrs:"1" });
      refetch();
    } catch (err) {
      const data = err.response?.data;
      setFormError(data ? Object.values(data)[0] : "Failed to create service.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this service?")) return;
    setDeleting(id);
    try {
      await servicesApi.remove(id);
      refetch();
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Add service form */}
      <Card className="p-5">
        <h3 className="font-display font-semibold text-ink mb-4">Add new service</h3>
        <form onSubmit={handleCreate} className="space-y-4">
          <Alert message={formError} type="error" onClose={() => setFormError(null)} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Name *" name="name" type="text" placeholder="e.g. Deep House Cleaning"
              value={form.name} onChange={handleChange} required />
            <Select label="Category *" name="category" value={form.category} onChange={handleChange}>
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c} className="capitalize">{c}</option>
              ))}
            </Select>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-ink">Base price (₹) *</label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-muted" />
                <input type="number" name="base_price" min="0" placeholder="499"
                  value={form.base_price} onChange={handleChange}
                  className="input-field pl-8" required />
              </div>
            </div>
            <Input label="Duration (hours) *" name="duration_hrs" type="number" min="0.5" step="0.5"
              value={form.duration_hrs} onChange={handleChange} required />
          </div>
          <Textarea label="Description" name="description" rows={2}
            placeholder="Brief description of the service…"
            value={form.description} onChange={handleChange} />
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? <Spinner size="sm" /> : <Plus className="w-4 h-4" />}
            {saving ? "Adding…" : "Add service"}
          </button>
        </form>
      </Card>

      {/* Services list */}
      {loading ? <PageSpinner /> : error ? <Alert type="error" message={error} /> : (
        <div>
          <h3 className="font-display font-semibold text-ink mb-3">
            Existing services ({services?.length || 0})
          </h3>
          <div className="card divide-y divide-surface-100">
            {(services || []).map((s) => (
              <div key={s.id} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-ink">{s.name}</p>
                  <p className="text-xs text-ink-muted capitalize">
                    {s.category} · ₹{Number(s.base_price).toLocaleString("en-IN")} · {s.duration_hrs}h
                  </p>
                </div>
                <button onClick={() => handleDelete(s.id)} disabled={deleting === s.id}
                  className="text-red-400 hover:text-red-600 transition-colors p-1.5">
                  {deleting === s.id ? <Spinner size="sm" /> : <Trash2 className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export function AdminPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState("providers");

  // Only superusers/staff can access this page
  if (!user?.is_staff && !user?.is_superuser) return <Navigate to="/dashboard" replace />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <p className="section-label mb-1">Admin</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink flex items-center gap-2">
          <Shield className="w-7 h-7 text-brand-600" /> Admin Panel
        </h1>
        <p className="text-ink-secondary mt-1">Manage providers, bookings, and services.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-surface-100 p-1 rounded-2xl w-fit">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all
              ${tab === id
                ? "bg-surface-0 text-ink shadow-card"
                : "text-ink-secondary hover:text-ink"
              }`}>
            <Icon className="w-4 h-4" />{label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === "providers" && <ProvidersTab />}
      {tab === "requests"  && <RequestsTab  />}
      {tab === "services"  && <ServicesTab  />}
    </div>
  );
}
