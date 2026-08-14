import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { categories, categoryStartingPrice } from '@/data/services';

export default function ServicesPreview() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-content">
        <SectionHeading
          eyebrow="Our Services"
          title="Everything you need to feel like yourself again"
          description="Six studios, one calm address. Every treatment begins with a short consultation so your visit fits you — not the other way around."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/services#${category.id}`}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-linen transition-shadow hover:shadow-md"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.label}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-xl text-sage-deep">
                    {category.label}
                  </h3>
                  <span className="whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-bronze">
                    from ${categoryStartingPrice(category.id)}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {category.blurb}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-sage-dark transition-colors group-hover:text-sage-deep">
                  View menu →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
