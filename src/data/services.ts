/**
 * Service catalog for the marketing site.
 *
 * In Phase 2 this data moves to MongoDB (Service model) and is seeded from a
 * script; the shapes here intentionally mirror the planned schema so the
 * pages can later fetch from the API with minimal changes.
 */

export interface Service {
  id: string;
  name: string;
  description: string;
  /** Duration in minutes. */
  duration: number;
  /** Price in USD. */
  price: number;
  category: ServiceCategory;
  popular?: boolean;
}

export type ServiceCategory =
  | 'massage'
  | 'facial'
  | 'hair'
  | 'nails'
  | 'body'
  | 'waxing';

export interface CategoryInfo {
  id: ServiceCategory;
  label: string;
  blurb: string;
  image: string;
}

export const categories: CategoryInfo[] = [
  {
    id: 'massage',
    label: 'Massage Therapy',
    blurb: 'Licensed therapists easing tension from head to toe.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'facial',
    label: 'Facials & Skincare',
    blurb: 'Results-driven treatments for every skin type.',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'hair',
    label: 'Hair Studio',
    blurb: 'Cuts, color, and styling in our sunlit salon.',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'nails',
    label: 'Nail Care',
    blurb: 'Meticulous manicures and pedicures, classic to gel.',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'body',
    label: 'Body Treatments',
    blurb: 'Scrubs and wraps that leave skin glowing.',
    image:
      'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 'waxing',
    label: 'Waxing & Brows',
    blurb: 'Gentle, precise hair removal and brow shaping.',
    image:
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&q=80&auto=format&fit=crop',
  },
];

