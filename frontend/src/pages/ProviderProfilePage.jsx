import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { providersApi, servicesApi } from "../api/servicesApi";
import { useFetch } from "../hooks/useFetch";
import { Select, Input, Textarea } from "../components/ui/Input";
import { Alert } from "../components/ui/Alert";
import { Spinner, PageSpinner } from "../components/ui/Spinner";
import { CheckCircle2, ToggleLeft, ToggleRight, Wrench, AlertCircle, IndianRupee } from "lucide-react";

export function ProviderProfilePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    service:      "",
    location:     "",
    bio:          "",
    experience:   "",
    hourly_rate:  "",
    is_available: true,
  });
  const [saving,    setSaving]    = useState(false);
  const [error,     setError]     = useState(null);
  const [success,   setSuccess]   = useState(false);
  const [isEdit,    setIsEdit]    = useState(false);
  const [isApproved, setIsApproved] = useState(false);

  const { data: services, loading: svcLoading } = useFetch(servicesApi.getAll, []);

  useEffect(() => {
    providersApi.getMyProfile()
      .then(({ data }) => {
        setForm({
          service:      String(data.service),
          location:     data.location     || "",
          bio:          data.bio          || "",
          experience:   String(data.experience || 0),
          hourly_rate:  String(data.hourly_rate || 0),
          is_available: data.is_available,
        });
        setIsEdit(true);
        setIsApproved(data.is_approved);
      })
      .catch(() => setIsEdit(false));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError(null);
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.service)          { setError("Please select your service.");     return; }
    if (!form.location.trim())  { setError("Please enter your location.");     return; }
    if (!form.hourly_rate || Number(form.hourly_rate) <= 0)
                                { setError("Please enter a valid hourly rate.");return; }

    setSaving(true);
    setError(null);
    try {
      const payload = {
        service:      Number(form.service),
        location:     form.location.trim(),
        bio:          form.bio.trim(),
        experience:   Number(form.experience) || 0,
        hourly_rate:  Number(form.hourly_rate),
        is_available: form.is_available,
      };
      isEdit ? await providersApi.updateProfile(payload) : await providersApi.createProfile(payload);
      setSuccess(true);
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (err) {
      const data = err.response?.data;
      let msg = "Failed to save profile.";
      if (data) {
        const key = Object.keys(data)[0];
        const val = data[key];
        msg = Array.isArray(val) ? val[0] : String(val);
      }
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  if (svcLoading) return <PageSpinner />;

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] animate-slide-up">
        <div className="w-16 h-16 rounded-full bg-brand-50 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-8 h-8 text-brand-600" />
        </div>
        <h2 className="font-display text-xl font-bold text-ink mb-1">Profile saved!</h2>
        <p className="text-ink-secondary text-sm">Redirecting to dashboard…</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-6 animate-fade-in">
      <div>
        <p className="section-label mb-1">Provider</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
          {isEdit ? "Update profile" : "Set up your profile"}
        </h1>
        <p className="text-ink-secondary mt-1">
          {isEdit ? "Update your service, rate, or availability." : "Complete your profile to start receiving bookings."}
        </p>
      </div>

      {/* Approval status banner */}
      {isEdit && (
        isApproved ? (
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-brand-50 border border-brand-100 text-sm text-brand-800">
            <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0" />
            Your profile is <strong>approved</strong>. Customers can find and book you.
          </div>
        ) : (
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-50 border border-amber-100 text-sm text-amber-800">
            <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
            Your profile is <strong>pending admin approval</strong>. You'll appear to customers once approved.
          </div>
        )
      )}

      {!isEdit && (
        <div className="flex items-start gap-3 p-3 rounded-xl bg-blue-50 border border-blue-100 text-sm text-blue-800">
          <Wrench className="w-4 h-4 shrink-0 mt-0.5 text-blue-500" />
          Complete your profile below. An admin will review and approve it before you appear to customers.
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        <Alert message={error} type="error" onClose={() => setError(null)} />

        <Select label="Your service *" name="service" value={form.service} onChange={handleChange} required>
          <option value="">Select what you offer…</option>
          {Array.isArray(services) && services.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </Select>

        <Input label="Your location *" id="location" name="location" type="text"
          placeholder="e.g. Anna Nagar, Chennai"
          value={form.location} onChange={handleChange} required />

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-ink">Hourly rate (₹) *</label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-muted" />
              <input type="number" name="hourly_rate" min="0" placeholder="500"
                value={form.hourly_rate} onChange={handleChange}
                className="input-field pl-8" required />
            </div>
          </div>
          <Input label="Experience (years)" id="experience" name="experience" type="number"
            min="0" max="50" placeholder="3"
            value={form.experience} onChange={handleChange} />
        </div>

        <Textarea label="Bio (optional)" id="bio" name="bio" rows={3}
          placeholder="Tell customers about your skills, certifications, and work style…"
          value={form.bio} onChange={handleChange} />

        {/* Availability toggle */}
        <div className="flex items-center justify-between p-4 rounded-xl border border-surface-200 bg-surface-50">
          <div>
            <p className="text-sm font-medium text-ink">Available for bookings</p>
            <p className="text-xs text-ink-muted mt-0.5">
              {form.is_available ? "Customers can book you now" : "You are hidden from booking"}
            </p>
          </div>
          <button type="button"
            onClick={() => setForm((p) => ({ ...p, is_available: !p.is_available }))}>
            {form.is_available
              ? <ToggleRight className="w-9 h-9 text-brand-500" />
              : <ToggleLeft  className="w-9 h-9 text-ink-muted"  />
            }
          </button>
        </div>

        <button type="submit" disabled={saving} className="btn-primary w-full justify-center">
          {saving && <Spinner size="sm" />}
          {saving ? "Saving…" : isEdit ? "Update profile" : "Submit for approval"}
        </button>
      </form>
    </div>
  );
}
