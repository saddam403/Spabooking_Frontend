'use client';

import { useState, type FormEvent } from 'react';
import { useAdmin } from './AdminContext';
import { ApiError } from '@/lib/adminApi';

/** Admin login card, shown by AdminShell when there is no session. */
export default function LoginForm() {
  const { login } = useAdmin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Login failed. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-5">
      <div className="w-full max-w-sm rounded-2xl border border-linen bg-white p-8 shadow-sm">
        <p className="eyebrow">Willow &amp; Sage</p>
        <h1 className="mt-2 font-serif text-2xl text-charcoal">
          Admin dashboard
        </h1>
        <p className="mt-1 text-sm text-charcoal/60">
          Sign in to manage appointments and availability.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-charcoal/60"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-lg border border-linen bg-cream px-3 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-sage-dark"
              placeholder="owner@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-charcoal/60"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-lg border border-linen bg-cream px-3 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-sage-dark"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting || !email || !password}
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}
