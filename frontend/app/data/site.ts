// All hotel content lives here. Sources: "Content for HANSA - A Premium Residence.docx",
// "Social Platforms.docx", the spa / Goldberg menus and facts listed on hansa.com.bd.
// Anything still waiting for the hotel to confirm is marked CONFIRM.

export const hotel = {
  name: 'HANSA',
  fullName: 'HANSA – A Premium Residence',
  owner: 'Unique Hotel & Resorts PLC',
  address: {
    line1: 'House 3 & 5, Road 10/A, Sector 9',
    line2: 'Uttara Model Town, Dhaka 1230',
    country: 'Bangladesh',
  },
  geo: { lat: 23.8791459, lng: 90.4002632 },
  mapUrl: 'https://maps.google.com/?q=23.8791459,90.4002632',
  mapEmbed: 'https://www.google.com/maps?q=23.8791459,90.4002632&z=16&output=embed',
  phones: {
    hotline: { label: '+880 2 5508 0501–12', href: 'tel:+880255080501' },
    frontDesk: { label: '+880 1708 800851', href: 'tel:+8801708800851' },
    reservations: { label: '+880 1730 793501', href: 'tel:+8801730793501' },
    dining: { label: '+880 1708 800755', href: 'tel:+8801708800755' },
    spa: { label: '+880 1708 800749', href: 'tel:+8801708800749' },
  },
  whatsapp: 'https://wa.me/8801708800740',
  email: 'info@hansa.com.bd',
  reservationEmail: 'reservation@hansa.com.bd',
  checkIn: '2:00 pm', // CONFIRM
  checkOut: '12:00 noon', // CONFIRM
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/hansaapremiumresidence' },
    { name: 'Instagram', href: 'https://www.instagram.com/hansaapremiumresidence/' },
    { name: 'X', href: 'https://x.com/HANSAResidence' },
    { name: 'YouTube', href: 'https://www.youtube.com/@hansa-apremiumresidence9985' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/hansa-a-premium-residence-82a42b17b' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@user2454188025010' },
  ],
  listings: [
    { name: 'Tripadvisor', href: 'https://www.tripadvisor.com/Hotel_Feature-g3350980-d13971044-zft1-Hansa_A_Premium_Residence.html' },
    { name: 'Booking.com', href: 'https://www.booking.com/hotel/bd/hansa-by-unique.html' },
  ],
}

export const nav = [
  { label: 'Rooms & Suites', to: '/rooms', image: 'room-royal-suite' },
  { label: 'Dining', to: '/dining', image: 'goldberg' },
  { label: 'HANSA Bar', to: '/dining/hansa-bar', image: 'bar-lounge' },
  { label: 'Spa & Wellness', to: '/wellness', image: 'pool-night' },
  { label: 'Meetings & Events', to: '/meetings-events', image: 'banquet-white' },
  { label: 'Offers', to: '/offers', image: 'offer-breakfast' },
  { label: 'Gallery', to: '/gallery', image: 'pool-loungers' },
  { label: 'About HANSA', to: '/about', image: 'building' },
  { label: 'Contact', to: '/contact', image: 'h-cafe' },
]

export const stats = [
  { value: 76, label: 'Rooms & suites' },
  { value: 12, label: 'Suites' },
  { value: 14, label: 'Floor spa, above Uttara', suffix: 'th' },
  { value: 10, label: 'Minutes from the airport', prefix: '<' },
]

export type Room = {
  slug: string
  name: string
  short: string
  size: number
  extra?: string
  bed: string
  guests: number
  rate: number
  view: string
  image: string
  gallery: string[]
  intro: string
  highlights: string[]
}

