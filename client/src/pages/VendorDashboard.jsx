import { useEffect, useMemo, useState } from "react";
import Alert from "../components/Alert.jsx";
import Spinner from "../components/Spinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { createVendor, fetchVendors } from "../services/vendors.js";
import { fetchVendorBookings, updateBooking } from "../services/bookings.js";

const CATEGORIES = ["Venues", "Photographers", "Catering", "Decorators", "Makeup Artists"];

export default function VendorDashboard() {
  const { user } = useAuth();
  const vendorUserId = user?.id;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [vendors, setVendors] = useState([]);
  const [bookings, setBookings] = useState([]);

  const myVendors = useMemo(() => vendors.filter((v) => v.createdBy === vendorUserId), [vendors, vendorUserId]);
  const activeVendorId = myVendors[0]?._id;

  const [form, setForm] = useState({
    name: "",
    category: "Venues",
    price: 0,
    location: "",
    description: "",
    images: "",
    availability: true,
  });

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    fetchVendors({})
      .then((v) => {
        if (ignore) return;
        setVendors(Array.isArray(v) ? v : []);
      })
      .catch((err) => {
        if (!ignore) setError(err?.response?.data?.message || "Failed to load vendors");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    let ignore = false;
    if (!activeVendorId) return;
    fetchVendorBookings(activeVendorId)
      .then((b) => {
        if (!ignore) setBookings(Array.isArray(b) ? b : []);
      })
      .catch(() => {
        if (!ignore) setBookings([]);
      });
    return () => {
      ignore = true;
    };
  }, [activeVendorId]);

  async function onCreateVendor(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const images = form.images
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      await createVendor({ ...form, images, price: Number(form.price) });
      const v = await fetchVendors({});
      setVendors(Array.isArray(v) ? v : []);
      setForm({ name: "", category: "Venues", price: 0, location: "", description: "", images: "", availability: true });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create vendor (make sure you're logged in as Vendor)");
    } finally {
      setLoading(false);
    }
  }

  async function setStatus(bookingId, status) {
    await updateBooking(bookingId, { status });
    if (activeVendorId) {
      const b = await fetchVendorBookings(activeVendorId);
      setBookings(Array.isArray(b) ? b : []);
    }
  }

  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-semibold text-slate-900">Vendor Dashboard</h1>
      <p className="mt-1 text-sm text-slate-600">Create vendor listings and confirm bookings.</p>

      {loading ? <Spinner label="Loading..." /> : null}
      {error ? (
        <div className="mt-4">
          <Alert type="error" title="Error">
            {error}
          </Alert>
        </div>
      ) : null}

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="card p-6 lg:col-span-2">
          <div className="text-sm font-semibold text-slate-900">Booking requests</div>
          <div className="mt-1 text-xs text-slate-500">
            Showing bookings for your first vendor listing (create one if empty).
          </div>

          <div className="mt-4 space-y-3">
            {bookings.map((b) => (
              <div key={b._id} className="rounded-2xl border border-slate-200 p-4">
                <div className="text-sm font-semibold text-slate-900">{b.userId?.name || "Customer"}</div>
                <div className="mt-1 text-xs text-slate-600">
                  {b.userId?.email} • Date: {new Date(b.date).toLocaleDateString()}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button className="btn-primary" onClick={() => setStatus(b._id, "confirmed")}>
                    Confirm
                  </button>
                  <button className="btn-soft" onClick={() => setStatus(b._id, "cancelled")}>
                    Cancel
                  </button>
                </div>
              </div>
            ))}
            {!loading && bookings.length === 0 ? (
              <div className="text-sm text-slate-600">No bookings yet for your vendor.</div>
            ) : null}
          </div>
        </section>

        <aside className="card p-6">
          <div className="text-sm font-semibold text-slate-900">Create a vendor listing</div>
          <form className="mt-4 space-y-3" onSubmit={onCreateVendor}>
            <label className="block text-left text-sm">
              <span className="text-slate-700">Name</span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                required
              />
            </label>
            <label className="block text-left text-sm">
              <span className="text-slate-700">Category</span>
              <select
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-left text-sm">
              <span className="text-slate-700">Price</span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                type="number"
                min="0"
                value={form.price}
                onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                required
              />
            </label>
            <label className="block text-left text-sm">
              <span className="text-slate-700">Location</span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                required
              />
            </label>
            <label className="block text-left text-sm">
              <span className="text-slate-700">Description</span>
              <textarea
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                rows={3}
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                required
              />
            </label>
            <label className="block text-left text-sm">
              <span className="text-slate-700">Images (comma-separated URLs)</span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                value={form.images}
                onChange={(e) => setForm((p) => ({ ...p, images: e.target.value }))}
                placeholder="https://... , https://..."
              />
            </label>

            <button className="btn-gold w-full" disabled={loading}>
              Create vendor
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}

