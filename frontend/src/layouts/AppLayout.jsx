import { Outlet } from "react-router-dom";
import { Navbar } from "../components/layout/Navbar";

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-50">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8">
        <div className="page-enter">
          <Outlet />
        </div>
      </main>
      <footer className="border-t border-surface-200 bg-surface-0 py-4 text-center text-xs text-ink-muted">
        © {new Date().getFullYear()} Servio. All rights reserved.
      </footer>
    </div>
  );
}
