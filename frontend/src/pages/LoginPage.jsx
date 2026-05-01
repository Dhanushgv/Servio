import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Input } from "../components/ui/Input";
import { Alert } from "../components/ui/Alert";
import { Spinner } from "../components/ui/Spinner";
import { Eye, EyeOff } from "lucide-react";

export function LoginPage() {
  const { login, isLoading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });
  const [showPw, setShowPw] = useState(false);

  const handleChange = (e) => {
    clearError();
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { success } = await login(form);
    if (success) navigate("/dashboard");
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-ink">Welcome back</h1>
        <p className="text-sm text-ink-secondary mt-1">Sign in to your Servio account</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Alert message={error} type="error" onClose={clearError} />

        <Input
          label="Username"
          id="username"
          name="username"
          type="text"
          placeholder="your_username"
          value={form.username}
          onChange={handleChange}
          required
          autoComplete="username"
        />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium text-ink">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPw ? "text" : "password"}
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              className="input-field pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink transition-colors"
            >
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center mt-2">
          {isLoading ? <Spinner size="sm" /> : null}
          {isLoading ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="text-sm text-center text-ink-secondary mt-6">
        Don't have an account?{" "}
        <Link to="/signup" className="text-brand-600 font-medium hover:text-brand-700 transition-colors">
          Create one
        </Link>
      </p>
    </>
  );
}
