import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Zap, LogOut, User, ChevronDown, Menu, X, Wrench, Shield } from "lucide-react";
import { useState } from "react";

const customerNav = [
  { to: "/dashboard", label: "Dashboard"   },
  { to: "/services",  label: "Services"    },
  { to: "/providers", label: "Providers"   },
  { to: "/requests",  label: "My Bookings" },
];

const providerNav = [
  { to: "/dashboard",         label: "Dashboard"    },
  { to: "/requests",          label: "Requests"     },
  { to: "/provider/earnings", label: "Earnings"     },
  { to: "/provider/profile",  label: "My Profile"   },
];

export function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isProvider = user?.role === "provider";
  const isAdmin    = user?.is_staff || user?.is_superuser;
  const navItems   = isProvider ? providerNav : customerNav;

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <header className="sticky top-0 z-50 bg-surface-0/80 backdrop-blur-md border-b border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center shadow-sm group-hover:bg-brand-700 transition-colors">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-700 text-lg text-ink tracking-tight">
              Serv<span className="text-brand-600">io</span>
            </span>
          </Link>

          {isAuthenticated && (
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                      isActive ? "bg-brand-50 text-brand-700" : "text-ink-secondary hover:text-ink hover:bg-surface-100"
                    }`}>
                  {item.label}
                </NavLink>
              ))}
              {isAdmin && (
                <NavLink to="/admin"
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 flex items-center gap-1.5 ${
                      isActive ? "bg-brand-50 text-brand-700" : "text-ink-secondary hover:text-ink hover:bg-surface-100"
                    }`}>
                  <Shield className="w-3.5 h-3.5" /> Admin
                </NavLink>
              )}
            </nav>
          )}

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                {!isProvider && (
                  <Link to="/requests/new" className="hidden sm:block btn-primary py-2 text-xs">
                    + Book Service
                  </Link>
                )}

                <div className="relative">
                  <button onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-surface-100 transition-colors">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center
                      ${isAdmin ? "bg-amber-100" : isProvider ? "bg-blue-100" : "bg-brand-100"}`}>
                      {isAdmin    ? <Shield className="w-3.5 h-3.5 text-amber-600" />
                       : isProvider ? <Wrench className="w-3.5 h-3.5 text-blue-600"  />
                       :              <User   className="w-3.5 h-3.5 text-brand-600" />}
                    </div>
                    <div className="hidden sm:flex flex-col items-start">
                      <span className="text-sm font-medium text-ink leading-none max-w-[100px] truncate">
                        {user?.username}
                      </span>
                      <span className={`text-[10px] font-semibold uppercase tracking-wide leading-none mt-0.5
                        ${isAdmin ? "text-amber-500" : isProvider ? "text-blue-500" : "text-brand-500"}`}>
                        {isAdmin ? "admin" : user?.role || "user"}
                      </span>
                    </div>
                    <ChevronDown className={`w-3.5 h-3.5 text-ink-muted transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  {dropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                      <div className="absolute right-0 mt-2 w-52 card shadow-card-hover py-1 z-20 animate-fade-in">
                        <div className="px-3 py-2.5 border-b border-surface-100 mb-1">
                          <p className="text-sm font-semibold text-ink">{user?.username}</p>
                          <span className={`badge text-[10px] font-bold uppercase tracking-wide mt-1
                            ${isAdmin    ? "bg-amber-50 text-amber-700 border border-amber-100"
                             : isProvider ? "bg-blue-50 text-blue-700 border border-blue-100"
                             :              "bg-brand-50 text-brand-700 border border-brand-100"}`}>
                            {isAdmin ? "Admin" : isProvider ? "Provider" : "Customer"}
                          </span>
                        </div>
                        {isAdmin && (
                          <Link to="/admin" onClick={() => setDropdownOpen(false)}
                            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-ink hover:bg-surface-100 transition-colors">
                            <Shield className="w-4 h-4 text-ink-muted" /> Admin Panel
                          </Link>
                        )}
                        {isProvider && (
                          <Link to="/provider/profile" onClick={() => setDropdownOpen(false)}
                            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-ink hover:bg-surface-100 transition-colors">
                            <Wrench className="w-4 h-4 text-ink-muted" /> My Profile
                          </Link>
                        )}
                        <button onClick={handleLogout}
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                          <LogOut className="w-4 h-4" /> Sign out
                        </button>
                      </div>
                    </>
                  )}
                </div>

                <button className="md:hidden btn-ghost p-2" onClick={() => setMenuOpen(!menuOpen)}>
                  {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login"  className="btn-ghost">Sign in</Link>
                <Link to="/signup" className="btn-primary py-2">Get started</Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile nav */}
        {isAuthenticated && menuOpen && (
          <div className="md:hidden border-t border-surface-200 py-3 space-y-1 animate-fade-in">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? "bg-brand-50 text-brand-700" : "text-ink-secondary hover:text-ink hover:bg-surface-100"
                  }`}>
                {item.label}
              </NavLink>
            ))}
            {isAdmin && (
              <Link to="/admin" onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-ink-secondary hover:text-ink hover:bg-surface-100">
                <Shield className="w-4 h-4" /> Admin Panel
              </Link>
            )}
            {!isProvider && (
              <Link to="/requests/new" onClick={() => setMenuOpen(false)} className="block mt-2 btn-primary text-center">
                + Book Service
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
