import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/Alert.jsx";
import Spinner from "../components/Spinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { register } from "../services/auth.js";

export default function Signup() {
  const navigate = useNavigate();
  const { loginWith } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await register({ name, email, password, role });
      loginWith(data);
      navigate(role === "vendor" ? "/vendor-dashboard" : "/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-md">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-slate-900">Create your account</h1>
          <p className="mt-1 text-sm text-slate-600">Join as a user or vendor.</p>

          {error ? (
            <div className="mt-4">
              <Alert type="error" title="Error">
                {error}
              </Alert>
            </div>
          ) : null}
          {loading ? <Spinner label="Creating account..." /> : null}

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <label className="block text-left text-sm">
              <span className="text-slate-700">Name</span>
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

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
                minLength={6}
              />
            </label>

            <label className="block text-left text-sm">
              <span className="text-slate-700">Account type</span>
              <select
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="user">User (book vendors)</option>
                <option value="vendor">Vendor (manage listings)</option>
              </select>
            </label>

            <button className="btn-primary w-full" disabled={loading}>
              Signup
            </button>
          </form>

          <p className="mt-4 text-sm text-slate-600">
            Already have an account?{" "}
            <Link className="font-semibold text-blush-700 hover:underline" to="/login">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

