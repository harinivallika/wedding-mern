import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext.jsx";

function formatPrice(n) {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
      n
    );
  } catch {
    return `₹${n}`;
  }
}

export default function VendorCard({ vendor }) {
  const { has, toggle } = useWishlist();
  const id = vendor?._id;
  const saved = id ? has(id) : false;
  const image = vendor?.images?.[0];

  return (
    <div className="card overflow-hidden">
      <div className="aspect-[16/10] w-full bg-slate-100">
        {image ? (
          <img src={image} alt={vendor?.name} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="grid h-full place-items-center text-xs text-slate-500">No image</div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-900">{vendor?.name}</div>
            <div className="mt-1 text-xs text-slate-600">
              {vendor?.category} • {vendor?.location}
            </div>
          </div>
          <button
            type="button"
            className={`btn ${saved ? "bg-champagne-100 text-champagne-900" : "bg-slate-50 text-slate-700"} hover:bg-slate-100`}
            onClick={() => id && toggle(id)}
            title={saved ? "Remove from wishlist" : "Save to wishlist"}
          >
            {saved ? "Saved" : "Save"}
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm font-semibold text-slate-900">{formatPrice(vendor?.price || 0)}</div>
          <Link className="btn-primary" to={`/vendors/${id}`}>
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

