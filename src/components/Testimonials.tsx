import SectionHeading from '@/components/SectionHeading';
import { testimonials } from '@/data/testimonials';

export default function Testimonials() {
  return (
    <section className="bg-sand py-20 sm:py-24">
      <div className="container-content">
        <SectionHeading
          eyebrow="Kind Words"
          title="Loved by our Savannah neighbors"
          description="Real feedback from real guests — the kind of word of mouth we work for every single day."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-2xl bg-white p-7 shadow-sm ring-1 ring-linen"
            >
              <div aria-hidden="true" className="text-bronze">
                {'★★★★★'}
              </div>
              <blockquote className="mt-4 text-base leading-relaxed text-charcoal/85">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <span className="font-semibold text-sage-deep">{t.name}</span>
                <span className="block text-sm text-charcoal/60">{t.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
