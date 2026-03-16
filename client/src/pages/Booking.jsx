import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Alert from "../components/Alert.jsx";
import Spinner from "../components/Spinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { createBooking } from "../services/bookings.js";

export default function Booking() {
  const { isAuthed } = useAuth();
  const navigate = useNavigate();
  const [sp] = useSearchParams();
  const vendorId = sp.get("vendorId") || "";

  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const canSubmit = useMemo(() => Boolean(vendorId && date), [vendorId, date]);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!isAuthed) return navigate("/login");
    setLoading(true);
    try {
      await createBooking({ vendorId, date });
      setSuccess("Booking request submitted. You’ll see it in your dashboard.");
    } catch (err) {
      setError(err?.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-semibold text-slate-900">Booking</h1>
      <p className="mt-1 text-sm text-slate-600">Choose a date and confirm your booking request.</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          {error ? (
            <div className="mb-4">
              <Alert type="error" title="Error">
                {error}
              </Alert>
            </div>
          ) : null}
          {success ? (
            <div className="mb-4">
              <Alert type="success" title="Confirmed">
                {success}
              </Alert>
            </div>
          ) : null}

          {loading ? <Spinner label="Creating booking..." /> : null}

          <form onSubmit={onSubmit} className="space-y-4">
            <label className="block text-left text-sm">
              <span className="text-slate-700">Vendor ID</span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                value={vendorId}
                readOnly
              />
            </label>

            <label className="block text-left text-sm">
              <span className="text-slate-700">Date</span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </label>

            <button className="btn-primary" disabled={!canSubmit || loading}>
              Confirm booking
            </button>
          </form>
        </div>

        <aside className="card p-6">
          <div className="text-sm font-semibold text-slate-900">Next steps</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>1. Submit your booking request</li>
            <li>2. Vendor confirms availability</li>
            <li>3. Mark payment as paid (demo)</li>
          </ul>
          <div className="mt-6 flex flex-col gap-2">
            <Link className="btn-soft" to="/services">
              Back to services
            </Link>
            <Link className="btn-gold" to="/dashboard">
              Go to dashboard
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