// Rack rates in USD as published on hansa.com.bd. Occupancy: CONFIRM with reservations.
export const rooms: Room[] = [
  {
    slug: 'studio-deluxe',
    name: 'Studio Deluxe',
    short: 'A calm, cleverly planned studio for the solo traveller.',
    size: 220,
    bed: 'King bed',
    guests: 2,
    rate: 220,
    view: 'City view',
    image: 'room-studio-deluxe',
    gallery: ['room-studio-deluxe', 'bath-vanity', 'room-minibar', 'bath-amenities'],
    intro:
      'Our Studio Deluxe makes every square foot count. A king bed dressed in crisp white linen faces a full-height window, with a writing desk, a 49" LED TV and a marble bathroom finished in warm timber.',
    highlights: ['King bed with feather pillows', '49" LED TV', 'Writing desk', 'Rain shower'],
  },
  {
    slug: 'executive-deluxe',
    name: 'Executive Deluxe',
    short: 'Room to work, room to breathe, a lounge chair by the window.',
    size: 250,
    bed: 'King bed',
    guests: 2,
    rate: 240,
    view: 'City view',
    image: 'room-executive-deluxe',
    gallery: ['room-executive-deluxe', 'room-desk', 'bath-shower', 'bath-toiletries'],
    intro:
      'Designed around the business traveller, the Executive Deluxe pairs a king bed with a proper work station, task lighting and fast complimentary Wi-Fi. Oversized windows bring in the morning light.',
    highlights: ['King bed', 'Executive work desk', 'Lounge seating', 'Walk-in shower'],
  },
  {
    slug: 'premium-deluxe',
    name: 'Premium Deluxe',
    short: 'More space, more light, and a window seat over Uttara.',
    size: 280,
    bed: 'King bed',
    guests: 2,
    rate: 280,
    view: 'City view',
    image: 'room-premium-deluxe',
    gallery: ['room-premium-deluxe', 'room-sofa', 'bath-vanity', 'room-minibar'],
    intro:
      'The Premium Deluxe opens up with a built-in window sofa, a generous desk and a herringbone timber headboard. Sunrise-to-sunset lighting lets you set the mood from the bedside.',
    highlights: ['King bed', 'Window sofa', 'Mood lighting', 'Minibar & coffee station'],
  },
  {
    slug: 'business-class',
    name: 'Business Class',
    short: 'A larger king room built for longer, more productive stays.',
    size: 300,
    bed: 'King bed',
    guests: 2,
    rate: 240,
    view: 'City view',
    image: 'room-business-class',
    gallery: ['room-business-class', 'room-desk', 'room-sofa', 'bath-shower'],
    intro:
      'At 300 square feet, Business Class gives you space to spread out. Work at the long desk, take calls from the armchair and finish with a hot shower in the marble bathroom.',
    highlights: ['King bed', 'Long work desk', 'Armchair', 'Spa-inspired bathroom'],
  },
  {
    slug: 'premium-twin',
    name: 'Premium Twin',
    short: 'Two beds and a little extra room for colleagues or family.',
    size: 300,
    bed: 'Two single beds',
    guests: 2,
    rate: 320,
    view: 'City view',
    image: 'room-premium-twin',
    gallery: ['room-premium-twin', 'room-minibar', 'bath-vanity', 'bath-amenities'],
    intro:
      'Ideal for colleagues travelling together or parents with an older child, the Premium Twin has two beds, a wall-mounted TV, a full minibar and a wardrobe with bathrobes and slippers.',
    highlights: ['Two single beds', 'Wardrobe with bathrobes', 'In-room safe', 'Minibar'],
  },
  {
    slug: 'royal-suite',
    name: 'Royal Suite',
    short: 'A private residence in the sky, with its own living room and kitchen.',
    size: 600,
    extra: '+ 300 sq ft living room',
    bed: 'King bed',
    guests: 4,
    rate: 500,
    view: 'Panoramic city view',
    image: 'room-royal-suite',
    gallery: ['room-royal-suite', 'room-royal-living', 'room-royal-kitchen', 'bath-shower'],
    intro:
      'The Royal Suite is HANSA at its most generous: a 600 sq ft bedroom with floor-to-ceiling glass, an adjoining 300 sq ft living and dining room, and a fully equipped kitchen with an induction cooktop. The suite floor is set aside for business travellers and long-staying guests.',
    highlights: ['Separate living & dining room', 'Fully equipped kitchen', 'Induction cooktop', 'Suite-floor privacy'],
  },
]

