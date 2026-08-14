/**
 * Central business configuration.
 *
 * Everything client-specific (name, address, hours, contact, social links)
 * lives in this file so the template can be re-skinned for a new spa/salon
 * without touching page code. Colors live in tailwind.config.ts.
 */

export const business = {
  name: 'Willow & Sage',
  tagline: 'Day Spa & Beauty Lounge',
  legalName: 'Willow & Sage Day Spa LLC',
  description:
    'A boutique day spa and beauty lounge in historic Savannah, Georgia, offering massage therapy, facials, hair, nails, and body treatments in a calm, restorative setting.',

  address: {
    street: '1284 Magnolia Avenue',
    city: 'Savannah',
    state: 'GA',
    zip: '31401',
    full: '1284 Magnolia Avenue, Savannah, GA 31401',
  },

  phone: '(912) 555-0148',
  phoneHref: 'tel:+19125550148',
  email: 'hello@willowandsagespa.com',

  /** Production URL — update when the client's domain is connected. */
  siteUrl: 'https://willowandsagespa.com',

  /** Display order matters — rendered as-is in the hours section. */
  hours: [
    { days: 'Monday – Friday', open: '9:00 AM', close: '7:00 PM' },
    { days: 'Saturday', open: '9:00 AM', close: '5:00 PM' },
    { days: 'Sunday', open: '11:00 AM', close: '4:00 PM' },
  ],

  social: {
    instagram: 'https://instagram.com/willowandsagespa',
    facebook: 'https://facebook.com/willowandsagespa',
  },

  /** Founded year, used in the About page and footer copy. */
  founded: 2016,
} as const;

export type Business = typeof business;
