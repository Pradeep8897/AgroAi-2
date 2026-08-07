import { useState } from 'react';
import api from '../services/api';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendOtp = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.post('/auth/forgot-password', { email });
      setMessage(response.data.message);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to send OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!otp || !newPassword) {
      setError('OTP and new password are required.');
      return;
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.post('/auth/reset-password', {
        email,
        code: otp,
        password: newPassword
      });
      setMessage(response.data.message);
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to reset password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-md rounded-3xl border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/40 ring-1 ring-slate-800 motion-safe:animate-fadeInUp">
      <div className="mb-6 space-y-2">
        <span className="inline-flex rounded-full bg-primary/15 px-3 py-1 text-sm font-semibold text-primary">Reset password</span>
        <h1 className="text-3xl font-semibold text-slate-100">Forgot Password</h1>
        <p className="text-slate-400">Enter your email to receive a password reset code.</p>
      </div>

      {message && <p className="mt-4 rounded border border-primary/20 bg-primary/10 px-4 py-3 text-primary">{message}</p>}
      {error && <p className="mt-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-red-700">{error}</p>}

      {step === 1 && (
        <form onSubmit={sendOtp} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 focus:border-primary focus:outline-none"
              required
            />
          </div>
          <button className="w-full rounded-3xl bg-gradient-to-r from-secondary to-accent px-4 py-3 text-white shadow-lg shadow-secondary/20 transition hover:-translate-y-0.5 hover:shadow-xl">
            Send Reset Code
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={resetPassword} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300">OTP Code</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 focus:border-primary focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 focus:border-primary focus:outline-none"
              required
            />
          </div>
          <button className="w-full rounded-3xl bg-gradient-to-r from-secondary to-accent px-4 py-3 text-white shadow-lg shadow-secondary/20 transition hover:-translate-y-0.5 hover:shadow-xl">
            Reset Password
          </button>
        </form>
      )}

      {step === 3 && (
        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/90 p-6">
          <p className="text-slate-200">Your password has been reset successfully. You can now sign in with your new credentials.</p>
        </div>
      )}
    </section>
  );
}

export default ForgotPassword;
