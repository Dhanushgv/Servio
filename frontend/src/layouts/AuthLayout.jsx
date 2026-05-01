import { Link, Outlet } from "react-router-dom";
import { Zap } from "lucide-react";

export function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-brand-50 via-surface-50 to-surface-100">
      {/* Top bar */}
      <div className="p-4 sm:p-6">
        <Link to="/" className="inline-flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center shadow-sm">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-700 text-lg text-ink tracking-tight">
            Serv<span className="text-brand-600">io</span>
          </span>
        </Link>
      </div>

      {/* Centered card */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-sm">
          <div className="card p-8 animate-slide-up">
            <Outlet />
          </div>
        </div>
      </div>

      {/* Subtle background dots */}
      <div className="fixed inset-0 -z-10 opacity-30"
        style={{ backgroundImage: "radial-gradient(circle, #16a34a22 1px, transparent 1px)", backgroundSize: "24px 24px" }}
      />
    </div>
  );
}
