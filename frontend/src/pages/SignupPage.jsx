import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Input";
import { Alert } from "../components/ui/Alert";
import { Spinner } from "../components/ui/Spinner";
import { User, Wrench } from "lucide-react";

export function SignupPage() {
  const { signup, isLoading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "user",   // matches backend: 'user' | 'provider'
    phone: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    clearError();
    setFieldErrors({});
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const errors = {};
    if (!form.username.trim()) errors.username = "Username is required.";
    if (form.password.length < 8) errors.password = "Password must be at least 8 characters.";
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setFieldErrors(errs);
      return;
    }
    const { success } = await signup(form);
    if (success) navigate("/dashboard");
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-ink">Create account</h1>
        <p className="text-sm text-ink-secondary mt-1">Join Servio as a customer or provider</p>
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
          error={fieldErrors.username}
          required
          autoComplete="username"
        />

        <Input
          label="Password"
          id="password"
          name="password"
          type="password"
          placeholder="Min. 8 characters"
          value={form.password}
          onChange={handleChange}
          error={fieldErrors.password}
          required
          autoComplete="new-password"
        />

        <Input
          label="Phone number (optional)"
          id="phone"
          name="phone"
          type="tel"
          placeholder="+91 98765 43210"
          value={form.phone}
          onChange={handleChange}
        />

        {/* Role picker */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-ink">I want to join as</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: "user", label: "Customer", icon: User, desc: "Book services" },
              { value: "provider", label: "Provider", icon: Wrench, desc: "Offer services" },
            ].map(({ value, label, icon: Icon, desc }) => (
              <button
                key={value}
                type="button"
                onClick={() => { clearError(); setForm((p) => ({ ...p, role: value })); }}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl border text-left transition-all duration-150
                  ${form.role === value
                    ? "border-brand-500 bg-brand-50 ring-2 ring-brand-500/20"
                    : "border-surface-200 bg-surface-0 hover:border-surface-300"
                  }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0
                  ${form.role === value ? "bg-brand-100" : "bg-surface-100"}`}>
                  <Icon className={`w-4 h-4 ${form.role === value ? "text-brand-600" : "text-ink-muted"}`} />
                </div>
                <div>
                  <p className={`text-sm font-medium ${form.role === value ? "text-brand-700" : "text-ink"}`}>{label}</p>
                  <p className="text-xs text-ink-muted">{desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center mt-2">
          {isLoading && <Spinner size="sm" />}
          {isLoading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="text-sm text-center text-ink-secondary mt-6">
        Already have an account?{" "}
        <Link to="/login" className="text-brand-600 font-medium hover:text-brand-700 transition-colors">
          Sign in
        </Link>
      </p>
    </>
  );
}
