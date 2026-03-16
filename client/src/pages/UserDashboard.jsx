import { useEffect, useMemo, useState } from "react";
import Alert from "../components/Alert.jsx";
import Spinner from "../components/Spinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { fetchUserBookings, updateBooking } from "../services/bookings.js";
import { fetchVendors } from "../services/vendors.js";

function badgeClass(status) {
  if (status === "confirmed") return "bg-emerald-50 text-emerald-800 border-emerald-200";
  if (status === "cancelled") return "bg-rose-50 text-rose-800 border-rose-200";
  return "bg-slate-50 text-slate-800 border-slate-200";
}

export default function UserDashboard() {
  const { user } = useAuth();
  const { ids: wishlistIds } = useWishlist();
  const userId = user?.id;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState([]);
  const [vendors, setVendors] = useState([]);

  const wishlistVendors = useMemo(
    () => vendors.filter((v) => wishlistIds.includes(v._id)),
    [vendors, wishlistIds]
  );

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    Promise.all([fetchUserBookings(userId), fetchVendors({})])
      .then(([b, v]) => {
        if (ignore) return;
        setBookings(Array.isArray(b) ? b : []);
        setVendors(Array.isArray(v) ? v : []);
      })
      .catch((err) => {
        if (!ignore) setError(err?.response?.data?.message || "Failed to load dashboard");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [userId]);

  async function setPayment(bookingId, paymentStatus) {
    await updateBooking(bookingId, { paymentStatus });
    const updated = await fetchUserBookings(userId);
    setBookings(Array.isArray(updated) ? updated : []);
  }

  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-semibold text-slate-900">User Dashboard</h1>
      <p className="mt-1 text-sm text-slate-600">Track your bookings and saved vendors.</p>

      {loading ? <Spinner label="Loading dashboard..." /> : null}
      {error ? (
        <div className="mt-4">
          <Alert type="error" title="Error">
            {error}
          </Alert>
        </div>
      ) : null}

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">Your bookings</div>
            <div className="text-xs text-slate-500">{bookings.length} total</div>
          </div>

          <div className="mt-4 space-y-3">
            {bookings.map((b) => (
              <div key={b._id} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{b.vendorId?.name || "Vendor"}</div>
                    <div className="mt-1 text-xs text-slate-600">
                      Date: {new Date(b.date).toLocaleDateString()} • {b.vendorId?.category} • {b.vendorId?.location}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className={`rounded-full border px-2 py-1 text-xs ${badgeClass(b.status)}`}>{b.status}</span>
                    <span className={`rounded-full border px-2 py-1 text-xs ${badgeClass(b.paymentStatus)}`}>
                      {b.paymentStatus}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button className="btn-soft" onClick={() => setPayment(b._id, "paid")}>
                    Mark paid
                  </button>
                  <button className="btn-soft" onClick={() => setPayment(b._id, "unpaid")}>
                    Mark unpaid
                  </button>
                </div>
              </div>
            ))}
            {!loading && bookings.length === 0 ? (
              <div className="text-sm text-slate-600">No bookings yet. Browse services to book a vendor.</div>
            ) : null}
          </div>
        </section>

        <aside className="card p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">Wishlist</div>
            <div className="text-xs text-slate-500">{wishlistIds.length} saved</div>
          </div>
          <div className="mt-4 space-y-3">
            {wishlistVendors.map((v) => (
              <div key={v._id} className="rounded-2xl border border-slate-200 p-4">
                <div className="text-sm font-semibold text-slate-900">{v.name}</div>
                <div className="mt-1 text-xs text-slate-600">
                  {v.category} • {v.location}
                </div>
              </div>
            ))}
            {!loading && wishlistIds.length === 0 ? (
              <div className="text-sm text-slate-600">Save vendors from Services to see them here.</div>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}

