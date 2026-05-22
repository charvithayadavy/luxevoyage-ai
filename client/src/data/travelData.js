/**
 * Travel Data & VIP Catalog for LuxeVoyage AI
 */

export const SUGGESTED_PROMPTS = [
  {
    id: 'amalfi',
    title: 'Honeymoon in Amalfi Coast',
    icon: '💖',
    prompt: 'My fiancé and I want to go to Amalfi Coast for our honeymoon. We have a budget of $25,000. What do you recommend?'
  },
  {
    id: 'maldives',
    title: 'Maldives Overwater Sanctuary',
    icon: '🌴',
    prompt: 'Suggest a bespoke wellness retreat in the Maldives, focusing on elite overwater villas and private yacht charters.'
  },
  {
    id: 'alps',
    title: 'Swiss Alps Winter Chalet',
    icon: '🏔️',
    prompt: 'I am planning a luxury ski trip to the Swiss Alps. Recommend private chalets in Zermatt and heli-skiing activities.'
  },
  {
    id: 'japan',
    title: 'Kyoto & Tokyo Cultural Tour',
    icon: '⛩️',
    prompt: 'Draft an elite 7-day cultural tour of Japan including private tea ceremonies, VIP temple entries, and high-end sushi dining.'
  }
];

export const SEASONAL_ADVICE = {
  Spring: {
    period: 'March - May',
    destinations: [
      { name: 'Kyoto, Japan', highlights: 'Cherry Blossom (Sakura) season, private garden viewings.' },
      { name: 'Loire Valley, France', highlights: 'Private castle tours, blooming estate gardens.' }
    ],
    tip: 'Spring is ideal for curated cultural explorations before the summer crowds arrive. Secure booking 6 months in advance for premium suites.'
  },
  Summer: {
    period: 'June - August',
    destinations: [
      { name: 'Amalfi Coast, Italy', highlights: 'Yacht cruising, exclusive beach clubs.' },
      { name: 'Greek Islands', highlights: 'Mykonos private villas, Santorini sunset charters.' }
    ],
    tip: 'Mediterranean summer calls for superyacht rentals and cliffside retreats. Ensure helicopter transfers are booked to bypass coastal traffic.'
  },
  Autumn: {
    period: 'September - November',
    destinations: [
      { name: 'Tuscany, Italy', highlights: 'Truffle hunting, private vineyard harvests.' },
      { name: 'New England, USA', highlights: 'Heli-tours of fall foliage, luxury estate lodges.' }
    ],
    tip: 'Autumn is the season of gastronomic journeys. We arrange exclusive access to private vineyards and Michelin-starred harvest dinners.'
  },
  Winter: {
    period: 'December - February',
    destinations: [
      { name: 'St. Moritz & Zermatt', highlights: 'Heli-skiing, luxury chalet sanctuaries.' },
      { name: 'St. Barts, Caribbean', highlights: 'Mega-yacht gatherings, exclusive beach villas.' }
    ],
    tip: 'Winter holidays demand chalet buyouts and tropical island getaways. Book festive season packages by June to guarantee availability.'
  }
};

export const VIP_BENEFITS = [
  {
    title: 'Airport Fast-Track & Meet & Greet',
    description: 'Tarmac transfers by luxury vehicle, expedited customs, and access to VIP lounges.'
  },
  {
    title: 'Private Yacht & Helicopter Charters',
    description: 'Bypass commercial lines. Direct, bespoke air and sea transfers anywhere globally.'
  },
  {
    title: 'Preferred Elite Hotel Status',
    description: 'Complimentary room upgrades, $100-$300 resort credits, early check-in, and late checkout.'
  },
  {
    title: 'Bespoke Curated Itineraries',
    description: 'Every restaurant table, private tour guide, and entry ticket pre-arranged by your dedicated consultant.'
  }
];

export const HOTEL_RECOMMENDATIONS = [
  {
    id: 'caruso',
    name: 'Caruso, A Belmond Hotel',
    location: 'Ravello, Amalfi Coast, Italy',
    price: 1850,
    rating: 4.9,
    perks: [
      'Deluxe Sea View Suite Upgrade on Arrival',
      'Exclusive Sunset Capri Private Boat Charter',
      'Private 400-Candle Dinner at La Sponda'
    ]
  },
  {
    id: 'soneva',
    name: 'Soneva Jani Resort',
    location: 'Noonu Atoll, Maldives',
    price: 3200,
    rating: 5.0,
    perks: [
      '1-Bedroom Water Retreat with Private Slide',
      'Unlimited Overwater Spa Therapies',
      'Astronomical Dinner at the Private Observatory'
    ]
  },
  {
    id: 'chedi',
    name: 'The Chedi Andermatt',
    location: 'Andermatt, Swiss Alps',
    price: 1450,
    rating: 4.8,
    perks: [
      'Alpine Suite with Fireplace and Mountain Vista',
      'Helicopter Airport Transfers',
      'Private Swiss Champion Ski Instruction'
    ]
  }
];

