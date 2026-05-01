import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";
import { requestsApi, reviewsApi } from "../api/servicesApi";
import { Card, EmptyState } from "../components/ui/Card";
import { PageSpinner, Spinner } from "../components/ui/Spinner";
import { Alert } from "../components/ui/Alert";
import { StatusBadge } from "../components/ui/StatusBadge";
import {
  FileText, Plus, MapPin, MessageSquare, CheckCircle2,
  XCircle, Clock, Wrench, Calendar, IndianRupee, Star,
} from "lucide-react";

// ── Review Modal ─────────────────────────────────────────────────────────────
function ReviewModal({ request, onClose, onSubmitted }) {
  const [rating,  setRating]  = useState(5);
  const [comment, setComment] = useState("");
  const [saving,  setSaving]  = useState(false);
  const [error,   setError]   = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await reviewsApi.create({
        provider: request.assigned_provider,
        request:  request.id,
        rating,
        comment,
      });
      onSubmitted();
      onClose();
    } catch (err) {
      const data = err.response?.data;
      setError(data?.detail || Object.values(data || {})[0] || "Failed to submit review.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="card w-full max-w-sm p-6 animate-slide-up">
        <h3 className="font-display font-bold text-lg text-ink mb-1">Leave a review</h3>
        <p className="text-sm text-ink-secondary mb-5">
          How was your experience with {request.provider_username}?
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Alert message={error} type="error" onClose={() => setError(null)} />

          {/* Star picker */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-ink">Rating *</label>
            <div className="flex items-center gap-2">
              {[1,2,3,4,5].map((i) => (
                <button key={i} type="button" onClick={() => setRating(i)}>
                  <Star className={`w-7 h-7 transition-colors ${i <= rating
                    ? "text-amber-400 fill-amber-400" : "text-surface-200 fill-surface-200"}`} />
                </button>
              ))}
              <span className="text-sm font-medium text-ink ml-1">{rating}/5</span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-ink">Comment (optional)</label>
            <textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)}
              placeholder="Tell others about your experience…"
              className="input-field resize-none" />
          </div>

          <div className="flex gap-2 pt-1">
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">
              {saving && <Spinner size="sm" />}
              {saving ? "Submitting…" : "Submit review"}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Request Card ─────────────────────────────────────────────────────────────
function RequestCard({ request, role, onStatusChange }) {
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState(null);
  const [showReview,   setShowReview]   = useState(false);
  const isProvider = role === "provider";

  const serviceName = request.service_name || `Service #${request.service}`;

  const handleAction = async (newStatus) => {
    setLoading(true);
    setError(null);
    try {
      await requestsApi.updateStatus(request.id, newStatus);
      onStatusChange();
    } catch (err) {
      setError(err.response?.data?.detail || "Action failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {showReview && (
        <ReviewModal
          request={request}
          onClose={() => setShowReview(false)}
          onSubmitted={onStatusChange}
        />
      )}

      <Card className="space-y-3 hover:shadow-card-hover transition-all duration-200">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display font-semibold text-ink">{serviceName}</h3>
            <p className="text-xs text-ink-muted mt-0.5">
              {isProvider
                ? `Customer: ${request.username || "—"}`
                : `Provider: ${request.provider_username || "Unassigned"}`}
            </p>
          </div>
          <StatusBadge status={request.status || "pending"} />
        </div>

        {/* Details */}
        <div className="flex flex-col gap-1.5 text-sm text-ink-secondary">
          {request.scheduled_date && (
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 shrink-0 text-ink-muted" />
              <span>
                {new Date(request.scheduled_date).toLocaleDateString("en-IN", { dateStyle: "medium" })}
                {request.scheduled_time && ` at ${request.scheduled_time.slice(0,5)}`}
              </span>
            </div>
          )}
          {request.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-ink-muted" />
              <span className="truncate">{request.location}</span>
            </div>
          )}
          {request.description && (
            <div className="flex items-start gap-2">
              <MessageSquare className="w-3.5 h-3.5 shrink-0 mt-0.5 text-ink-muted" />
              <span className="line-clamp-2">{request.description}</span>
            </div>
          )}
          {request.total_price && (
            <div className="flex items-center gap-2">
              <IndianRupee className="w-3.5 h-3.5 shrink-0 text-ink-muted" />
              <span className="font-medium text-ink">
                ₹{Number(request.total_price).toLocaleString("en-IN")}
              </span>
            </div>
          )}
        </div>

        {error && <Alert type="error" message={error} onClose={() => setError(null)} />}

        {/* Footer */}
        <div className="pt-2 border-t border-surface-100 flex items-center justify-between gap-2">
          <span className="text-xs text-ink-muted font-mono">
            #{request.id} · {new Date(request.created_at).toLocaleDateString("en-IN")}
          </span>

          <div className="flex items-center gap-2 flex-wrap justify-end">
            {/* Provider actions */}
            {isProvider && request.status === "pending" && (
              <button onClick={() => handleAction("accepted")} disabled={loading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                  bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 transition-colors">
                {loading ? <Spinner size="sm" /> : <CheckCircle2 className="w-3.5 h-3.5" />} Accept
              </button>
            )}
            {isProvider && request.status === "accepted" && (
              <button onClick={() => handleAction("completed")} disabled={loading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                  bg-surface-100 text-ink hover:bg-surface-200 disabled:opacity-50 transition-colors">
                {loading ? <Spinner size="sm" /> : <CheckCircle2 className="w-3.5 h-3.5" />} Mark Complete
              </button>
            )}

            {/* Customer actions */}
            {!isProvider && request.status === "pending" && (
              <button onClick={() => handleAction("cancelled")} disabled={loading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                  bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 disabled:opacity-50 transition-colors">
                {loading ? <Spinner size="sm" /> : <XCircle className="w-3.5 h-3.5" />} Cancel
              </button>
            )}
            {/* Review button — show only if completed, has a provider, and not reviewed yet */}
            {!isProvider && request.status === "completed"
              && request.assigned_provider && !request.has_review && (
              <button onClick={() => setShowReview(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                  bg-amber-50 text-amber-700 border border-amber-100 hover:bg-amber-100 transition-colors">
                <Star className="w-3.5 h-3.5" /> Review
              </button>
            )}
            {!isProvider && request.has_review && (
              <span className="inline-flex items-center gap-1 text-xs text-brand-600 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> Reviewed
              </span>
            )}
          </div>
        </div>
      </Card>
    </>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export function MyRequestsPage() {
  const { user } = useAuth();
  const isProvider = user?.role === "provider";

  const { data: requests, loading, error, refetch } = useFetch(requestsApi.getAll, []);

  const grouped = Array.isArray(requests)
    ? {
        active:    requests.filter((r) => ["pending", "accepted"].includes(r.status)),
        completed: requests.filter((r) => r.status === "completed"),
        cancelled: requests.filter((r) => r.status === "cancelled"),
      }
    : { active: [], completed: [], cancelled: [] };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="section-label mb-1">{isProvider ? "Work queue" : "My bookings"}</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {isProvider ? "Service Requests" : "My Requests"}
          </h1>
          <p className="text-ink-secondary mt-1">
            {isProvider
              ? "Accept requests and mark jobs complete."
              : "Track, manage, and review your bookings."}
          </p>
        </div>
        {!isProvider && (
          <Link to="/requests/new" className="btn-primary self-start">
            <Plus className="w-4 h-4" /> New Request
          </Link>
        )}
        {isProvider && (
          <Link to="/provider/profile" className="btn-secondary self-start">
            <Wrench className="w-4 h-4" /> My Profile
          </Link>
        )}
      </div>

      {loading ? <PageSpinner />
        : error ? <Alert type="error" message={error} />
        : !requests?.length ? (
          <EmptyState icon={FileText}
            title={isProvider ? "No requests assigned yet" : "No bookings yet"}
            description={isProvider
              ? "You'll see requests here once customers book you."
              : "Book a service to get started."}
            action={!isProvider && (
              <Link to="/services" className="btn-primary">Browse Services</Link>
            )}
          />
        ) : (
          <div className="space-y-8">
            {grouped.active.length > 0 && (
              <section>
                <h2 className="font-display font-semibold text-ink mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500" /> Active
                  <span className="badge bg-amber-50 text-amber-700 border border-amber-100">
                    {grouped.active.length}
                  </span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {grouped.active.map((r) => (
                    <RequestCard key={r.id} request={r} role={user?.role} onStatusChange={refetch} />
                  ))}
                </div>
              </section>
            )}
            {grouped.completed.length > 0 && (
              <section>
                <h2 className="font-display font-semibold text-ink mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-500" /> Completed
                  <span className="badge bg-blue-50 text-blue-700 border border-blue-100">
                    {grouped.completed.length}
                  </span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {grouped.completed.map((r) => (
                    <RequestCard key={r.id} request={r} role={user?.role} onStatusChange={refetch} />
                  ))}
                </div>
              </section>
            )}
            {grouped.cancelled.length > 0 && (
              <section>
                <h2 className="font-display font-semibold text-ink mb-3 flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-red-400" /> Cancelled
                  <span className="badge bg-red-50 text-red-700 border border-red-100">
                    {grouped.cancelled.length}
                  </span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {grouped.cancelled.map((r) => (
                    <RequestCard key={r.id} request={r} role={user?.role} onStatusChange={refetch} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )
      }
    </div>
  );
}