export const roomAmenities = [
  '49" LED TV',
  'Complimentary high-speed Wi-Fi',
  'Work desk & task lighting',
  'Minibar & tea/coffee station',
  'In-room safe',
  'Bathrobes & slippers',
  'Rain shower & marble bathroom',
  'HANSA bath amenities',
  'Sunrise-to-sunset mood lighting',
  'Oversized windows',
  '24-hour in-room dining',
  'Daily housekeeping',
]

export type Venue = {
  slug: string
  name: string
  type: string
  location: string
  hours: { label: string; value: string }[]
  image: string
  gallery: string[]
  short: string
  body: string[]
  capacity?: string
  phone?: { label: string; href: string }
}

export const venues: Venue[] = [
  {
    slug: 'goldberg',
    name: 'Goldberg',
    type: 'All-day dining',
    location: 'First floor',
    hours: [
      { label: 'Breakfast', value: '6:00 – 11:00 am' },
      { label: 'À la carte', value: '12:00 – 11:00 pm' },
      { label: 'Buffet dinner', value: 'Daily' },
    ],
    capacity: 'Seats 80+',
    image: 'goldberg',
    gallery: ['goldberg', 'banquet-white', 'offer-breakfast'],
    short: 'International buffets and an à la carte menu with a fusion twist.',
    body: [
      'Goldberg creates a warm, relaxed yet refined room on the first floor. Join us for the buffet breakfast and dinner, order from the à la carte menu, or simply linger over coffee and dessert.',
      'Our international chefs bring together global classics and fusion plates — from a full American breakfast to a Bangladeshi spread of paratha, curries and dal.',
    ],
    phone: hotel.phones.dining,
  },
  {
    slug: 'the-h-cafe',
    name: 'The H Café',
    type: 'Lobby café',
    location: 'Lobby level',
    hours: [{ label: 'Open', value: '24 hours' }],
    image: 'h-cafe',
    gallery: ['h-cafe'],
    short: 'Coffee, cakes and a quiet corner, open around the clock.',
    body: [
      'Just off the main reception, The H Café is a small, easy-going spot for in-house and city guests alike. Pick up a fresh coffee, a pastry or a mocktail, settle in with a book, or hold an informal meeting.',
      'Order a celebration cake for a birthday, or try our smoothies, ice cream and range of coffees — all available 24 hours.',
    ],
    phone: hotel.phones.dining,
  },
  {
    slug: 'hansa-bar',
    name: 'HANSA Bar',
    type: 'Bar & lounge',
    location: 'In-house',
    hours: [{ label: 'Open', value: 'Evenings — please ask our team' }], // CONFIRM hours
    image: 'bar-lounge',
    gallery: ['bar-lounge', 'bar-espresso-martini', 'bar-bartender', 'bar-whisky-sour', 'bar-jars', 'bar-cocktail-red', 'bar-lineup', 'bar-colada', 'bar-gin-tonic', 'bar-negroni', 'bar-berry', 'bar-counter'],
    short: 'Low lights, deep velvet and a back bar of the world’s great spirits.',
    body: [
      'HANSA Bar was designed for travellers who want a proper drink at the end of the day. Velvet armchairs, warm timber and a wall of glowing shelves set the scene.',
      'Our bar team, trained at The Westin Dhaka, pours beer, whisky, vodka, gin, rum, tequila, wine and champagne from renowned brands — along with classic cocktails and house mocktails.',
    ],
    phone: hotel.phones.dining,
  },
  {
    slug: 'poolside-cafe',
    name: 'Poolside Café & Bar',
    type: 'Rooftop',
    location: 'Rooftop, by the pool',
    hours: [{ label: 'Open', value: 'Daily' }],
    image: 'pool-night',
    gallery: ['pool-night', 'pool-day', 'pool-loungers'],
    short: 'Snacks, shisha and candlelit dinners beside the rooftop pool.',
    body: [
      'Up on the roof, overlooking Dhaka, the Poolside Café & Bar serves light bites through the day and turns into one of Uttara’s most romantic settings after dark.',
      'Book a candlelight dinner for two, or come up for drinks and shisha as the city lights come on.',
    ],
    phone: hotel.phones.dining,
  },
]

