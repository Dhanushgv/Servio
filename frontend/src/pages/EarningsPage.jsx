import { useFetch } from "../hooks/useFetch";
import { providersApi } from "../api/servicesApi";
import { PageSpinner } from "../components/ui/Spinner";
import { Alert } from "../components/ui/Alert";
import { Card } from "../components/ui/Card";
import { StatusBadge } from "../components/ui/StatusBadge";
import {
  IndianRupee, Briefcase, Star, TrendingUp,
  Calendar, MapPin, ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <div className="card p-5">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <p className="text-2xl font-display font-bold text-ink">{value}</p>
      <p className="text-sm text-ink-secondary mt-0.5">{label}</p>
      {sub && <p className="text-xs text-ink-muted mt-1">{sub}</p>}
    </div>
  );
}

export function EarningsPage() {
  const { data: earnings, loading, error } = useFetch(providersApi.getEarnings, []);

  if (loading) return <PageSpinner />;
  if (error)   return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold text-ink">Earnings</h1>
      <Alert type="error" message={
        error.includes("404") || error.includes("not found")
          ? "You don't have a provider profile yet."
          : error
      } />
      <Link to="/provider/profile" className="btn-primary inline-flex">Set up profile</Link>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <p className="section-label mb-1">Provider</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">Earnings</h1>
        <p className="text-ink-secondary mt-1">Your performance summary.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={IndianRupee} label="Total earned"
          value={`₹${Number(earnings?.total_earnings || 0).toLocaleString("en-IN")}`}
          color="bg-brand-50 text-brand-600"
          sub="from completed jobs" />
        <StatCard icon={Briefcase} label="Jobs completed"
          value={earnings?.total_jobs || 0}
          color="bg-blue-50 text-blue-600" />
        <StatCard icon={Star} label="Avg. rating"
          value={earnings?.avg_rating ? `${earnings.avg_rating} ★` : "—"}
          color="bg-amber-50 text-amber-600"
          sub="from customer reviews" />
      </div>

      {/* Recent jobs */}
      <div>
        <h2 className="font-display font-semibold text-lg text-ink mb-3">Recent Jobs</h2>
        {!earnings?.recent_jobs?.length ? (
          <Card className="text-center py-10">
            <TrendingUp className="w-8 h-8 text-ink-muted mx-auto mb-3" />
            <p className="font-medium text-ink">No completed jobs yet</p>
            <p className="text-sm text-ink-secondary mt-1">Accept requests to start earning.</p>
            <Link to="/requests" className="btn-primary mt-4 inline-flex">View Requests</Link>
          </Card>
        ) : (
          <div className="card divide-y divide-surface-100">
            {earnings.recent_jobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between px-5 py-4 hover:bg-surface-50 transition-colors">
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium text-ink">{job.service}</p>
                  <div className="flex items-center gap-3 text-xs text-ink-muted">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />{job.location}
                    </span>
                    {job.scheduled_date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(job.scheduled_date).toLocaleDateString("en-IN", { dateStyle: "medium" })}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {job.total_price && (
                    <span className="text-sm font-semibold text-ink flex items-center gap-0.5">
                      <IndianRupee className="w-3.5 h-3.5" />
                      {Number(job.total_price).toLocaleString("en-IN")}
                    </span>
                  )}
                  <StatusBadge status={job.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
