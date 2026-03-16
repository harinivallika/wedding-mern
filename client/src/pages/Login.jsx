import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/Alert.jsx";
import Spinner from "../components/Spinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { login } from "../services/auth.js";

export default function Login() {
  const navigate = useNavigate();
  const { loginWith, user } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login({ email, password });
      loginWith(data);
      const role = data?.user?.role || user?.role;
      navigate(role === "vendor" ? "/vendor-dashboard" : "/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-md">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-slate-900">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-600">Login to manage bookings and wishlist.</p>

          {error ? <div className="mt-4"><Alert type="error" title="Error">{error}</Alert></div> : null}
          {loading ? <Spinner label="Signing in..." /> : null}

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <label className="block text-left text-sm">
              <span className="text-slate-700">Email</span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="block text-left text-sm">
              <span className="text-slate-700">Password</span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <button className="btn-primary w-full" disabled={loading}>
              Login
            </button>
          </form>

          <p className="mt-4 text-sm text-slate-600">
            New here? <Link className="font-semibold text-blush-700 hover:underline" to="/signup">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

