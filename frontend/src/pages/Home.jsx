import { Link } from 'react-router-dom';

function Home() {
  const token = localStorage.getItem('agroai_token');

  if (!token) {
    return (
      <section className="mx-auto max-w-3xl rounded-3xl border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-slate-800 motion-safe:animate-fadeInUp">
        <div className="mb-6 space-y-3 text-center">
          <h1 className="text-4xl font-semibold text-slate-100">Welcome to AgroAI</h1>
          <p className="text-slate-400">Sign in or create an account to access your dashboard and device management.</p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/login"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-3xl border border-slate-700 bg-slate-950/90 px-6 py-3 text-sm font-medium text-slate-100 transition duration-300 hover:bg-slate-900/90"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-secondary to-accent px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-secondary/20 transition duration-300 hover:-translate-y-0.5"
          >
            Create account
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-full bg-secondary/15 px-3 py-1 text-sm font-semibold text-secondary">Secure</div>
            <h2 className="text-lg font-semibold text-slate-100">Secure Access</h2>
            <p className="mt-2 text-sm text-slate-400">JWT authentication and role-driven API access for farm operators.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-accent">Devices</div>
            <h2 className="text-lg font-semibold text-slate-100">Device Integration</h2>
            <p className="mt-2 text-sm text-slate-400">Scale with IoT device management, telemetry capture, and sensor data ingestion.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-full bg-highlight/15 px-3 py-1 text-sm font-semibold text-highlight">AI</div>
            <h2 className="text-lg font-semibold text-slate-100">AI Ready</h2>
            <p className="mt-2 text-sm text-slate-400">Use live crop image analysis and prediction history with secure uploads to monitor plant health.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-slate-800 duration-500 motion-safe:animate-fadeInUp">
      <div className="pointer-events-none absolute -left-16 top-8 h-44 w-44 rounded-full bg-secondary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-24 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
      <div className="flex flex-col-reverse gap-8 md:flex-row md:items-center md:justify-between">
        <div className="md:w-2/3">
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">Smart Farming</p>
          <h1 className="mt-3 text-5xl font-semibold text-slate-100">AgroAI platform for modern agriculture</h1>
          <p className="mt-6 max-w-2xl text-slate-400 leading-8">
            Manage your fields, devices, and crop intelligence from a single enterprise-ready dashboard.
            Phase 1 builds the core API and user experience architecture.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-3xl border border-slate-700 bg-slate-950/90 px-6 py-3 text-sm font-medium text-slate-100 transition duration-300 hover:bg-slate-900/90 hover:text-white"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-secondary to-accent px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-secondary/20 transition duration-300 hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-xl"
            >
              Start free trial
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-3xl border border-slate-700 bg-slate-950/90 px-6 py-3 text-sm font-medium text-slate-300 transition duration-300 hover:bg-slate-900/90 hover:text-slate-100"
            >
              Learn more
            </Link>
          </div>
          <p className="mt-3 text-sm text-slate-500">Includes REST API, authentication, and AI-ready backend.</p>
        </div>

        <div className="md:w-1/3 flex items-center justify-center">
          <div className="hidden md:block animate-float rounded-3xl border border-slate-800 bg-gradient-to-br from-secondary/10 via-primary/10 to-accent/10 p-6 shadow-xl shadow-slate-950/40">
            <svg width="220" height="160" viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="220" height="160" rx="24" fill="url(#bg)" />
              <defs>
                <linearGradient id="bg" x1="0" y1="0" x2="220" y2="160">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.14" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="54" r="36" fill="#22c55e" opacity="0.18" />
              <rect x="96" y="24" width="92" height="72" rx="18" fill="#8b5cf6" opacity="0.16" />
              <path d="M22 110c22-22 68-22 90 0s68 22 90 0" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" opacity="0.25" />
            </svg>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mt-10">
        <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="mb-4 inline-flex rounded-full bg-secondary/15 px-3 py-1 text-sm font-semibold text-secondary">Secure</div>
          <h2 className="text-lg font-semibold text-slate-100">Secure Access</h2>
          <p className="mt-2 text-sm text-slate-400">JWT authentication and role-driven API access for farm operators.</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="mb-4 inline-flex rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-accent">Devices</div>
          <h2 className="text-lg font-semibold text-slate-100">Device Integration</h2>
          <p className="mt-2 text-sm text-slate-400">Scale with IoT device management, telemetry capture, and sensor data ingestion.</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="mb-4 inline-flex rounded-full bg-highlight/15 px-3 py-1 text-sm font-semibold text-highlight">AI</div>
          <h2 className="text-lg font-semibold text-slate-100">AI Ready</h2>
          <p className="mt-2 text-sm text-slate-400">Use live crop image analysis and prediction history with secure uploads to monitor plant health.</p>
        </div>
      </div>
    </section>
  );
}

export default Home;
