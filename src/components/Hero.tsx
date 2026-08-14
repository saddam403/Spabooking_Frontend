import Image from 'next/image';
import Link from 'next/link';
import BookNowButton from '@/components/BookNowButton';

export default function Hero() {
  return (
    <section className="relative flex min-h-[82vh] items-center overflow-hidden">
      {/* Background photograph with a soft dark wash for text contrast */}
      <Image
        src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&q=80&auto=format&fit=crop"
        alt="A serene spa treatment room with soft towels and candles"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/45 to-charcoal/20" />

      <div className="container-content relative py-24">
        <div className="max-w-xl animate-fade-up">
          <p className="eyebrow !text-sand">Savannah&apos;s boutique day spa</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-cream sm:text-5xl lg:text-6xl">
            Slow down.
            <br />
            Breathe deeper.
            <br />
            <span className="italic text-sage-light">Glow brighter.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-cream/85 sm:text-lg">
            Massage, skincare, hair, and nails under one candlelit roof —
            crafted around you, in the heart of historic Savannah.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <BookNowButton className="btn-primary">
              Book an Appointment
            </BookNowButton>
            <Link
              href="/services"
              className="btn-secondary !border-cream/70 !text-cream hover:!bg-cream hover:!text-sage-deep"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