export const spaTreatments = [
  { group: 'Massage', items: [
    { name: 'Swedish Massage', note: 'Long, flowing strokes that ease muscle tension and help steady blood pressure.', prices: ['60 min · 5,800', '90 min · 8,400', '120 min · 9,800'] },
    { name: 'Thai Sport Massage', note: 'Thai technique meets western sports therapy — for recovery and injury prevention.', prices: ['60 min · 6,000', '90 min · 8,500', '120 min · 10,000'] },
    { name: 'Aromatherapy Massage', note: 'Essential oils to slow the heart rate, quieten stress and lift the mood.', prices: ['60 min · 5,800', '90 min · 8,400', '120 min · 9,800'] },
    { name: 'Traditional Thai Massage', note: 'Pressure-point work and assisted stretching to release tight muscles.', prices: ['60 min · 5,600', '90 min · 7,200', '120 min · 8,500'] },
    { name: 'Thai-Aroma Massage with Hot Oil', note: 'The stretch of a Thai massage with warm aromatic oils.', prices: ['60 min · 6,250', '90 min · 8,500', '120 min · 10,000'] },
    { name: 'Neck, Shoulder & Back', note: 'A focused anti-stress treatment for desk-bound shoulders.', prices: ['30 min · 4,000', '45 min · 4,700'] },
    { name: 'Head Massage', note: 'Head, neck, shoulders and face, to restore the flow of energy.', prices: ['30 min · 4,000'] },
    { name: 'Foot Reflexology', note: 'The perfect cure after a long flight.', prices: ['30 min · 4,000'] },
  ] },
  { group: 'Scrubs & facials', items: [
    { name: 'Body Scrub & Aromatherapy Massage', note: 'Dead Sea salt exfoliation followed by an aromatherapy massage.', prices: ['90 min · 10,000'] },
    { name: 'Body Scrub & Thai Massage', note: 'Salt glow scrub followed by a traditional Thai massage.', prices: ['90 min · 9,500'] },
    { name: 'HANSA Beauty Facial', note: 'Cleanse, natural toner, facial polish and hydro-renewal gel mask.', prices: ['60 min · 8,500'] },
  ] },
  { group: 'Signature packages', items: [
    { name: 'HANSA Heavenly Relax', note: '60 min aromatherapy massage, 30 min foot massage, 30 min head & shoulder.', prices: ['2 hours · 16,000'] },
    { name: 'HANSA Blooming Life', note: 'Body scrub, aromatherapy massage, head massage and foot reflexology.', prices: ['3 hours · 20,000'] },
  ] },
]

export type Offer = {
  slug: string
  title: string
  tag: string
  image: string
  summary: string
  price?: string
  details: string[]
}

export const offers: Offer[] = [
  {
    slug: 'book-direct',
    title: 'Book Direct & Save',
    tag: 'Stay',
    image: 'room-executive-deluxe',
    summary: 'Reserve with us directly for our best rate of the season — up to 45% off the rack rate.', // CONFIRM %
    details: ['Applies to Executive Deluxe, Premium Deluxe and Premium Twin rooms', 'Pay securely by credit or debit card', 'Subject to availability'],
  },
  {
    slug: 'weekend-breakfast',
    title: 'Morning Indulgence',
    tag: 'Dining',
    image: 'offer-breakfast',
    summary: 'A leisurely weekend breakfast buffet at Goldberg, with complimentary access to the rooftop pool.',
    details: ['Every Friday & Saturday', 'Breakfast until 11:00 am', 'Swimming pool access included'],
  },
  {
    slug: 'pool-day-pass',
    title: 'Rooftop Pool Day Pass',
    tag: 'Wellness',
    image: 'pool-day',
    summary: 'Swim above Uttara for the day — heated saltwater pool, steam and sauna.',
    price: 'BDT 850 net per person',
    details: ['Every day, 7:00 am – 10:00 pm', 'Up to 2 hours per visit', 'Monthly and yearly memberships also available'],
  },
  {
    slug: 'spa-happy-hour',
    title: 'Spa Happy Hour',
    tag: 'Spa',
    image: 'spa-suite',
    summary: 'Enjoy 30% off spa treatments in the quiet hours of the day.',
    details: ['Daily, 11:00 am – 3:00 pm', 'All massages and facials', 'Advance booking recommended'],
  },
  {
    slug: 'swimming-lessons',
    title: 'Kids’ Swimming Lessons',
    tag: 'Family',
    image: 'pool-lap',
    summary: 'Small-group lessons for children aged 6 to 12 in our heated rooftop pool.',
    price: 'BDT 12,000++ per month',
    details: ['Three days a week for one month', 'Plus four bonus sessions', 'Call +880 1708 800851 to enrol'],
  },
  {
    slug: 'privilege-membership',
    title: 'Privilege Membership',
    tag: 'Members',
    image: 'bar-lounge-wide',
    summary: 'Members enjoy special benefits across every outlet at HANSA — from Goldberg to the spa.',
    details: ['Savings in all restaurants and the bar', 'Spa and pool privileges', 'Ask at reception to join'],
  },
]

