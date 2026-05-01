import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center animate-slide-up">
      <p className="font-mono text-7xl font-bold text-surface-200 select-none">404</p>
      <h1 className="font-display text-2xl font-bold text-ink mt-3 mb-2">Page not found</h1>
      <p className="text-ink-secondary max-w-sm mb-6">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/dashboard" className="btn-primary">
        Back to Dashboard
      </Link>
    </div>
  );
}
