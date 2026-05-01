import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { providersApi, reviewsApi } from "../api/servicesApi";
import { PageSpinner } from "../components/ui/Spinner";
import { Alert } from "../components/ui/Alert";
import { Card } from "../components/ui/Card";
import {
  MapPin, Star, Briefcase, IndianRupee, ArrowLeft,
  CheckCircle2, XCircle, MessageSquare, ArrowRight,
} from "lucide-react";

function StarRating({ rating }) {
  if (!rating) return <span className="text-sm text-ink-muted">No reviews yet</span>;
  return (
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map((i) => (
        <Star key={i} className={`w-4 h-4 ${i <= Math.round(rating)
          ? "text-amber-400 fill-amber-400" : "text-surface-200 fill-surface-200"}`} />
      ))}
      <span className="text-sm font-semibold text-ink ml-1">{rating}</span>
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="flex flex-col gap-2 py-4 border-b border-surface-100 last:border-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center text-xs font-bold text-brand-700">
            {(review.customer_name || "U")[0].toUpperCase()}
          </div>
          <span className="text-sm font-medium text-ink">{review.customer_name}</span>
        </div>
        <div className="flex items-center gap-0.5">
          {[1,2,3,4,5].map((i) => (
            <Star key={i} className={`w-3 h-3 ${i <= review.rating
              ? "text-amber-400 fill-amber-400" : "text-surface-200 fill-surface-200"}`} />
          ))}
        </div>
      </div>
      {review.comment && <p className="text-sm text-ink-secondary ml-9">{review.comment}</p>}
      <p className="text-xs text-ink-muted ml-9">
        {new Date(review.created_at).toLocaleDateString("en-IN", { dateStyle: "medium" })}
      </p>
    </div>
  );
}

export function ProviderDetailPage() {
  const { id } = useParams();

  // Fetch all approved providers and find the one by id
  const { data: providers, loading: pLoading, error: pError } = useFetch(
    () => providersApi.getAll({}), []
  );
  const { data: reviews, loading: rLoading } = useFetch(
    () => reviewsApi.getForProvider(id), [id]
  );

  const provider = Array.isArray(providers) ? providers.find((p) => String(p.id) === String(id)) : null;

  if (pLoading) return <PageSpinner />;
  if (pError)   return <Alert type="error" message={pError} />;
  if (!provider) return (
    <div className="text-center py-20">
      <p className="text-ink-secondary">Provider not found.</p>
      <Link to="/providers" className="btn-primary mt-4 inline-flex">Back to providers</Link>
    </div>
  );

  const initial = (provider.username || "P")[0].toUpperCase();

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <Link to="/providers" className="btn-ghost pl-0 inline-flex">
        <ArrowLeft className="w-4 h-4" /> Back to providers
      </Link>

      {/* Profile card */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row gap-5">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-400 to-brand-700
            flex items-center justify-center text-white font-display font-bold text-3xl shrink-0">
            {initial}
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h1 className="font-display text-2xl font-bold text-ink">{provider.username}</h1>
                <p className="text-ink-secondary mt-0.5">{provider.service_name}</p>
              </div>
              {provider.is_available
                ? <span className="badge bg-brand-50 text-brand-700 border border-brand-100">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> Available
                  </span>
                : <span className="badge bg-surface-100 text-ink-muted border border-surface-200">
                    <XCircle className="w-3 h-3 mr-1" /> Unavailable
                  </span>
              }
            </div>

            <div className="mt-3">
              <StarRating rating={provider.avg_rating} />
            </div>

            {provider.location && (
              <div className="flex items-center gap-1.5 text-sm text-ink-secondary mt-2">
                <MapPin className="w-3.5 h-3.5 text-ink-muted" />
                {provider.location}
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          {[
            { label: "Hourly rate", value: `₹${Number(provider.hourly_rate).toLocaleString("en-IN")}`, sub: "per hour" },
            { label: "Experience",  value: `${provider.experience} yrs`, sub: "of work"  },
            { label: "Jobs done",   value: provider.total_jobs, sub: "completed" },
          ].map(({ label, value, sub }) => (
            <div key={label} className="bg-surface-50 rounded-2xl p-3 text-center">
              <p className="text-xs text-ink-muted">{label}</p>
              <p className="font-display font-bold text-ink mt-1">{value}</p>
              <p className="text-[10px] text-ink-muted">{sub}</p>
            </div>
          ))}
        </div>

        {/* Bio */}
        {provider.bio && (
          <div className="mt-5">
            <p className="text-sm font-medium text-ink mb-1">About</p>
            <p className="text-sm text-ink-secondary leading-relaxed">{provider.bio}</p>
          </div>
        )}

        {/* Book button */}
        <div className="mt-5">
          <Link
            to={`/requests/new?provider=${provider.id}&service=${provider.service}`}
            className={`btn-primary w-full justify-center ${!provider.is_available ? "opacity-40 pointer-events-none" : ""}`}>
            Book {provider.username} <ArrowRight className="w-4 h-4" />
          </Link>
          {!provider.is_available && (
            <p className="text-xs text-center text-ink-muted mt-2">This provider is currently unavailable</p>
          )}
        </div>
      </Card>

      {/* Reviews */}
      <Card className="p-6">
        <h2 className="font-display font-semibold text-lg text-ink mb-1 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-ink-muted" />
          Reviews
          {Array.isArray(reviews) && reviews.length > 0 && (
            <span className="badge bg-surface-100 text-ink-secondary border border-surface-200">
              {reviews.length}
            </span>
          )}
        </h2>

        {rLoading ? (
          <div className="py-6 text-center text-sm text-ink-muted">Loading reviews…</div>
        ) : !reviews?.length ? (
          <div className="py-8 text-center">
            <Star className="w-8 h-8 text-surface-200 mx-auto mb-2" />
            <p className="text-sm text-ink-muted">No reviews yet. Be the first!</p>
          </div>
        ) : (
          <div className="mt-3">
            {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>
        )}
      </Card>
    </div>
  );
}
