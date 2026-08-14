import Link from 'next/link';
import { business } from '@/config/business';

export default function Footer() {
  return (
    <footer className="bg-sage-deep text-cream">
      <div className="container-content grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <p className="font-serif text-2xl">{business.name}</p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-sage-light">
            {business.tagline}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/80">
            A calm corner of Savannah for massage, skincare, hair, and nails —
            serving our neighbors since {business.founded}.
          </p>
        </div>

        {/* Explore */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage-light">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-cream/85">
            <li><Link className="hover:text-cream" href="/">Home</Link></li>
            <li><Link className="hover:text-cream" href="/services">Services &amp; Pricing</Link></li>
            <li><Link className="hover:text-cream" href="/about">About Us</Link></li>
            <li><Link className="hover:text-cream" href="/#visit">Hours &amp; Location</Link></li>
          </ul>
        </div>

        {/* Visit */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage-light">
            Visit
          </p>
          <address className="mt-4 text-sm not-italic leading-relaxed text-cream/85">
            {business.address.street}
            <br />
            {business.address.city}, {business.address.state} {business.address.zip}
          </address>
          <p className="mt-3 text-sm">
            <a className="hover:text-cream" href={business.phoneHref}>{business.phone}</a>
            <br />
            <a className="hover:text-cream" href={`mailto:${business.email}`}>{business.email}</a>
          </p>
        </div>

        {/* Hours */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage-light">
            Hours
          </p>
          <ul className="mt-4 space-y-2 text-sm text-cream/85">
            {business.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="whitespace-nowrap">{h.open} – {h.close}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="container-content flex flex-col items-center justify-between gap-3 py-5 text-xs text-cream/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {business.legalName}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a
              href={business.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream"
            >
              Instagram
            </a>
            <a
              href={business.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
