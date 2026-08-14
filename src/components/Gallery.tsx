import Image from 'next/image';
import SectionHeading from '@/components/SectionHeading';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80&auto=format&fit=crop',
    alt: 'Guest enjoying a relaxing shoulder massage',
  },
  {
    src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80&auto=format&fit=crop',
    alt: 'Fresh manicure in a soft neutral shade',
  },
  {
    src: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&q=80&auto=format&fit=crop',
    alt: 'Warm stones arranged for a hot stone massage',
  },
  {
    src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80&auto=format&fit=crop',
    alt: 'Stylist finishing a blowout in the hair studio',
  },
  {
    src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80&auto=format&fit=crop',
    alt: 'Guest receiving a hydrating facial treatment',
  },
  {
    src: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?w=800&q=80&auto=format&fit=crop',
    alt: 'Candles and eucalyptus in the relaxation lounge',
  },
];

export default function Gallery() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-content">
        <SectionHeading
          eyebrow="Inside the Spa"
          title="A quiet, candlelit escape"
          description="Take a peek at our treatment rooms, hair studio, and relaxation lounge before your first visit."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {galleryImages.map((image) => (
            <div
              key={image.src}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