export const services: Service[] = [
  // ── Massage Therapy ────────────────────────────────────────────────
  {
    id: 'swedish-60',
    name: 'Signature Swedish Massage',
    description:
      'Long, flowing strokes with warm botanical oils to melt away everyday stress and improve circulation.',
    duration: 60,
    price: 95,
    category: 'massage',
    popular: true,
  },
  {
    id: 'deep-tissue-60',
    name: 'Deep Tissue Massage',
    description:
      'Focused, firm-pressure work on chronic knots and tight muscle groups. Ideal after workouts or long weeks.',
    duration: 60,
    price: 110,
    category: 'massage',
  },
  {
    id: 'hot-stone-75',
    name: 'Hot Stone Massage',
    description:
      'Heated basalt stones paired with Swedish techniques for deep warmth and total-body relaxation.',
    duration: 75,
    price: 135,
    category: 'massage',
  },
  {
    id: 'prenatal-60',
    name: 'Prenatal Massage',
    description:
      'Side-lying comfort massage tailored to expecting mothers (second and third trimester), with cushioned support.',
    duration: 60,
    price: 105,
    category: 'massage',
  },
  {
    id: 'couples-60',
    name: 'Couples Retreat Massage',
    description:
      'Side-by-side Swedish massages in our double suite, finished with herbal tea for two.',
    duration: 60,
    price: 210,
    category: 'massage',
  },

  // ── Facials & Skincare ─────────────────────────────────────────────
  {
    id: 'classic-facial-50',
    name: 'Willow Classic Facial',
    description:
      'Deep cleanse, gentle exfoliation, custom mask, and hydration — our essential reset for all skin types.',
    duration: 50,
    price: 90,
    category: 'facial',
    popular: true,
  },
  {
    id: 'hydrafacial-60',
    name: 'HydraGlow Facial',
    description:
      'Vortex cleansing and serum infusion for instant plumpness and glow. No downtime, event-ready skin.',
    duration: 60,
    price: 165,
    category: 'facial',
  },
  {
    id: 'anti-aging-75',
    name: 'Sage Renewal Anti-Aging Facial',
    description:
      'Peptide-rich treatment with lifting massage and LED light therapy to soften fine lines.',
    duration: 75,
    price: 150,
    category: 'facial',
  },
  {
    id: 'gentlemens-facial-50',
    name: "Gentlemen's Facial",
    description:
      'Deep-cleansing facial designed for beard-friendly skin, with calming post-shave hydration.',
    duration: 50,
    price: 85,
    category: 'facial',
  },

  // ── Hair Studio ────────────────────────────────────────────────────
  {
    id: 'womens-cut',
    name: "Women's Cut & Style",
    description:
      'Consultation, precision cut, and blowout finish with our stylist team.',
    duration: 60,
    price: 75,
    category: 'hair',
  },
  {
    id: 'mens-cut',
    name: "Men's Cut & Style",
    description: 'Tailored cut with hot-towel neck shave and styling.',
    duration: 45,
    price: 45,
    category: 'hair',
  },
  {
    id: 'single-color',
    name: 'Single-Process Color',
    description:
      'Full root-to-end color with gloss finish and blowout. Includes strand test.',
    duration: 120,
    price: 130,
    category: 'hair',
  },
  {
    id: 'balayage',
    name: 'Balayage & Tone',
    description:
      'Hand-painted dimensional highlights with custom toner for a sun-kissed, low-maintenance grow-out.',
    duration: 180,
    price: 220,
    category: 'hair',
    popular: true,
  },
  {
    id: 'blowout',
    name: 'Signature Blowout',
    description: 'Shampoo, scalp massage, and a bouncy, long-lasting blowout.',
    duration: 45,
    price: 55,
    category: 'hair',
  },

  // ── Nail Care ──────────────────────────────────────────────────────
  {
    id: 'classic-mani',
    name: 'Classic Manicure',
    description:
      'Shaping, cuticle care, hand massage, and polish in the shade of your choice.',
    duration: 30,
    price: 35,
    category: 'nails',
  },
  {
    id: 'gel-mani',
    name: 'Gel Manicure',
    description:
      'Chip-resistant gel color cured to a glossy finish that lasts up to three weeks.',
    duration: 45,
    price: 55,
    category: 'nails',
    popular: true,
  },
  {
    id: 'spa-pedi',
    name: 'Spa Pedicure',
    description:
      'Warm soak, sugar scrub, callus care, extended foot massage, and polish.',
    duration: 60,
    price: 65,
    category: 'nails',
  },
  {
    id: 'mani-pedi-combo',
    name: 'Mani-Pedi Retreat',
    description:
      'Our classic manicure and spa pedicure booked together, with complimentary herbal tea.',
    duration: 90,
    price: 90,
    category: 'nails',
  },

  // ── Body Treatments ────────────────────────────────────────────────
  {
    id: 'sugar-scrub-45',
    name: 'Brown Sugar Body Polish',
    description:
      'Full-body exfoliation with warm brown sugar and sweet almond oil, finished with hydrating body milk.',
    duration: 45,
    price: 85,
    category: 'body',
  },
  {
    id: 'detox-wrap-60',
    name: 'Detoxifying Seaweed Wrap',
    description:
      'Mineral-rich seaweed cocoon to draw out impurities, paired with a scalp massage while you rest.',
    duration: 60,
    price: 115,
    category: 'body',
  },

  // ── Waxing & Brows ─────────────────────────────────────────────────
  {
    id: 'brow-shape',
    name: 'Brow Shaping & Tint',
    description:
      'Precision wax shaping with optional vegetable-based tint for fuller-looking brows.',
    duration: 30,
    price: 40,
    category: 'waxing',
  },
  {
    id: 'lip-chin-wax',
    name: 'Lip or Chin Wax',
    description: 'Quick, gentle facial waxing with post-wax calming serum.',
    duration: 15,
    price: 18,
    category: 'waxing',
  },
  {
    id: 'full-leg-wax',
    name: 'Full Leg Wax',
    description: 'Smooth results for up to four weeks, using low-temperature hard wax.',
    duration: 45,
    price: 70,
    category: 'waxing',
  },
];

/** Lowest price in a category — used for "from $X" labels on preview cards. */
export function categoryStartingPrice(category: ServiceCategory): number {
  return Math.min(
    ...services.filter((s) => s.category === category).map((s) => s.price)
  );
}
