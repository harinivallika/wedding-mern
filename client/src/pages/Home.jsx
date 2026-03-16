import { Link } from "react-router-dom";

export default function Home() {
  const categories = ["Venues", "Photographers", "Catering", "Decorators", "Makeup Artists"];

  return (
    <div>
      {/* Hero */}
      <section className="bg-hero-glow">
        <div className="container-page py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blush-200 bg-white px-3 py-1 text-xs text-blush-800">
                Elegant • Modern • Responsive
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                Plan a wedding you’ll never forget.
              </h1>
              <p className="mt-4 text-base text-slate-700 sm:text-lg">
                Discover trusted vendors, compare pricing, save favorites, and book services — all in one beautiful
                dashboard.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link to="/services" className="btn-primary">
                  Browse Services
                </Link>
                <Link to="/signup" className="btn-gold">
                  Create account
                </Link>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="card p-4 text-left">
                  <div className="text-xs text-slate-500">Vendors</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">Curated & searchable</div>
                </div>
                <div className="card p-4 text-left">
                  <div className="text-xs text-slate-500">Bookings</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">Confirm in seconds</div>
                </div>
                <div className="card p-4 text-left">
                  <div className="text-xs text-slate-500">Wishlist</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">Save your favorites</div>
                </div>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="aspect-[4/3] bg-gradient-to-br from-blush-100 via-white to-champagne-100 p-8">
                <div className="h-full w-full rounded-2xl border border-white/40 bg-white/50 p-6 backdrop-blur">
                  <div className="text-left">
                    <div className="text-xs font-medium text-blush-800">Featured</div>
                    <div className="mt-2 text-2xl font-semibold text-slate-900">The perfect vendor shortlist</div>
                    <p className="mt-2 text-sm text-slate-700">
                      Use filters for price, location, and category to find your match.
                    </p>
                    <div className="mt-6 grid gap-3">
                      {["Venue - Lakeside", "Photographer - Editorial", "Catering - South Indian"].map((t) => (
                        <div key={t} className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
                          <span className="text-sm text-slate-800">{t}</span>
                          <span className="rounded-full bg-blush-50 px-2 py-1 text-xs text-blush-800">Saved</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-12">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Categories</h2>
            <p className="mt-1 text-sm text-slate-600">Browse the essentials for your wedding day.</p>
          </div>
          <Link className="btn-soft" to="/services">
            See all vendors
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c) => (
            <Link
              key={c}
              to={`/services?category=${encodeURIComponent(c)}`}
              className="card p-5 text-left transition hover:-translate-y-0.5 hover:shadow"
            >
              <div className="text-sm font-semibold text-slate-900">{c}</div>
              <div className="mt-2 text-xs text-slate-600">Explore</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Vendors (placeholder copy) */}
      <section className="bg-slate-50">
        <div className="container-page py-12">
          <h2 className="text-2xl font-semibold text-slate-900">Featured vendors</h2>
          <p className="mt-1 text-sm text-slate-600">Handpicked recommendations to get started fast.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { title: "Rosewood Grand Venue", tag: "Venues", price: "From ₹1,50,000" },
              { title: "Golden Hour Studios", tag: "Photographers", price: "From ₹40,000" },
              { title: "Saffron & Spice Catering", tag: "Catering", price: "From ₹900/plate" },
            ].map((v) => (
              <div key={v.title} className="card p-6 text-left">
                <div className="text-xs font-medium text-blush-800">{v.tag}</div>
                <div className="mt-2 text-lg font-semibold text-slate-900">{v.title}</div>
                <div className="mt-2 text-sm text-slate-700">{v.price}</div>
                <div className="mt-5">
                  <Link className="btn-primary" to="/services">
                    View vendors
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-hero-glow">
        <div className="container-page py-12">
          <div className="card p-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Have questions?</h2>
                <p className="mt-1 text-sm text-slate-700">Send a message and we’ll get back quickly.</p>
              </div>
              <Link className="btn-primary" to="/contact">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

