import type { Metadata } from 'next';
import Image from 'next/image';
import SectionHeading from '@/components/SectionHeading';
import { business } from '@/config/business';
import { categories, services, type Service } from '@/data/services';

export const metadata: Metadata = {
  title: 'Services & Pricing',
  description: `Full service menu at ${business.name} in Savannah, GA — massage therapy, facials, hair, nails, body treatments, and waxing, with transparent pricing.`,
  alternates: { canonical: '/services' },
  openGraph: {
    title: `Services & Pricing | ${business.name}`,
    description: `Massage, facials, hair, nails, body treatments, and waxing in Savannah, GA.`,
  },
};

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} hr` : `${hours} hr ${rest} min`;
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="relative flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-linen">
      {service.popular && (
        <span className="absolute -top-3 right-5 rounded-full bg-bronze px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
          Guest Favorite
        </span>
      )}
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-lg text-sage-deep">{service.name}</h3>
        <span className="whitespace-nowrap font-serif text-lg text-bronze">
          ${service.price}
        </span>
      </div>
      <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-charcoal/50">
        {formatDuration(service.duration)}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
        {service.description}
      </p>
    </article>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden bg-sage-deep py-20 sm:py-24">
        <Image
          src="https://images.unsplash.com/photo-1583416750470-965b2707b355?w=1920&q=80&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="container-content relative text-center">
          <p className="eyebrow !text-sand">Service Menu</p>
          <h1 className="mt-3 font-serif text-4xl text-cream sm:text-5xl">
            Treatments & Pricing
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/85 sm:text-base">
            Every service includes a brief consultation, our signature herbal
            tea, and zero rush. Prices listed before gratuity; gift cards are
            available for every treatment.
          </p>
        </div>
      </section>

      {/* Category quick-nav */}
      <nav
        aria-label="Service categories"
        className="sticky top-16 z-30 border-b border-linen bg-cream/95 backdrop-blur sm:top-20"
      >
        <div className="container-content flex gap-2 overflow-x-auto py-3">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="whitespace-nowrap rounded-full border border-linen bg-white px-4 py-1.5 text-xs font-medium text-charcoal/75 transition-colors hover:border-sage hover:text-sage-deep"
            >
              {category.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Category sections */}
      <div className="py-16 sm:py-20">
        <div className="container-content flex flex-col gap-16 sm:gap-20">
          {categories.map((category) => {
            const categoryServices = services.filter(
              (s) => s.category === category.id
            );
            return (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-heading`}
                className="scroll-mt-36"
              >
                <div className="grid items-start gap-8 lg:grid-cols-[280px_1fr]">
                  <div className="lg:sticky lg:top-40">
                    <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
                      <Image
                        src={category.image}
                        alt={category.label}
                        fill
                        sizes="280px"
                        className="object-cover"
                      />
                    </div>
                    <h2
                      id={`${category.id}-heading`}
                      className="mt-0 font-serif text-2xl text-sage-deep lg:mt-5"
                    >
                      {category.label}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                      {category.blurb}
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {categoryServices.map((service) => (
                      <ServiceCard key={service.id} service={service} />
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Booking CTA */}
      <section className="bg-sand py-16">
        <div className="container-content text-center">
          <SectionHeading
            eyebrow="Ready when you are"
            title="Not sure which treatment fits?"
            description="Call us and our front desk will match you with the right service and therapist — no obligation, no rush."
          />
          <a href={business.phoneHref} className="btn-primary mt-8">
            Call {business.phone}
          </a>
        </div>
      </section>
    </>
  );
}
