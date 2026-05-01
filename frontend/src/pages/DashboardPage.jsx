import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";
import { servicesApi, requestsApi, providersApi } from "../api/servicesApi";
import { Card } from "../components/ui/Card";
import { PageSpinner } from "../components/ui/Spinner";
import { StatusBadge } from "../components/ui/StatusBadge";
import {
  Layers, Users, FileText, ArrowRight, TrendingUp,
  Star, Wrench, User, IndianRupee, Shield,
} from "lucide-react";

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="card p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-ink leading-none">{value ?? "—"}</p>
        <p className="text-sm text-ink-secondary mt-0.5">{label}</p>
      </div>
    </div>
  );
}

function RoleBanner({ user }) {
  const isProvider = user?.role === "provider";
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium
      ${isProvider ? "bg-blue-50 border-blue-100 text-blue-800" : "bg-brand-50 border-brand-100 text-brand-800"}`}>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0
        ${isProvider ? "bg-blue-100" : "bg-brand-100"}`}>
        {isProvider ? <Wrench className="w-4 h-4 text-blue-600" /> : <User className="w-4 h-4 text-brand-600" />}
      </div>
      <span className="font-semibold capitalize">{user?.role}</span> account
      {isProvider ? " — Accept requests and grow your business." : " — Book verified professionals instantly."}
    </div>
  );
}

// Provider-specific dashboard
function ProviderDashboard({ user, requests, loading }) {
  const { data: earnings } = useFetch(providersApi.getEarnings, []);
  const activeReqs = Array.isArray(requests) ? requests.filter((r) => ["pending","accepted"].includes(r.status)) : [];

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={FileText}    label="Active requests"   value={activeReqs.length} color="bg-amber-50 text-amber-600" />
        <StatCard icon={IndianRupee} label="Total earned"
          value={earnings ? `₹${Number(earnings.total_earnings).toLocaleString("en-IN")}` : "—"}
          color="bg-brand-50 text-brand-600" />
        <StatCard icon={Star}        label="Avg. rating"
          value={earnings?.avg_rating ? `${earnings.avg_rating}★` : "—"}
          color="bg-blue-50 text-blue-600" />
      </div>

      {/* Active requests */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-lg text-ink">Active Requests</h2>
          <Link to="/requests" className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        {loading ? <PageSpinner /> : activeReqs.length === 0 ? (
          <Card className="text-center py-8">
            <FileText className="w-8 h-8 text-ink-muted mx-auto mb-2" />
            <p className="text-sm text-ink-secondary">No active requests yet.</p>
          </Card>
        ) : (
          <div className="card divide-y divide-surface-100">
            {activeReqs.slice(0,4).map((r) => (
              <div key={r.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-surface-50 transition-colors">
                <div>
                  <p className="text-sm font-medium text-ink">{r.service_name}</p>
                  <p className="text-xs text-ink-muted">{r.location}</p>
                </div>
                <StatusBadge status={r.status} />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link to="/requests" className="card p-4 flex items-center gap-4 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 group">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
            <FileText className="w-5 h-5 text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-ink text-sm">Service Requests</p>
            <p className="text-xs text-ink-muted">Accept and manage jobs</p>
          </div>
          <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-brand-600 transition-colors" />
        </Link>
        <Link to="/provider/earnings" className="card p-4 flex items-center gap-4 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 group">
          <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center group-hover:bg-brand-100 transition-colors">
            <IndianRupee className="w-5 h-5 text-brand-600" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-ink text-sm">Earnings</p>
            <p className="text-xs text-ink-muted">Your income summary</p>
          </div>
          <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-brand-600 transition-colors" />
        </Link>
      </div>
    </>
  );
}

// Customer dashboard
function CustomerDashboard({ requests, loading }) {
  const { data: services } = useFetch(servicesApi.getAll, []);
  const recentRequests = Array.isArray(requests) ? requests.slice(0, 4) : [];

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Layers}      label="Services available" value={Array.isArray(services) ? services.length : 0}    color="bg-brand-50 text-brand-600" />
        <StatCard icon={FileText}    label="My bookings"        value={Array.isArray(requests) ? requests.length : 0}    color="bg-blue-50 text-blue-600"  />
        <StatCard icon={TrendingUp}  label="Active requests"
          value={Array.isArray(requests) ? requests.filter((r) => ["pending","accepted"].includes(r.status)).length : 0}
          color="bg-amber-50 text-amber-600" />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-lg text-ink">Recent Bookings</h2>
          <Link to="/requests" className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        {loading ? <PageSpinner /> : recentRequests.length === 0 ? (
          <Card className="text-center py-10">
            <FileText className="w-8 h-8 text-ink-muted mx-auto mb-3" />
            <p className="font-medium text-ink">No bookings yet</p>
            <p className="text-sm text-ink-secondary mb-4">Book your first service to get started.</p>
            <Link to="/services" className="btn-primary mx-auto">Browse Services</Link>
          </Card>
        ) : (
          <div className="card divide-y divide-surface-100">
            {recentRequests.map((req) => (
              <div key={req.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-surface-50 transition-colors">
                <div>
                  <p className="text-sm font-medium text-ink">{req.service_name || `Service #${req.service}`}</p>
                  <p className="text-xs text-ink-muted">
                    {req.location}
                    {req.scheduled_date && ` · ${new Date(req.scheduled_date).toLocaleDateString("en-IN")}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {req.total_price && (
                    <span className="text-xs font-medium text-ink flex items-center gap-0.5">
                      <IndianRupee className="w-3 h-3" />{Number(req.total_price).toLocaleString("en-IN")}
                    </span>
                  )}
                  <StatusBadge status={req.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="font-display font-semibold text-lg text-ink mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { to:"/services",  icon:Layers, label:"Browse Services",  desc:"Explore our catalog",           color:"bg-brand-50 text-brand-600" },
            { to:"/providers", icon:Users,  label:"Find Providers",   desc:"See verified professionals",   color:"bg-blue-50 text-blue-600"  },
          ].map(({ to, icon: Icon, label, desc, color }) => (
            <Link key={to} to={to} className="card p-4 flex items-center gap-4 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 group">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center group-hover:opacity-80 transition-opacity ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-ink text-sm">{label}</p>
                <p className="text-xs text-ink-muted">{desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-brand-600 transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export function DashboardPage() {
  const { user } = useAuth();
  const isProvider = user?.role === "provider";

  const { data: requests, loading } = useFetch(requestsApi.getAll, []);

  const hour     = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="section-label mb-1">Dashboard</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {greeting}, {user?.username} 👋
          </h1>
          <p className="text-ink-secondary mt-1">Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-2">
          {!isProvider && (
            <Link to="/requests/new" className="btn-primary self-start">+ New Request</Link>
          )}
          {(user?.is_staff || user?.is_superuser) && (
            <Link to="/admin" className="btn-secondary self-start">
              <Shield className="w-4 h-4" /> Admin
            </Link>
          )}
        </div>
      </div>

      {user?.role && <RoleBanner user={user} />}

      {isProvider
        ? <ProviderDashboard user={user} requests={requests} loading={loading} />
        : <CustomerDashboard requests={requests} loading={loading} />
      }
    </div>
  );
}
