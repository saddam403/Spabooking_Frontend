import type { Metadata } from 'next';
import Image from 'next/image';
import SectionHeading from '@/components/SectionHeading';
import { business } from '@/config/business';

export const metadata: Metadata = {
  title: 'About Us',
  description: `The story of ${business.name} — a family-founded day spa serving Savannah, GA since ${business.founded}, and the team behind it.`,
  alternates: { canonical: '/about' },
  openGraph: {
    title: `About Us | ${business.name}`,
    description: `A family-founded day spa serving Savannah since ${business.founded}.`,
  },
};

const values = [
  {
    title: 'Unhurried by design',
    text: 'We book fewer appointments per day than most spas so no guest ever feels like a number in a queue.',
  },
  {
    title: 'Clean, always',
    text: 'Hospital-grade sanitation between every guest — tools, tables, and linens. Non-negotiable since day one.',
  },
  {
    title: 'Honest recommendations',
    text: 'Our team is salaried, not commissioned. You will never be upsold a product or treatment you do not need.',
  },
  {
    title: 'Rooted in Savannah',
    text: 'We source candles, teas, and botanicals from Georgia makers and hire from local beauty programs.',
  },
];

const team = [
  {
    name: 'Elena Whitfield',
    role: 'Founder & Lead Esthetician',
    bio: 'Elena opened Willow & Sage after a decade in Atlanta med-spas, trading volume for calm. She still sees facial clients three days a week.',
    image:
      'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=80&auto=format&fit=crop',
  },
  {
    name: 'Marcus Reed',
    role: 'Lead Massage Therapist',
    bio: 'Licensed for 12 years with advanced training in deep tissue and sports recovery. Marathoners ask for Marcus by name.',
    image:
      'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=600&q=80&auto=format&fit=crop',
  },
  {
    name: 'Sofia Alvarez',
    role: 'Salon Director',
    bio: 'A balayage specialist trained in New York, Sofia leads our hair studio and mentors two apprentice stylists each year.',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80&auto=format&fit=crop',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-sand py-20 sm:py-24">
        <div className="container-content grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Our Story</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-sage-deep sm:text-5xl">
              A slower kind of beauty, since {business.founded}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-charcoal/75">
              {business.name} began in {business.founded} with three treatment
              rooms, one very determined founder, and a simple belief: self-care
              should not feel like an assembly line. What started as a small
              skincare studio on Magnolia Avenue has grown into a full day spa
              and beauty lounge — but the promise is unchanged. You arrive, the
              noise stays outside, and the hour is entirely yours.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/75">
              Today our team of licensed therapists, estheticians, and stylists
              welcomes hundreds of guests each month — first-timers, regulars
              who have been with us from the start, and visitors exploring
              historic Savannah looking for a quiet hour off their feet.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=900&q=80&auto=format&fit=crop"
              alt="The calm interior of the Willow & Sage relaxation lounge"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-24">
        <div className="container-content">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Four promises we make to every guest"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-linen"
              >
                <span className="font-serif text-3xl text-sage-light">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-serif text-xl text-sage-deep">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-sand py-20 sm:py-24">
        <div className="container-content">
          <SectionHeading
            eyebrow="Meet the Team"
            title="The hands (and hearts) behind your visit"
            description="Every member of our team is Georgia-licensed and continues training every year — because techniques evolve, and so do we."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-linen"
              >
                <div className="relative h-72">
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}, ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-sage-deep">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-bronze">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="container-content">
          <h2 className="font-serif text-3xl text-sage-deep sm:text-4xl">
            Come see us in person
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-charcoal/70 sm:text-base">
            We&apos;re on Magnolia Avenue, a short walk from Forsyth Park. Stop
            by for a tour, or call ahead and we&apos;ll have your tea waiting.
          </p>
          <a href={business.phoneHref} className="btn-primary mt-8">
            Call {business.phone}
          </a>
        </div>
      </section>
    </>
  );
}
