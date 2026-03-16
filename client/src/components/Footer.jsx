export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="container-page py-10">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="text-sm font-semibold text-slate-900">Wedding Planner</div>
            <p className="mt-2 text-sm text-slate-600">
              A portfolio-ready MERN app to browse vendors, save favorites, and book services for your big day.
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">Theme</div>
            <p className="mt-2 text-sm text-slate-600">
              Soft pink, white, and gold — elegant and responsive.
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">Made for</div>
            <p className="mt-2 text-sm text-slate-600">MERN • JWT auth • Dashboards • Bookings</p>
          </div>
        </div>
        <div className="mt-8 text-xs text-slate-500">
          © {new Date().getFullYear()} Wedding Planner. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

