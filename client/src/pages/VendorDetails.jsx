import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Alert from "../components/Alert.jsx";
import Spinner from "../components/Spinner.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { fetchVendor } from "../services/vendors.js";

function formatPrice(n) {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
      n
    );
  } catch {
    return `₹${n}`;
  }
}

export default function VendorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { has, toggle } = useWishlist();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [vendor, setVendor] = useState(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const saved = useMemo(() => (id ? has(id) : false), [has, id]);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    fetchVendor(id)
      .then((data) => {
        if (!ignore) {
          setVendor(data);
          setActiveIdx(0);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err?.response?.data?.message || "Failed to load vendor");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container-page py-10">
        <Spinner label="Loading vendor..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-page py-10">
        <Alert type="error" title="Error">
          {error}
        </Alert>
      </div>
    );
  }

  const images = vendor?.images?.length ? vendor.images : [];
  const active = images[activeIdx];

  return (
    <div className="container-page py-10">
      <button className="btn-soft" onClick={() => navigate(-1)}>
        Back
      </button>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Gallery */}
        <div className="card overflow-hidden">
          <div className="aspect-[16/10] bg-slate-100">
            {active ? (
              <img src={active} alt={vendor?.name} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full place-items-center text-sm text-slate-500">No images</div>
            )}
          </div>
          {images.length ? (
            <div className="flex gap-2 overflow-auto p-3">
              {images.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  className={`h-16 w-24 flex-none overflow-hidden rounded-xl border ${idx === activeIdx ? "border-blush-300" : "border-slate-200"}`}
                  onClick={() => setActiveIdx(idx)}
                  type="button"
                  title={`Image ${idx + 1}`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Details */}
        <div className="card p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-blush-800">{vendor?.category}</div>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900">{vendor?.name}</h1>
              <p className="mt-2 text-sm text-slate-700">{vendor?.location}</p>
            </div>
            <button
              className={`btn ${saved ? "bg-champagne-100 text-champagne-900" : "bg-slate-50 text-slate-700"} hover:bg-slate-100`}
              onClick={() => toggle(id)}
              type="button"
            >
              {saved ? "Saved" : "Save"}
            </button>
          </div>

          <div className="mt-4 text-lg font-semibold text-slate-900">{formatPrice(vendor?.price || 0)}</div>
          <div className="mt-1 text-xs text-slate-500">
            Availability:{" "}
            <span className={vendor?.availability ? "text-emerald-700" : "text-rose-700"}>
              {vendor?.availability ? "Available" : "Unavailable"}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-700">{vendor?.description}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn-primary" to={`/booking?vendorId=${encodeURIComponent(id)}`}>
              Book now
            </Link>
            <Link className="btn-soft" to="/services">
              Explore more
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