// Airport and ICCB times come from the hotel; the rest are typical off-peak drive times. CONFIRM.
export const nearby = [
  { place: 'Hazrat Shahjalal International Airport', time: '10 min' },
  { place: 'International Convention City Bashundhara (ICCB)', time: '15 min' },
  { place: 'Jamuna Future Park', time: '20 min' },
  { place: 'Purbachal New Town', time: '25 min' },
  { place: 'Bangabandhu International Conference Center', time: '35 min' },
  { place: 'Gazipur commercial hub', time: '40 min' },
]

export const gallery: { image: string; tag: string; caption: string }[] = [
  { image: 'pool-day', tag: 'Rooftop', caption: 'The rooftop pool by day' },
  { image: 'room-royal-suite', tag: 'Rooms', caption: 'Royal Suite' },
  { image: 'bar-lounge', tag: 'Dining', caption: 'HANSA Bar' },
  { image: 'pool-night', tag: 'Rooftop', caption: 'Pool lights after dark' },
  { image: 'bar-espresso-martini', tag: 'Dining', caption: 'Espresso martini' },
  { image: 'room-royal-living', tag: 'Rooms', caption: 'Royal Suite living room' },
  { image: 'spa-suite', tag: 'Wellness', caption: 'Spa treatment room' },
  { image: 'goldberg', tag: 'Dining', caption: 'Goldberg Restaurant' },
  { image: 'room-premium-deluxe', tag: 'Rooms', caption: 'Premium Deluxe' },
  { image: 'gym-cardio', tag: 'Wellness', caption: 'Health club' },
  { image: 'banquet-white', tag: 'Events', caption: 'Banquet set-up' },
  { image: 'bar-whisky-sour', tag: 'Dining', caption: 'Whisky sour' },
  { image: 'room-studio-deluxe', tag: 'Rooms', caption: 'Studio Deluxe' },
  { image: 'pool-loungers', tag: 'Rooftop', caption: 'Sun loungers on the roof deck' },
  { image: 'bath-toiletries', tag: 'Rooms', caption: 'Rain shower' },
  { image: 'boardroom', tag: 'Events', caption: 'The boardroom' },
  { image: 'h-cafe', tag: 'Dining', caption: 'The H Café' },
  { image: 'room-royal-kitchen', tag: 'Rooms', caption: 'Royal Suite kitchen' },
  { image: 'bar-bartender', tag: 'Dining', caption: 'Behind the bar' },
  { image: 'gym-dumbbells', tag: 'Wellness', caption: 'Free weights' },
  { image: 'building', tag: 'Hotel', caption: 'HANSA, Uttara' },
  { image: 'banquet-gold', tag: 'Events', caption: 'Celebration set-up' },
  { image: 'pool-lap', tag: 'Rooftop', caption: 'Lap pool with a glass wall' },
  { image: 'bath-vanity', tag: 'Rooms', caption: 'Marble bathroom' },
  { image: 'bar-jars', tag: 'Dining', caption: 'House infusions' },
  { image: 'room-desk', tag: 'Rooms', caption: 'Executive work desk' },
  { image: 'gym-functional', tag: 'Wellness', caption: 'Functional training' },
  { image: 'bar-colada', tag: 'Dining', caption: 'Piña colada' },
  { image: 'room-premium-twin', tag: 'Rooms', caption: 'Premium Twin' },
  { image: 'security', tag: 'Hotel', caption: 'Airport-style security at the entrance' },
]
