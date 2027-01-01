// =============================================================================
//  HOUSE CONFIGURATION — EDIT THIS FILE
// -----------------------------------------------------------------------------
//  Everything the owner needs to change lives here:
//    • House name, description and details
//    • Price per night and any extra fees  (currently PLACEHOLDER values)
//    • Photos (drop real files in /public/images and point to them here)
//    • Exact location text + map link
//    • Contact numbers and the MoMo / Orange Money numbers to pay into
//  No other file needs to be touched for day-to-day changes.
// =============================================================================

export const house = {
  name: "Manny's White House",
  tagline: 'A cosy, fully self-contained home in Upstation, Bamenda',

  // Short pitch shown in the hero section.
  shortDescription:
    'Your own private self-contained house — one lock, one key, the whole place is yours. ' +
    'Quiet, secure and walking distance to Upstation, Bamenda.',

  // Longer description shown in the "About" section. Each string is a paragraph.
  description: [
    "Manny's White House is a single self-contained house in the Upstation " +
      'neighbourhood of Bamenda, in Cameroon\u2019s North-West Region. The entire ' +
      'house is yours for the length of your stay \u2014 no shared rooms, no other guests.',
    'It is a great base whether you are visiting family, in town for work, or ' +
      'just need a comfortable, independent place to rest. Everything you need for ' +
      'a self-contained stay is on site.',
  ],

  details: {
    type: 'Entire self-contained house',
    guests: 10, // maximum number of guests
    bedrooms: 5,
    beds: 5,
    ensuite: true, // every bedroom has its own en-suite bathroom
    bathrooms: 5, // en-suite bathrooms (one per bedroom)
    extraToilets: 3, // additional guest toilets, on top of the en-suite baths
    livingRooms: 2,
    gym: 1,
  },

  // ---------------------------------------------------------------------------
  //  PRICING
  //  Currency is Central African CFA franc (XAF), shown as "FCFA".
  //  Set `pricePerNight` to null to hide prices and show "Price on request".
  // ---------------------------------------------------------------------------
  pricing: {
    currency: 'FCFA',
    pricePerNight: 50000, // nightly rate for the whole house
    cleaningFee: 5000, // one-off fee per stay (set 0 to remove)
    cautionDeposit: 0, // optional refundable deposit (set 0 to remove)
    minNights: 1,
  },

  // ---------------------------------------------------------------------------
  //  BLOCKED / BOOKED DATES  —  shown as unavailable on the calendar.
  //  There is no backend yet, so the owner marks already-booked periods here by
  //  hand. Dates are plain "YYYY-MM-DD" strings; each range is INCLUSIVE of both
  //  ends, so { from: '2027-01-05', to: '2027-01-09' } blocks 5–9 January.
  //  Remove a range once those dates free up. (A real database replaces this
  //  later.) The sample dates below just show the calendar marking days booked.
  // ---------------------------------------------------------------------------
  blockedDates: [
    { from: '2027-01-05', to: '2027-01-09' },
    { from: '2027-01-18', to: '2027-01-20' },
    { from: '2027-02-02', to: '2027-02-06' },
  ],

  amenities: [
    { icon: 'wifi', label: 'Wi-Fi / internet' },
    { icon: 'water', label: 'Running water' },
    { icon: 'power', label: 'Electricity' },
    { icon: 'kitchen', label: 'Private kitchen' },
    { icon: 'bath', label: 'En-suite bathrooms + extra toilets' },
    { icon: 'bed', label: 'Furnished bedrooms' },
    { icon: 'parking', label: 'Parking space' },
    { icon: 'security', label: 'Secure compound' },
    { icon: 'tv', label: 'Television' },
    { icon: 'backup', label: 'Backup power / generator' },
  ],

  // ---------------------------------------------------------------------------
  //  HERO CAROUSEL  —  the sliding photos at the very top of the home page.
  //  These show ONLY in the hero, NOT in the Photos gallery below. They appear
  //  after the main hero image (the first `images` entry), in the order listed
  //  here. Drop files in /public/images/ and list them here to add more.
  // ---------------------------------------------------------------------------
  heroImages: [
    { id: 'h1', src: '/images/aerial-1.jpg', alt: 'Aerial view of the house roof with solar panels and a rooftop terrace', caption: 'From above' },
    { id: 'h2', src: '/images/aerial-2.jpg', alt: 'Aerial view of the white house and its balconies', caption: 'The whole house' },
    { id: 'h3', src: '/images/aerial-3.jpg', alt: 'Aerial view of the house with the surrounding farmland', caption: 'Hilltop setting' },
    { id: 'h4', src: '/images/aerial-4.jpg', alt: 'Aerial view of the front of the house and its paved driveway', caption: 'Front & driveway' },
  ],

  // ---------------------------------------------------------------------------
  //  PHOTOS  —  real photos live in /public/images/.
  //  The FIRST image is used as the big hero photo (and leads the hero
  //  carousel), and the whole list is the gallery (tap-to-enlarge). To
  //  add/replace one: drop the file in /public/images/ and point `src` at it
  //  (e.g. '/images/kitchen.jpg'). Set a `src` back to null to show a
  //  "photo coming soon" placeholder tile.
  // ---------------------------------------------------------------------------
  images: [
    { id: 1, src: '/images/front-exterior.jpg', alt: 'Front of the house lit up at night', caption: 'Front view' },
    { id: 2, src: '/images/living-room.jpg', alt: 'Living room with upholstered sofas', caption: 'Living room' },
    { id: 3, src: '/images/bedroom-1.jpg', alt: 'Bedroom with a carved wooden bed', caption: 'Bedroom' },
    { id: 4, src: '/images/bedroom-2.jpg', alt: 'Bedroom with a red bed and blue curtains', caption: 'Bedroom' },
    { id: 5, src: '/images/bedroom-3.jpg', alt: 'Bedroom with a blue upholstered headboard', caption: 'Bedroom' },
    { id: 6, src: '/images/bathroom-1.jpg', alt: 'Bathroom with toilet and washbasin', caption: 'Bathroom' },
    { id: 7, src: '/images/bathroom-2.jpg', alt: 'Bathroom with a jacuzzi bathtub', caption: 'Bathroom' },
    { id: 8, src: '/images/sitting-room.jpg', alt: 'A second sitting area', caption: 'Sitting area' },
    { id: 9, src: '/images/landing.jpg', alt: 'Upstairs landing with a glass railing', caption: 'Upstairs landing' },
    { id: 10, src: '/images/compound.jpg', alt: 'The paved compound and gate at night', caption: 'The compound' },
    { id: 11, src: '/images/fitness.jpg', alt: 'Fitness corner with an exercise bike and weights', caption: 'Fitness corner' },
    { id: 12, src: '/images/view.jpg', alt: 'The view over Bamenda from the property', caption: 'The view' },
  ],

  location: {
    // ⚠️ Exact location to be confirmed later.
    area: 'Upstation, Bamenda',
    region: 'North-West Region, Cameroon',
    note: 'Exact address and directions are shared with guests after booking.',
    // Paste a Google Maps link here when ready (optional).
    mapUrl: '',
    // Photo shown in the Location section (set to null to hide it).
    image: '/images/view.jpg',
    imageCaption: 'The view over Bamenda from the property',
  },

  contact: {
    phone: '+237 6XX XX XX XX', // ⚠️ placeholder
    whatsapp: '+2376XXXXXXXX', // ⚠️ placeholder (digits only, no spaces)
    email: 'hello@example.com', // ⚠️ placeholder
  },

  // ---------------------------------------------------------------------------
  //  PAYMENT  —  which methods are offered and the numbers to pay into.
  //  Toggle any method off with `enabled: false`.
  // ---------------------------------------------------------------------------
  payment: {
    cash: {
      enabled: true,
      label: 'Cash on arrival',
    },
    mtnMomo: {
      enabled: true,
      label: 'MTN Mobile Money (MoMo)',
      payNumber: '+237 6XX XX XX XX', // ⚠️ placeholder MoMo number to pay into
      accountName: "Manny's White House", // ⚠️ placeholder
      ussd: '*126#',
    },
    orangeMoney: {
      enabled: true,
      label: 'Orange Money',
      payNumber: '+237 6XX XX XX XX', // ⚠️ placeholder Orange Money number
      accountName: "Manny's White House", // ⚠️ placeholder
      ussd: '#150#',
    },
  },
}

export default house
