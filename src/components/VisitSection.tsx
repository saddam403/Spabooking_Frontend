import SectionHeading from '@/components/SectionHeading';
import ContactForm from '@/components/ContactForm';
import { business } from '@/config/business';

export default function VisitSection() {
  const mapQuery = encodeURIComponent(business.address.full);

  return (
    <section id="visit" className="scroll-mt-24 bg-sand py-20 sm:py-24">
      <div className="container-content">
        <SectionHeading
          eyebrow="Visit Us"
          title="Hours, location & contact"
          description="Walk-ins are welcome when the schedule allows, but we recommend booking ahead — evenings and weekends fill quickly."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Left column: hours + contact details + map */}
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-linen">
              <h3 className="font-serif text-xl text-sage-deep">Opening Hours</h3>
              <ul className="mt-4 divide-y divide-linen text-sm">
                {business.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4 py-3">
                    <span className="text-charcoal/80">{h.days}</span>
                    <span className="font-medium text-sage-deep">
                      {h.open} – {h.close}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-bronze">
                    Address
                  </p>
                  <address className="mt-1 text-sm not-italic leading-relaxed text-charcoal/80">
                    {business.address.street}
                    <br />
                    {business.address.city}, {business.address.state}{' '}
                    {business.address.zip}
                  </address>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-bronze">
                    Contact
                  </p>
                  <p className="mt-1 text-sm leading-relaxed">
                    <a href={business.phoneHref} className="text-sage-deep hover:underline">
                      {business.phone}
                    </a>
                    <br />
                    <a href={`mailto:${business.email}`} className="text-sage-deep hover:underline">
                      {business.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-linen">
              <iframe
                title={`Map showing the location of ${business.name}`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right column: contact form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
