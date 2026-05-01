import { Link } from "react-router-dom";
import {
  Zap, Shield, Star, Clock, ArrowRight, CheckCircle2,
  Wrench, Sparkles, Users, Layers,
  Droplets, Bolt, Hammer, PaintBucket, Bug, Package,
} from "lucide-react";

const CATEGORIES = [
  { icon: Droplets,    label: "Plumbing",         color: "bg-blue-50 text-blue-600"   },
  { icon: Bolt,        label: "Electrical",        color: "bg-amber-50 text-amber-600" },
  { icon: Sparkles,    label: "Cleaning",          color: "bg-brand-50 text-brand-600" },
  { icon: Hammer,      label: "Carpentry",         color: "bg-orange-50 text-orange-600"},
  { icon: PaintBucket, label: "Painting",          color: "bg-purple-50 text-purple-600"},
  { icon: Package,     label: "Appliance Repair",  color: "bg-pink-50 text-pink-600"   },
  { icon: Bug,         label: "Pest Control",      color: "bg-red-50 text-red-600"     },
  { icon: Wrench,      label: "Other Services",    color: "bg-surface-100 text-ink-secondary"},
];

const HOW_IT_WORKS = [
  { step: "01", title: "Choose a Service",    desc: "Browse our catalog of professional home services. Filter by category and price."          },
  { step: "02", title: "Pick a Provider",     desc: "See verified providers with ratings, experience, and hourly rates. Book the best fit."    },
  { step: "03", title: "Get it Done",         desc: "Provider arrives at your chosen time. Pay only after the job is complete."                },
];

const WHY_US = [
  { icon: Shield,        title: "Verified Professionals", desc: "Every provider is background-checked and approved by our team before going live." },
  { icon: Star,          title: "Rated & Reviewed",       desc: "Real reviews from real customers. See ratings before you book."                   },
  { icon: Clock,         title: "On-time Guarantee",      desc: "Book a time slot that suits you. Providers commit to your schedule."              },
  { icon: CheckCircle2,  title: "Transparent Pricing",    desc: "Fixed prices shown upfront. No hidden charges, no surprises."                    },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-surface-0">

      {/* ── Navbar ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-surface-0/80 backdrop-blur-md border-b border-surface-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-ink">
              Serv<span className="text-brand-600">io</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/login"  className="btn-ghost text-sm">Sign in</Link>
            <Link to="/signup" className="btn-primary text-sm py-2">Get started</Link>
          </div>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-surface-100 py-20 sm:py-28">
        {/* Background dots */}
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle, #16a34a33 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold mb-6 border border-brand-200">
            <Sparkles className="w-3 h-3" /> Trusted by 10,000+ customers
          </span>

          <h1 className="font-display text-4xl sm:text-6xl font-bold text-ink leading-tight tracking-tight mb-6">
            Home services,<br />
            <span className="text-brand-600">done right.</span>
          </h1>

          <p className="text-lg sm:text-xl text-ink-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
            Book verified professionals for plumbing, electrical, cleaning, and more.
            Transparent pricing. On-time service. Guaranteed quality.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/signup" className="btn-primary text-base px-8 py-3 rounded-2xl">
              Book a service <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/login" className="btn-secondary text-base px-8 py-3 rounded-2xl">
              Sign in
            </Link>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 sm:gap-16 mt-14 pt-8 border-t border-surface-200">
            {[
              { value: "500+", label: "Professionals"   },
              { value: "4.8★", label: "Average rating"  },
              { value: "50+",  label: "Service types"   },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-display text-2xl font-bold text-ink">{value}</p>
                <p className="text-sm text-ink-muted mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ─────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="section-label mb-2">What we offer</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">Popular service categories</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {CATEGORIES.map(({ icon: Icon, label, color }) => (
              <Link to="/signup" key={label}
                className="card p-4 sm:p-5 flex flex-col items-center gap-3 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 group text-center">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-ink">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-surface-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="section-label mb-2">Simple process</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">How Servio works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {HOW_IT_WORKS.map(({ step, title, desc }) => (
              <div key={step} className="relative">
                <div className="card p-6 h-full">
                  <span className="font-mono text-4xl font-bold text-surface-200 block mb-4">{step}</span>
                  <h3 className="font-display font-semibold text-lg text-ink mb-2">{title}</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">{desc}</p>
                </div>
                {step !== "03" && (
                  <ArrowRight className="hidden sm:block absolute top-1/2 -right-4 -translate-y-1/2 w-5 h-5 text-ink-muted z-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why us ─────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="section-label mb-2">Why choose us</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">Built for your peace of mind</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHY_US.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-5">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-brand-600" />
                </div>
                <h3 className="font-display font-semibold text-ink mb-1.5">{title}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-brand-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-brand-100 mb-8 text-lg">
            Join thousands of happy customers. Book your first service today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/signup" className="bg-white text-brand-700 font-semibold px-8 py-3 rounded-2xl
              hover:bg-brand-50 transition-colors inline-flex items-center gap-2 text-sm">
              Book a service <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/signup?role=provider"
              className="border border-brand-400 text-white font-semibold px-8 py-3 rounded-2xl
              hover:bg-brand-700 transition-colors inline-flex items-center gap-2 text-sm">
              <Wrench className="w-4 h-4" /> Join as provider
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="bg-ink py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-brand-600 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="font-display font-bold text-white">Serv<span className="text-brand-400">io</span></span>
          </div>
          <p className="text-sm text-ink-muted">© {new Date().getFullYear()} Servio. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm text-ink-muted">
            <Link to="/login"  className="hover:text-white transition-colors">Sign in</Link>
            <Link to="/signup" className="hover:text-white transition-colors">Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
