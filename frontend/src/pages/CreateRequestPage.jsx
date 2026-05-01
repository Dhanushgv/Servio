import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { servicesApi, providersApi, requestsApi } from "../api/servicesApi";
import { Select, Textarea, Input } from "../components/ui/Input";
import { Alert } from "../components/ui/Alert";
import { Spinner } from "../components/ui/Spinner";
import { Card } from "../components/ui/Card";
import { ArrowLeft, CheckCircle2, IndianRupee, Clock, Info } from "lucide-react";

export function CreateRequestPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    service:           searchParams.get("service")  || "",
    assigned_provider: searchParams.get("provider") || "",
    description:       "",
    location:          "",
    scheduled_date:    "",
    scheduled_time:    "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [success, setSuccess]   = useState(false);

  const { data: services } = useFetch(servicesApi.getAll, []);
  const { data: providers } = useFetch(
    () => providersApi.getAll({
      ...(form.service ? { service: form.service } : {}),
      available: "true",
    }),
    [form.service]
  );

  // Selected service object for price preview
  const selectedService = Array.isArray(services)
    ? services.find((s) => String(s.id) === String(form.service))
    : null;

  const estimatedPrice = selectedService
    ? (Number(selectedService.base_price) * Number(selectedService.duration_hrs)).toFixed(2)
    : null;

  const handleChange = (e) => {
    setSubmitError(null);
    const { name, value } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === "service") next.assigned_provider = "";
      return next;
    });
  };

  // Minimum booking date = today
  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.service)            { setSubmitError("Please select a service.");       return; }
    if (!form.description.trim()) { setSubmitError("Please describe what you need."); return; }
    if (!form.location.trim())    { setSubmitError("Please enter your location.");    return; }
    if (!form.scheduled_date)     { setSubmitError("Please pick a date.");            return; }
    if (!form.scheduled_time)     { setSubmitError("Please pick a time slot.");       return; }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const payload = {
        service:        Number(form.service),
        description:    form.description.trim(),
        location:       form.location.trim(),
        scheduled_date: form.scheduled_date,
        scheduled_time: form.scheduled_time,
        ...(form.assigned_provider ? { assigned_provider: Number(form.assigned_provider) } : {}),
      };
      await requestsApi.create(payload);
      setSuccess(true);
      setTimeout(() => navigate("/requests"), 2000);
    } catch (err) {
      const data = err.response?.data;
      let msg = "Failed to create request. Please try again.";
      if (data) {
        const key = Object.keys(data)[0];
        const val = data[key];
        msg = Array.isArray(val) ? val[0] : String(val);
      }
      setSubmitError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] animate-slide-up">
        <div className="w-16 h-16 rounded-full bg-brand-50 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-8 h-8 text-brand-600" />
        </div>
        <h2 className="font-display text-xl font-bold text-ink mb-1">Booking confirmed!</h2>
        <p className="text-ink-secondary text-sm">Redirecting to your requests…</p>
      </div>
    );
  }

  // Time slots: 8 AM to 8 PM every hour
  const TIME_SLOTS = Array.from({ length: 13 }, (_, i) => {
    const h   = i + 8;
    const fmt = h < 12 ? `${h}:00 AM` : h === 12 ? "12:00 PM" : `${h - 12}:00 PM`;
    const val = `${String(h).padStart(2, "0")}:00:00`;
    return { label: fmt, value: val };
  });

  return (
    <div className="max-w-xl mx-auto space-y-6 animate-fade-in">
      <div>
        <Link to="/services" className="btn-ghost pl-0 mb-4 inline-flex">
          <ArrowLeft className="w-4 h-4" /> Back to services
        </Link>
        <p className="section-label mb-1">Booking</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">New Request</h1>
        <p className="text-ink-secondary mt-1">Fill in the details to book a professional.</p>
      </div>

      {/* Price preview */}
      {selectedService && (
        <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-brand-50 border border-brand-100 text-sm text-brand-800 animate-fade-in">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-brand-500" />
          <div>
            <p className="font-medium">{selectedService.name}</p>
            <div className="flex items-center gap-3 mt-1 text-brand-700">
              <span className="flex items-center gap-1">
                <IndianRupee className="w-3.5 h-3.5" />
                {estimatedPrice} estimated
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                ~{selectedService.duration_hrs}h
              </span>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        <Alert message={submitError} type="error" onClose={() => setSubmitError(null)} />

        <Select label="Service *" name="service" value={form.service} onChange={handleChange} required>
          <option value="">Select a service…</option>
          {Array.isArray(services) && services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} — ₹{Number(s.base_price).toLocaleString("en-IN")}
            </option>
          ))}
        </Select>

        <Select label="Preferred provider (optional)" name="assigned_provider"
          value={form.assigned_provider} onChange={handleChange}>
          <option value="">Any available provider</option>
          {Array.isArray(providers) && providers.map((p) => (
            <option key={p.id} value={p.id}>
              {p.username} — ₹{p.hourly_rate}/hr · {p.experience}yr exp
              {p.avg_rating ? ` · ${p.avg_rating}★` : ""}
            </option>
          ))}
        </Select>

        <Input label="Your location *" id="location" name="location" type="text"
          placeholder="e.g. 12 Gandhi Nagar, Mysuru"
          value={form.location} onChange={handleChange} required />

        {/* Date & Time in a grid */}
        <div className="grid grid-cols-2 gap-3">
          <Input label="Date *" id="scheduled_date" name="scheduled_date" type="date"
            min={today} value={form.scheduled_date} onChange={handleChange} required />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="scheduled_time" className="text-sm font-medium text-ink">Time slot *</label>
            <select id="scheduled_time" name="scheduled_time" value={form.scheduled_time}
              onChange={handleChange} required className="input-field">
              <option value="">Pick a time…</option>
              {TIME_SLOTS.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
        </div>

        <Textarea label="Describe what you need *" id="description" name="description"
          rows={3} placeholder="e.g. Pipe is leaking under the bathroom sink…"
          value={form.description} onChange={handleChange} required />

        <div className="flex items-center gap-3 pt-1">
          <button type="submit" disabled={submitting} className="btn-primary flex-1 justify-center">
            {submitting && <Spinner size="sm" />}
            {submitting ? "Booking…" : "Confirm Booking"}
          </button>
          <Link to="/services" className="btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
