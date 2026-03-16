import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container-page py-14">
      <div className="card p-8 text-center">
        <div className="text-6xl font-semibold text-slate-900">404</div>
        <div className="mt-2 text-lg font-semibold text-slate-900">Page not found</div>
        <p className="mt-2 text-sm text-slate-600">The page you’re looking for doesn’t exist.</p>
        <div className="mt-6">
          <Link className="btn-primary" to="/">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

