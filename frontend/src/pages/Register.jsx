import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import auth from '../services/auth';

function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    state: 'Telangana',
    district: 'Hyderabad',
    village: 'Rajendranagar',
    farmer_type: 'Small Farmer',
    land_area: '2.5 Acres',
    crop_type: 'Rice & Tomato',
    irrigation_type: 'Drip Irrigation',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculatePasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: 'Empty', color: 'bg-slate-200' };
    if (pass.length < 6) return { score: 1, label: 'Weak', color: 'bg-rose-500' };
    if (pass.length < 10) return { score: 2, label: 'Medium', color: 'bg-amber-500' };
    return { score: 3, label: 'Strong', color: 'bg-[#0d7a46]' };
  };

  const handleNext = () => {
    setError('');
    if (step === 1) {
      if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
        setError('Please fill in your Full Name, Mobile Number, and Email.');
        return;
      }
      if (!/^\d{10}$/.test(formData.phone.trim())) {
        setError('Please enter a valid 10-digit mobile number.');
        return;
      }
    } else if (step === 2) {
      if (!formData.state.trim() || !formData.district.trim() || !formData.village.trim()) {
        setError('Please enter your State, District, and Village.');
        return;
      }
    }
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrev = () => {
    setError('');
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please fill in your Full Name and Email in Step 1.');
      setStep(1);
      return;
    }

    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }

    setIsLoading(true);

    try {
      const payload = {
        username: formData.name.trim() || formData.email.split('@')[0],
        name: formData.name.trim(),
        phone: formData.phone.trim() || '0000000000',
        email: formData.email.trim(),
        state: formData.state.trim(),
        district: formData.district.trim(),
        village: formData.village.trim(),
        farmer_type: formData.farmer_type,
        land_area: formData.land_area,
        crop_type: formData.crop_type,
        irrigation_type: formData.irrigation_type,
        password: formData.password.trim(),
        role: 'farmer'
      };

      const response = await auth.register(payload);

      // Attempt auto-login after successful registration
      try {
        const loginRes = await auth.login({ email: formData.email.trim(), password: formData.password.trim() });
        const token = loginRes.data?.access_token || loginRes.data?.token;
        if (token) {
          localStorage.setItem('agroai_token', token);
          localStorage.setItem('agroai_user_name', formData.name.trim());
        }
      } catch (loginErr) {
        const fallbackToken = response.data?.access_token || response.data?.token || 'registered_session';
        localStorage.setItem('agroai_token', fallbackToken);
        localStorage.setItem('agroai_user_name', formData.name.trim());
      }

      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Email might already be registered.');
    } finally {
      setIsLoading(false);
    }
  };


  const strength = calculatePasswordStrength(formData.password);

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-900/10 transition-all motion-safe:animate-fadeInUp">
        {/* Header Step Banner */}
        <div className="bg-gradient-to-br from-[#0b5c34] via-[#0d7a46] to-[#129a58] p-6 text-center text-white">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold backdrop-blur-md mb-2">
            🌱 AgroAI Farmer Onboarding
          </div>
          <h1 className="text-2xl font-extrabold">Create Farmer Account</h1>
          <p className="text-xs text-emerald-100 mt-1">Step {step} of 4 — {
            step === 1 ? 'Personal Details' : step === 2 ? 'Location Info' : step === 3 ? 'Farmer Type & Land' : 'Security Credentials'
          }</p>

          {/* Progress Bar */}
          <div className="mt-4 flex gap-1.5 px-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  i <= step ? 'bg-emerald-300' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-7 space-y-5 bg-white">
          {error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-semibold text-rose-700 flex items-center gap-2">
              <svg className="h-4 w-4 shrink-0 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* STEP 1: PERSONAL INFORMATION */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Pradeep Kumar"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Mobile Number (10 Digits)</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 6305302731"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. pradeep@example.com"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                  required
                />
              </div>
            </div>
          )}

          {/* STEP 2: LOCATION INFORMATION */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">State</label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm text-slate-900 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                >
                  <option value="Telangana">Telangana</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Punjab">Punjab</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">District</label>
                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  placeholder="e.g. Hyderabad / Warangal"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Village / Tehsil</label>
                <input
                  type="text"
                  name="village"
                  value={formData.village}
                  onChange={handleChange}
                  placeholder="e.g. Rajendranagar"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                  required
                />
              </div>
            </div>
          )}

          {/* STEP 3: FARMER TYPE & LAND PROFILE */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Farmer Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Small Farmer', 'Medium Farmer', 'Large Farmer'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, farmer_type: type })}
                      className={`p-3 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1 ${
                        formData.farmer_type === type
                          ? 'border-[#0d7a46] bg-emerald-50 text-[#0d7a46] ring-2 ring-[#0d7a46]'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>🌾</span>
                      <span className="text-center">{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Land Area (Acres)</label>
                <input
                  type="text"
                  name="land_area"
                  value={formData.land_area}
                  onChange={handleChange}
                  placeholder="e.g. 2.5 Acres"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Primary Crops Grown</label>
                <input
                  type="text"
                  name="crop_type"
                  value={formData.crop_type}
                  onChange={handleChange}
                  placeholder="e.g. Rice, Tomato, Cotton"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                />
              </div>
            </div>
          )}

          {/* STEP 4: PASSWORD & SECURITY */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min 8 characters"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-4 pr-11 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {/* Strength Meter */}
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 flex-1 rounded-full bg-slate-100 overflow-hidden">
                    <div className={`h-full ${strength.color} transition-all duration-300`} style={{ width: `${(strength.score / 3) * 100}%` }} />
                  </div>
                  <span className="text-[11px] font-bold text-slate-500">Strength: {strength.label}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Confirm Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter password"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0d7a46] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0d7a46]/20 transition"
                  required
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-2">
            {step > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 py-3 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
              >
                ← Back
              </button>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 rounded-2xl bg-[#0d7a46] py-3.5 text-xs font-bold text-white shadow-lg shadow-[#0d7a46]/30 transition hover:bg-[#0a6338]"
              >
                Next Step →
              </button>
            ) : (
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 rounded-2xl bg-[#0d7a46] py-3.5 text-xs font-bold text-white shadow-lg shadow-[#0d7a46]/30 transition hover:bg-[#0a6338] disabled:opacity-50"
              >
                {isLoading ? 'Creating Account...' : '✔ Create Account'}
              </button>
            )}
          </div>

          <div className="pt-3 text-center border-t border-slate-100">
            <Link to="/login" className="text-xs font-bold text-[#0d7a46] hover:underline">
              Already have an account? Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
