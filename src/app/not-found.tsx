import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <div className="container-content text-center">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-3 font-serif text-4xl text-sage-deep sm:text-5xl">
          This page has drifted off to the relaxation lounge
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal/70 sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
          Let&apos;s get you back somewhere peaceful.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <Link href="/services" className="btn-secondary">
            Browse Services
          </Link>
        </div>
      </div>
    </section>
  );
}
