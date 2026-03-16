import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Spinner from "../components/Spinner.jsx";
import Alert from "../components/Alert.jsx";
import VendorCard from "../components/VendorCard.jsx";
import { fetchVendors } from "../services/vendors.js";

const CATEGORIES = ["", "Venues", "Photographers", "Catering", "Decorators", "Makeup Artists"];

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [q, setQ] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [vendors, setVendors] = useState([]);

  const query = useMemo(
    () => ({
      q: q || undefined,
      category: category || undefined,
      location: location || undefined,
    }),
    [q, category, location]
  );

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    fetchVendors(query)
      .then((data) => {
        if (!ignore) setVendors(Array.isArray(data) ? data : []);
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
  }, [query]);

  function applyFilters(e) {
    e.preventDefault();
    const next = {};
    if (q) next.q = q;
    if (category) next.category = category;
    if (location) next.location = location;
    setSearchParams(next);
  }

  return (
    <div className="container-page py-10">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Services</h1>
          <p className="mt-1 text-sm text-slate-600">Search and filter vendors by category and location.</p>
        </div>
      </div>

      <form onSubmit={applyFilters} className="mt-6 card p-4">
        <div className="grid gap-3 md:grid-cols-4">
          <label className="text-sm">
            <span className="text-slate-700">Search</span>
            <input
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
              placeholder="venue, photo, decor..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>

          <label className="text-sm">
            <span className="text-slate-700">Category</span>
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c || "all"} value={c}>
                  {c || "All"}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm">
            <span className="text-slate-700">Location</span>
            <input
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
              placeholder="Chennai, Bengaluru..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </label>

          <div className="flex items-end gap-2">
            <button className="btn-primary w-full md:w-auto" type="submit">
              Apply
            </button>
            <button
              className="btn-soft w-full md:w-auto"
              type="button"
              onClick={() => {
                setQ("");
                setCategory("");
                setLocation("");
                setSearchParams({});
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </form>

      {loading ? <Spinner label="Loading vendors..." /> : null}
      {error ? (
        <div className="mt-4">
          <Alert type="error" title="Error">
            {error}
          </Alert>
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vendors.map((v) => (
          <VendorCard key={v._id} vendor={v} />
        ))}
      </div>

      {!loading && !error && vendors.length === 0 ? (
        <div className="mt-8 text-sm text-slate-600">No vendors match your filters yet.</div>
      ) : null}
    </div>
  );
}

