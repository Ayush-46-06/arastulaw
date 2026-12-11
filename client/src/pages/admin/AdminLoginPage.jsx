import { useCallback, useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Lock, RefreshCw, ShieldCheck } from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import AlertBanner from '../../components/common/AlertBanner';
import SeoHead from '../../components/common/SeoHead';

export default function AdminLoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaQuestion, setCaptchaQuestion] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [loadingCaptcha, setLoadingCaptcha] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchCaptcha = useCallback(async () => {
    setLoadingCaptcha(true);
    try {
      const { data } = await api.get('/auth/captcha');
      setCaptchaQuestion(data.question);
      setCaptchaToken(data.captchaToken);
      setCaptchaAnswer('');
    } catch {
      setCaptchaQuestion('');
      setCaptchaToken('');
    } finally {
      setLoadingCaptcha(false);
    }
  }, []);

  useEffect(() => {
    fetchCaptcha();
  }, [fetchCaptcha]);

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const destination = location.state?.from || '/admin';

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await login(email, password, captchaToken, captchaAnswer);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message);
      await fetchCaptcha();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:py-24">
      <SeoHead title="Admin Sign In" noindex />
      <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 rounded-full bg-[#1B2B48]/10 text-[#1B2B48] flex items-center justify-center shrink-0">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
              Arastu Law
            </p>
            <h1 className="font-serif-brand text-3xl font-semibold text-[#1B2B48]">
              Admin Portal
            </h1>
          </div>
        </div>

        {error && <AlertBanner type="error" message={error} className="mb-5" />}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@arastulaw.com"
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C3545] mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
            />
          </div>

          {/* Addition Math CAPTCHA */}
          <div className="rounded-xl bg-[#FAF9F6] border border-[#E2E8F0] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2C3545]">
                <ShieldCheck className="h-4 w-4 text-[#9A7B4F]" />
                Security Verification *
              </span>
              <button
                type="button"
                onClick={fetchCaptcha}
                disabled={loadingCaptcha}
                title="Generate a new math question"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1B2B48] hover:text-[#9A7B4F] cursor-pointer disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loadingCaptcha ? 'animate-spin' : ''}`}
                />
                Refresh
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="shrink-0 rounded-lg bg-white border border-[#CBD5E1] px-4 py-2 text-sm font-semibold tracking-wide text-[#1B2B48] select-none">
                {loadingCaptcha ? 'Loading...' : captchaQuestion || 'Unavailable'}
              </div>
              <input
                type="number"
                inputMode="numeric"
                required
                value={captchaAnswer}
                onChange={(e) => setCaptchaAnswer(e.target.value)}
                placeholder="Answer"
                aria-label="Solve the math security question"
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#1B2B48] focus:border-[#1B2B48] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || !captchaToken}
            className="w-full rounded-lg bg-[#1B2B48] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#121E33] transition-colors disabled:opacity-60 cursor-pointer"
          >
            {submitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
