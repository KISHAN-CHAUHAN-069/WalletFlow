import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';
import { Wallet, Mail, Lock, UserPlus, Loader2 } from 'lucide-react';

export const Register: React.FC = () => {
  const { register, error, clearError } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localLoading, setLocalLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError(null);

    if (!email || !password || !confirmPassword) {
      setLocalError('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setLocalError('Passwords do not match.');
      return;
    }

    setLocalLoading(true);
    try {
      await register(email, password);
      navigate('/');
    } catch (err: any) {
      console.error(err);
      setLocalError(err.response?.data?.message || 'Registration failed. Try another email.');
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-page bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(108,99,255,0.15),rgba(255,255,255,0))] px-4 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-brand/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md bg-bg-card/75 border border-border-custom rounded-3xl p-8 md:p-10 shadow-2xl backdrop-blur-xl relative z-10">
        {/* Header/Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-accent-brand rounded-2xl flex items-center justify-center shadow-lg shadow-accent-brand/30 mb-4">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-extrabold text-text-primary tracking-tight">Create Account</h2>
          <p className="text-text-muted mt-2 text-sm">Join us to take control of your transactions</p>
        </div>

        {/* Error notification */}
        {(localError || error) && (
          <div className="mb-6 p-4 rounded-xl bg-bg-expense/40 border border-expense-sem/40 text-expense-sem text-sm text-center">
            {localError || error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-bg-page border border-border-custom rounded-xl text-text-primary placeholder-text-muted/65 focus:outline-none focus:border-accent-brand focus:ring-1 focus:ring-accent-brand transition"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="password"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-bg-page border border-border-custom rounded-xl text-text-primary placeholder-text-muted/65 focus:outline-none focus:border-accent-brand focus:ring-1 focus:ring-accent-brand transition"
                required
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-bg-page border border-border-custom rounded-xl text-text-primary placeholder-text-muted/65 focus:outline-none focus:border-accent-brand focus:ring-1 focus:ring-accent-brand transition"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={localLoading}
            className="w-full py-3.5 px-4 bg-accent-brand hover:bg-[#584eff] disabled:bg-accent-brand/40 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition duration-300 shadow-lg shadow-accent-brand/25 active:scale-[0.98] cursor-pointer"
          >
            {localLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <UserPlus className="w-5 h-5" />
                Sign Up
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-text-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-accent-brand hover:text-[#584eff] font-semibold transition">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
