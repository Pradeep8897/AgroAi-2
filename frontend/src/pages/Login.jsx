import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import auth from '../services/auth';

function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    if (event) event.preventDefault();
    setError('');

    const targetEmail = (identifier || document.querySelector('input[name="identifier"]')?.value || '').trim();
    const targetPassword = (password || document.querySelector('input[type="password"]')?.value || '').trim();

    if (!targetEmail || !targetPassword) {
      setError('Please enter your Mobile Number / Email and password.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await auth.login({ email: targetEmail, password: targetPassword });
      const token = response.data?.access_token || response.data?.token;
      if (token) {
        localStorage.setItem('agroai_token', token);
        if (response.data?.user?.name || response.data?.user?.username) {
          localStorage.setItem('agroai_user_name', response.data.user.name || response.data.user.username);
        } else {
          // Fetch profile to get real name
          auth.getProfile()
            .then((pRes) => {
              const u = pRes.data?.user;
              if (u) {
                localStorage.setItem('agroai_user_name', u.name || u.username || u.email?.split('@')[0] || 'Farmer');
              }
            })
            .catch(() => {});
        }
      }
      if (rememberMe) {
        localStorage.setItem('agroai_remembered_user', targetEmail);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email/mobile or password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await auth.guestLogin();
      if (res.data?.access_token) {
        localStorage.setItem('agroai_token', res.data.access_token);
        localStorage.setItem('agroai_user_name', 'Pradeep Kumar');
        navigate('/dashboard');
      }
    } catch (err) {
      setError('Guest login failed. Please try standard login.');
    } finally {
      setIsLoading(false);
    }

  };


  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-900/10 transition-all motion-safe:animate-fadeInUp">
        {/* Top Dark Green Banner with AgroAI Logo & Farmer Illustration */}
        <div className="bg-gradient-to-br from-[#0b5c34] via-[#0d7a46] to-[#129a58] p-8 text-center text-white relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-white/10 blur-xl pointer-events-none" />
          <div className="absolute -left-8 -top-8 w-32 h-32 rounded-full bg-emerald-400/20 blur-lg pointer-events-none" />

          {/* Logo Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-4 py-1.5 backdrop-blur-md border border-white/20 shadow-inner mb-4">
            <svg className="h-6 w-6 text-emerald-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <span className="text-lg font-bold tracking-tight text-white">AgroAI Smart Farming</span>
          </div>

          {/* Farmer Illustration SVG */}
          <div className="mx-auto w-24 h-24 rounded-full bg-white/20 p-2 border-2 border-white/30 flex items-center justify-center shadow-lg my-2">
            <svg className="w-16 h-16 text-emerald-100" viewBox="0 0 100 100" fill="currentColor">
              <circle cx="50" cy="35" r="20" fill="#f3be98" />
              <path d="M 30,35 Q 50,15 70,35" fill="#2d1b0e" />
              <ellipse cx="50" cy="22" rx="26" ry="6" fill="#1b4332" />
              <path d="M 40,20 Q 50,12 60,20" fill="#2d6a4f" />
              <ellipse cx="44" cy="33" rx="2" ry="3" fill="#1e100a" />
              <ellipse cx="56" cy="33" rx="2" ry="3" fill="#1e100a" />
              <path d="M 42,42 Q 50,48 58,42" fill="none" stroke="#1e100a" strokeWidth="2" strokeLinecap="round" />
              <path d="M 25,65 Q 50,52 75,65 L 78,90 L 22,90 Z" fill="#ffffff" />
            </svg>
          </div>

          <h1 className="text-2xl font-black tracking-tight text-white mt-1">Welcome Back, Farmer!</h1>
          <p className="text-xs text-emerald-100 font-medium mt-1">AI Crop Advisory • Mandi Prices • Plant Diagnostics</p>
        </div>

        {/* Login Form Body */}
        <div className="p-7 space-y-5 bg-white">
          {error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-semibold text-rose-700 flex items-center gap-2">
              <svg className="h-4 w-4 shrink-0 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Mobile / Email Field */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Mobile Number / Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input
                  name="identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. 6305302731 or pradeep@example.com"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                  required
                />
              </div>
            </div>

            {/* Password Field with Show/Hide */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-11 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showPassword ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.016 10.016 0 013.682-.793c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m-4.692-4.692a3 3 0 00-4.243-4.243" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#0d7a46] border-slate-300"
                />
                <span className="text-xs font-semibold text-slate-600">Remember Me</span>
              </label>
              <Link to="/forgot-password" className="text-xs font-bold text-[#0d7a46] hover:underline">
                Forgot Password?
              </Link>
            </div>

            {/* Primary Login Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full rounded-2xl bg-[#0d7a46] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0d7a46]/30 transition hover:bg-[#0a6338] active:scale-[0.99] disabled:opacity-50"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="h-4 w-4 animate-spin text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Logging in...
                </span>
              ) : (
                'Log In to AgroAI'
              )}
            </button>
          </form>

          {/* Continue as Guest */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleGuestLogin}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 text-xs font-bold text-slate-700 transition hover:bg-slate-100 hover:border-slate-300"
            >
              🌾 Continue as Guest
            </button>
          </div>

          {/* Register Link */}
          <div className="pt-2 text-center border-t border-slate-100">
            <p className="text-xs font-medium text-slate-600">
              Don't have an account?{' '}
              <Link to="/register" className="font-bold text-[#0d7a46] hover:underline">
                Register New Farmer Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
