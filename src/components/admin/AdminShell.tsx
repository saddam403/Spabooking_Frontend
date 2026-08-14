'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { useAdmin } from './AdminContext';
import LoginForm from './LoginForm';

/**
 * Auth gate + chrome for every /admin page: top bar with the signed-in
 * user and logout, tab navigation, and a persistent banner for the
 * read-only demo role.
 */

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/appointments', label: 'Appointments' },
  { href: '/admin/slots', label: 'Slots' },
];

export default function AdminShell({ children }: { children: ReactNode }) {
  const { ready, token, user, isDemo, logout } = useAdmin();
  const pathname = usePathname();

  // Cookie not checked yet — render nothing to avoid a login-form flash.
  if (!ready) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-sage-light border-t-sage-deep"
          aria-label="Loading"
        />
      </div>
    );
  }

  if (!token) {
    return <LoginForm />;
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-linen bg-white">
        <div className="container-content flex items-center justify-between py-4">
          <div>
            <p className="eyebrow">Willow &amp; Sage</p>
            <h1 className="font-serif text-xl text-charcoal">Admin dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-charcoal">
                {user?.name ?? user?.email}
              </p>
              <p className="text-xs capitalize text-charcoal/50">{user?.role}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-linen px-4 py-2 text-xs font-semibold text-charcoal/70 transition-colors hover:border-sage-dark hover:text-sage-deep"
            >
              Log out
            </button>
          </div>
        </div>

        <nav className="container-content flex gap-1 pb-2" aria-label="Admin">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-sage-dark text-cream'
                    : 'text-charcoal/60 hover:bg-sand hover:text-charcoal'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {isDemo && (
        <div className="border-b border-bronze/30 bg-bronze/10">
          <div className="container-content py-2 text-sm text-bronze">
            <strong>Demo account</strong> — you can explore everything, but
            changes are disabled.
          </div>
        </div>
      )}

      <main className="container-content py-8">{children}</main>
    </div>
  );
}
