import { useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { servicesApi } from "../api/servicesApi";
import { Card, EmptyState } from "../components/ui/Card";
import { PageSpinner } from "../components/ui/Spinner";
import { Alert } from "../components/ui/Alert";
import {
  Search, Layers, ArrowRight, Users, Clock, IndianRupee,
  Droplets, Bolt, Sparkles, Hammer, PaintBucket, Bug, Package, Wrench,
} from "lucide-react";

const CATEGORY_ICONS = {
  cleaning:   Sparkles,
  plumbing:   Droplets,
  electrical: Bolt,
  carpentry:  Hammer,
  painting:   PaintBucket,
  pest:       Bug,
  appliance:  Package,
  other:      Wrench,
};

const CATEGORIES = [
  { value: "",           label: "All"             },
  { value: "cleaning",   label: "Cleaning"        },
  { value: "plumbing",   label: "Plumbing"        },
  { value: "electrical", label: "Electrical"      },
  { value: "carpentry",  label: "Carpentry"       },
  { value: "painting",   label: "Painting"        },
  { value: "appliance",  label: "Appliance Repair"},
  { value: "pest",       label: "Pest Control"    },
  { value: "other",      label: "Other"           },
];

function ServiceCard({ service }) {
  const Icon = CATEGORY_ICONS[service.category] || Wrench;
  return (
    <Card hover className="flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-2xl bg-brand-50 flex items-center justify-center shrink-0">
          <Icon className="w-6 h-6 text-brand-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-ink">{service.name}</h3>
          {service.description && (
            <p className="text-sm text-ink-secondary mt-0.5 line-clamp-2">{service.description}</p>
          )}
        </div>
      </div>

      {/* Price + Duration */}
      <div className="flex items-center gap-3 text-sm">
        <div className="flex items-center gap-1 text-ink font-medium">
          <IndianRupee className="w-3.5 h-3.5" />
          {Number(service.base_price).toLocaleString("en-IN")}
        </div>
        <span className="text-ink-muted">·</span>
        <div className="flex items-center gap-1 text-ink-secondary">
          <Clock className="w-3.5 h-3.5" />
          {service.duration_hrs}h
        </div>
        <span className="badge bg-surface-100 text-ink-secondary border border-surface-200 ml-auto capitalize">
          {service.category}
        </span>
      </div>

      <div className="flex items-center gap-2 pt-1 border-t border-surface-100">
        <Link to={`/providers?service=${service.id}`} className="btn-ghost py-1.5 text-xs flex-1 justify-center">
          <Users className="w-3.5 h-3.5" /> Providers
        </Link>
        <Link to={`/requests/new?service=${service.id}`} className="btn-primary py-1.5 text-xs flex-1 justify-center">
          Book now <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </Card>
  );
}

export function ServicesPage() {
  const [category, setCategory] = useState("");
  const [search,   setSearch]   = useState("");

  const { data: services, loading, error } = useFetch(
    () => servicesApi.getAll(category ? { category } : {}),
    [category]
  );

  const filtered = Array.isArray(services)
    ? services.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.description?.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <p className="section-label mb-1">Catalog</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">Services</h1>
        <p className="text-ink-secondary mt-1">Browse our catalog and book a professional.</p>
      </div>

      {/* Search + category filters */}
      <div className="space-y-3">
        <div className="relative max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
          <input type="text" placeholder="Search services…" value={search}
            onChange={(e) => setSearch(e.target.value)} className="input-field pl-10" />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button key={cat.value} onClick={() => setCategory(cat.value)}
              className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all border
                ${category === cat.value
                  ? "bg-brand-600 text-white border-brand-600"
                  : "bg-surface-0 text-ink-secondary border-surface-200 hover:border-surface-300 hover:text-ink"
                }`}>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? <PageSpinner />
        : error ? <Alert type="error" message={error} />
        : filtered.length === 0 ? (
          <EmptyState icon={Layers} title="No services found"
            description={search ? `No results for "${search}".` : "No services in this category yet."} />
        ) : (
          <>
            <p className="text-sm text-ink-muted">{filtered.length} service{filtered.length !== 1 ? "s" : ""}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((s) => <ServiceCard key={s.id} service={s} />)}
            </div>
          </>
        )
      }
    </div>
  );
}
