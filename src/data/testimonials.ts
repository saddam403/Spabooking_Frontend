export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'The hot stone massage was the best I have had anywhere — and I have tried spas in three states. The whole space feels like an exhale.',
    name: 'Rachel M.',
    detail: 'Hot Stone Massage',
  },
  {
    quote:
      'I booked a balayage before my sister’s wedding and got compliments all weekend. My stylist listened, explained everything, and nailed the color.',
    name: 'Danielle K.',
    detail: 'Balayage & Tone',
  },
  {
    quote:
      'My husband and I do the couples massage every anniversary. Booking is easy, they always remember us, and we leave floating.',
    name: 'Priya & James T.',
    detail: 'Couples Retreat Massage',
  },
  {
    quote:
      'The HydraGlow facial cleared up my skin before graduation photos. Zero pressure to buy products, just honest advice.',
    name: 'Morgan S.',
    detail: 'HydraGlow Facial',
  },
];
