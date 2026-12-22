/**
 * Facts about the business. Every number or claim on the page that is not in
 * src/data/tours.ts (and flagged `sample: true` there) must come from here.
 * Source: the facts table in the Root Labs brief of 2026-12-19; the Google rating as
 * updated by Root Labs on 2026-12-22. Not re-checked against the live site or the
 * Google profile.
 */
export const facts = {
  name: 'Black Hills Adventure Tours',
  founded: 2005,
  founder: 'Carrie Gerlach',
  address: {
    street: '550 Berry Blvd',
    city: 'Rapid City',
    region: 'SD',
    postalCode: '57702',
    country: 'US',
  },
  phone: { display: '(605) 209-7817', tel: '+16052097817' },
  email: 'carrie@blackhillsadventuretours.com',
  guides: {
    count: '20+',
    certifications: 'CPR and Wilderness First Aid certified',
    permit: 'National Forest Service permit to guide',
  },
  awards: [
    '2025 Elevate Rapid City Small Business of the Year',
    '2024 Best of the Black Hills (Transportation)',
    'Tripadvisor Certificate of Excellence 2022 and 2024',
  ],
  google: { rating: '4.9', reviews: 143, checked: 'Dec 2026' },
  included: ['Hotel or campground pick-up in the Rapid City area', 'bottled water', 'light snacks', 'equipment', 'park fees'],
  groupRules: { minimum: 2, tax: '6%', gratuities: 'not included' },
} as const;
