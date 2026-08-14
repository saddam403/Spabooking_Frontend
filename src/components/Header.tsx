'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { business } from '@/config/business';
import BookNowButton from '@/components/BookNowButton';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/find-booking', label: 'Find booking' },
  { href: '/#visit', label: 'Visit Us' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Anchor links ('/#visit') never match a pathname, which is intended.
  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-40 border-b border-linen/70 bg-cream/90 backdrop-blur">
      <div className="container-content flex h-16 items-center justify-between sm:h-20">
        {/* Wordmark */}
        <Link href="/" className="group leading-tight" onClick={() => setMenuOpen(false)}>
          <span className="block font-serif text-xl tracking-wide text-sage-deep sm:text-2xl">
            {business.name}
          </span>
          <span className="block text-[10px] uppercase tracking-[0.3em] text-bronze sm:text-[11px]">
            {business.tagline}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide transition-colors hover:text-sage-deep ${
                isActive(link.href) ? 'font-semibold text-sage-deep' : 'text-charcoal/80'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <BookNowButton className="btn-primary !px-5 !py-2.5">
            Book Now
          </BookNowButton>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-sage-deep md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-linen bg-cream md:hidden"
        >
          <div className="container-content flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-3 text-base text-charcoal/90 transition-colors hover:bg-sand"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <BookNowButton
              className="btn-primary mt-2 w-full"
              onClick={() => setMenuOpen(false)}
            >
              Book Now
            </BookNowButton>
          </div>
        </nav>
      )}
    </header>
  );
}
