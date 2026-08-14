import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import ServicesPreview from '@/components/ServicesPreview';
import Testimonials from '@/components/Testimonials';
import Gallery from '@/components/Gallery';
import VisitSection from '@/components/VisitSection';
import { business } from '@/config/business';

export const metadata: Metadata = {
  title: `${business.name} — ${business.tagline} | Savannah, GA`,
  description: business.description,
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Welcome strip */}
      <section className="border-b border-linen bg-cream py-14">
        <div className="container-content grid items-center gap-6 text-center sm:grid-cols-3">
          {[
            {
              title: 'Licensed Experts',
              text: 'Georgia-licensed therapists, estheticians, and stylists.',
            },
            {
              title: 'Clean & Calm',
              text: 'Hospital-grade sanitation in a candlelit, quiet space.',
            },
            {
              title: 'Easy Booking',
              text: 'Book in the chat widget anytime — or call us if you prefer the phone.',
            },
          ].map((item) => (
            <div key={item.title}>
              <h2 className="font-serif text-lg text-sage-deep">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ServicesPreview />
      <Testimonials />
      <Gallery />

      {/* Booking CTA band */}
      <section className="bg-sage-deep py-16 text-center">
        <div className="container-content">
          <h2 className="font-serif text-3xl text-cream sm:text-4xl">
            Ready for a little time to yourself?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-cream/80 sm:text-base">
            Open the chat bubble to book online with our receptionist, or call
            us — same-week openings are often available on weekday mornings.
          </p>
          <a
            href={business.phoneHref}
            className="btn-primary mt-8 !bg-cream !text-sage-deep hover:!bg-sand"
          >
            Call {business.phone}
          </a>
        </div>
      </section>

      <VisitSection />
    </>
  );
}
