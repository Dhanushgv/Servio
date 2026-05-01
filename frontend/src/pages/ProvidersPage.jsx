import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { providersApi, servicesApi } from "../api/servicesApi";
import { Card, EmptyState } from "../components/ui/Card";
import { PageSpinner } from "../components/ui/Spinner";
import { Alert } from "../components/ui/Alert";
import { Select } from "../components/ui/Input";
import {
  Users, MapPin, ArrowRight, CheckCircle2, XCircle,
  Star, Briefcase, IndianRupee, MessageSquare,
} from "lucide-react";

function StarRating({ rating, size = "sm" }) {
  if (!rating) return <span className="text-xs text-ink-muted">No reviews yet</span>;
  return (
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map((i) => (
        <Star key={i}
          className={`${size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"}
            ${i <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-surface-200 fill-surface-200"}`} />
      ))}
      <span className="text-xs font-medium text-ink ml-0.5">{rating}</span>
    </div>
  );
}

function ProviderCard({ provider }) {
  const initial = (provider.username || "P")[0].toUpperCase();
  return (
    <Card hover className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700
          flex items-center justify-center text-white font-display font-bold text-xl shrink-0">
          {initial}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-semibold text-ink truncate">{provider.username}</h3>
            {provider.is_available
              ? <span className="badge bg-brand-50 text-brand-700 border border-brand-100 shrink-0">
                  <CheckCircle2 className="w-2.5 h-2.5 mr-1" /> Available
                </span>
              : <span className="badge bg-surface-100 text-ink-muted border border-surface-200 shrink-0">
                  <XCircle className="w-2.5 h-2.5 mr-1" /> Busy
                </span>
            }
          </div>
          <p className="text-xs text-ink-muted mt-0.5">{provider.service_name}</p>
          <div className="mt-1.5">
            <StarRating rating={provider.avg_rating} />
          </div>
        </div>
      </div>

      {/* Bio */}
      {provider.bio && (
        <p className="text-sm text-ink-secondary line-clamp-2">{provider.bio}</p>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-surface-50 rounded-xl p-2">
          <p className="text-xs text-ink-muted">Rate</p>
          <div className="flex items-center justify-center gap-0.5 mt-0.5">
            <IndianRupee className="w-3 h-3 text-ink" />
            <p className="text-sm font-semibold text-ink">{Number(provider.hourly_rate).toLocaleString("en-IN")}</p>
          </div>
          <p className="text-[10px] text-ink-muted">/hr</p>
        </div>
        <div className="bg-surface-50 rounded-xl p-2">
          <p className="text-xs text-ink-muted">Exp</p>
          <p className="text-sm font-semibold text-ink mt-0.5">{provider.experience}yr</p>
          <p className="text-[10px] text-ink-muted">exp.</p>
        </div>
        <div className="bg-surface-50 rounded-xl p-2">
          <p className="text-xs text-ink-muted">Jobs</p>
          <p className="text-sm font-semibold text-ink mt-0.5">{provider.total_jobs}</p>
          <p className="text-[10px] text-ink-muted">done</p>
        </div>
      </div>

      {/* Location */}
      {provider.location && (
        <div className="flex items-center gap-1.5 text-sm text-ink-secondary">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-ink-muted" />
          <span className="truncate">{provider.location}</span>
        </div>
      )}

      {/* Actions */}
      <div className="pt-2 border-t border-surface-100 flex gap-2">
        <Link to={`/providers/${provider.id}`} className="btn-secondary flex-1 justify-center text-xs py-2">
          <MessageSquare className="w-3.5 h-3.5" /> View profile
        </Link>
        <Link
          to={`/requests/new?provider=${provider.id}&service=${provider.service}`}
          className={`btn-primary flex-1 justify-center text-xs py-2 ${!provider.is_available ? "opacity-40 pointer-events-none" : ""}`}>
          Book <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </Card>
  );
}

export function ProvidersPage() {
  const [searchParams] = useSearchParams();
  const [serviceFilter, setServiceFilter] = useState(searchParams.get("service") || "");
  const [availableOnly, setAvailableOnly] = useState(false);

  const { data: services } = useFetch(servicesApi.getAll, []);
  const { data: providers, loading, error } = useFetch(
    () => providersApi.getAll({
      ...(serviceFilter   ? { service: serviceFilter }   : {}),
      ...(availableOnly   ? { available: "true" }        : {}),
    }),
    [serviceFilter, availableOnly]
  );

  const list = Array.isArray(providers) ? providers : [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <p className="section-label mb-1">Directory</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">Providers</h1>
        <p className="text-ink-secondary mt-1">Verified professionals ready to help.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Select value={serviceFilter} onChange={(e) => setServiceFilter(e.target.value)} className="sm:w-52">
          <option value="">All services</option>
          {Array.isArray(services) && services.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </Select>
        <label className="flex items-center gap-2 cursor-pointer self-start sm:self-center px-4 py-2.5 rounded-xl
          border border-surface-200 bg-surface-0 hover:bg-surface-50 transition-colors">
          <input type="checkbox" checked={availableOnly} onChange={(e) => setAvailableOnly(e.target.checked)}
            className="rounded text-brand-600 focus:ring-brand-500 w-4 h-4" />
          <span className="text-sm font-medium text-ink">Available now</span>
        </label>
      </div>

      {loading ? <PageSpinner />
        : error ? <Alert type="error" message={error} />
        : list.length === 0 ? (
          <EmptyState icon={Users} title="No providers found"
            description={serviceFilter ? "No approved providers for this service yet." : "No providers available."} />
        ) : (
          <>
            <p className="text-sm text-ink-muted">{list.length} provider{list.length !== 1 ? "s" : ""}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {list.map((p) => <ProviderCard key={p.id} provider={p} />)}
            </div>
          </>
        )
      }
    </div>
  );
}
