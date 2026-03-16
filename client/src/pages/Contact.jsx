import { useState } from "react";
import Alert from "../components/Alert.jsx";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-semibold text-slate-900">Contact</h1>
      <p className="mt-1 text-sm text-slate-600">Send us a message (demo form for portfolio).</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          {sent ? (
            <div className="mb-4">
              <Alert type="success" title="Message sent">
                Thanks! We’ll reply to your email soon.
              </Alert>
            </div>
          ) : null}

          <form onSubmit={onSubmit} className="space-y-4">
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
              <span className="text-slate-700">Message</span>
              <textarea
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-blush-200"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </label>
            <button className="btn-primary">Send</button>
          </form>
        </div>

        <aside className="card p-6">
          <div className="text-sm font-semibold text-slate-900">Quick info</div>
          <div className="mt-3 space-y-2 text-sm text-slate-700">
            <div>
              <div className="text-xs text-slate-500">Email</div>
              <div>hello@weddingplanner.test</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Phone</div>
              <div>+91 90000 00000</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Hours</div>
              <div>Mon–Sat, 10am–7pm</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

