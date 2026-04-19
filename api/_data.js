// Shared product catalog — prefixed with _ so Vercel skips it as a route

const HOTELS = [
  { id:1, name:'The Roosevelt',       neighborhood:'Midtown East',       stars:4, price:219, rating:4.3, reviews:2847, promo:false, tag:'Breakfast included',  desc:'Classic 4-star Midtown landmark, steps from Grand Central.' },
  { id:2, name:'Times Square Hyatt',  neighborhood:'Times Square',       stars:4, price:249, rating:4.2, reviews:3241, promo:false, tag:'Most reviewed',        desc:"Right in the heart of Times Square — NYC's most vibrant corner." },
  { id:3, name:'Chelsea Grand',       neighborhood:'Chelsea',            stars:4, price:189, rating:4.5, reviews:1567, promo:true,  tag:'🔥 20% off tonight',   desc:'Stylish boutique hotel in the artsy Chelsea neighborhood.' },
  { id:4, name:'The Nomad',           neighborhood:'NoMad',              stars:5, price:379, rating:4.8, reviews:1122, promo:false, tag:'Top rated',            desc:'Award-winning design hotel, beloved by New Yorkers and visitors.' },
  { id:5, name:'Murray Hill Suites',  neighborhood:'Murray Hill',        stars:3, price:159, rating:4.0, reviews:734,  promo:false, tag:'Free WiFi + parking',  desc:'Spacious suites ideal for longer stays in a quiet residential block.' },
  { id:6, name:'Midtown West Inn',    neighborhood:"Hell's Kitchen",     stars:3, price:139, rating:4.3, reviews:1203, promo:true,  tag:'🔥 Limited offer',     desc:'No frills, great location. Walking distance from Broadway.' },
  { id:7, name:'The Park Lane',       neighborhood:'Central Park South', stars:5, price:449, rating:4.7, reviews:891,  promo:false, tag:'Central Park views',   desc:'Iconic 5-star property with stunning Central Park views from every room.' },
  { id:8, name:'East Village Budget', neighborhood:'East Village',       stars:2, price:89,  rating:3.5, reviews:987,  promo:true,  tag:'🔥 Best price',        desc:'Clean, budget-friendly rooms in the lively East Village.' },
];

const CARS = [
  { id:1, name:'Toyota Yaris',      category:'Economy',  price:39,  rating:4.1, reviews:342, vendor:'Hertz',      seats:5, features:'A/C · Unlimited miles',                    desc:'Compact and fuel-efficient — perfect for city driving.' },
  { id:2, name:'VW Jetta',          category:'Compact',  price:52,  rating:4.4, reviews:189, vendor:'Enterprise', seats:5, features:'A/C · Unlimited miles · Free cancellation', desc:'Reliable and comfortable — our top compact pick.' },
  { id:3, name:'Toyota Camry',      category:'Midsize',  price:71,  rating:4.2, reviews:512, vendor:'Avis',       seats:5, features:'A/C · GPS · Unlimited miles',               desc:'Spacious midsize sedan — a consistent crowd favorite.' },
  { id:4, name:'Ford Explorer',     category:'SUV',      price:94,  rating:4.3, reviews:278, vendor:'Budget',     seats:7, features:'A/C · GPS · 7 seats',                       desc:'Roomy SUV — great for groups or extra luggage.' },
  { id:5, name:'Chrysler Pacifica', category:'Minivan',  price:85,  rating:3.9, reviews:163, vendor:'Enterprise', seats:8, features:'A/C · 8 seats · DVD player',                desc:'Maximum space — perfect for families.' },
  { id:6, name:'Mercedes C-Class',  category:'Luxury',   price:142, rating:4.7, reviews:94,  vendor:'Hertz',      seats:5, features:'A/C · GPS · Leather · Bluetooth',           desc:'Travel in style with premium comfort and performance.' },
];

const PACKAGES = [
  { id:1, name:'Miami Beach Escape',   destination:'Miami, FL',      price:899,  rating:4.4, reviews:892,  stars:4, flight:'Direct · 3h',  nights:5, promo:false, tag:'Popular choice', desc:'Sun, sand, and Art Deco charm on iconic South Beach.' },
  { id:2, name:'Cancun All-Inclusive', destination:'Cancun, Mexico', price:1249, rating:4.7, reviews:634,  stars:5, flight:'Direct · 4h',  nights:5, promo:true,  tag:'🔥 Best seller', desc:'All meals, drinks, and activities at a 5-star resort.' },
  { id:3, name:'Las Vegas Getaway',    destination:'Las Vegas, NV',  price:649,  rating:4.2, reviews:1203, stars:4, flight:'Direct · 5h',  nights:5, promo:false, tag:'Great value',    desc:'World-class entertainment, dining, and shows on the Strip.' },
  { id:4, name:'London City Break',    destination:'London, UK',     price:1589, rating:4.5, reviews:421,  stars:4, flight:'1 stop · 8h', nights:5, promo:false, tag:'Cultural pick',  desc:'History, theatre, and world-class museums in the British capital.' },
  { id:5, name:'Orlando Family Fun',   destination:'Orlando, FL',    price:749,  rating:4.0, reviews:987,  stars:3, flight:'Direct · 3h',  nights:5, promo:true,  tag:'🔥 Family deal', desc:'Theme parks and family memories you will never forget.' },
  { id:6, name:'Paris Romance',        destination:'Paris, France',  price:1899, rating:4.8, reviews:312,  stars:5, flight:'Direct · 7h',  nights:5, promo:false, tag:'Top rated',      desc:'The City of Light — iconic landmarks and world-class cuisine.' },
];

// ── Questions (within-subjects — every participant sees all 5) ────────────────
// Focal hotel = The Roosevelt (id 1):
//   Q1 (Expedia Picks)     → position 1
//   Q2 (Price ↑)           → position 5
//   Q3 (Star rating ↓)     → position 4

const CONDITIONS = {
  1: {
    label:        'Hotels — Our top picks',
    product_type: 'hotel',
    sort_label:   'Our top picks',
    context:      'Manhattan, New York  ·  Oct 15–17  ·  1 room  ·  2 adults',
    instruction:  "Imagine you're planning a trip to Manhattan. Here are hotel results from Expedia. <strong>Which would you most likely book?</strong>",
    items: [1,2,3,4,5,6,7,8].map(id => HOTELS.find(h => h.id === id)),
  },
  2: {
    label:        'Hotels — Price (low to high)',
    product_type: 'hotel',
    sort_label:   'Price (low to high)',
    context:      'Manhattan, New York  ·  Oct 15–17  ·  1 room  ·  2 adults',
    instruction:  "Same hotels, now sorted by <strong>price (cheapest first)</strong>. Which would you choose?",
    // $89 $139 $159 $189 $219 $249 $379 $449
    items: [8,6,5,3,1,2,4,7].map(id => HOTELS.find(h => h.id === id)),
  },
  3: {
    label:        'Hotels — Star rating (high to low)',
    product_type: 'hotel',
    sort_label:   'Star rating (high to low)',
    context:      'Manhattan, New York  ·  Oct 15–17  ·  1 room  ·  2 adults',
    instruction:  "Same hotels, now sorted by <strong>star rating (highest first)</strong>. Which would you choose?",
    // 5★: Nomad(4.8), ParkLane(4.7) · 4★: Chelsea(4.5), Roosevelt(4.3), Hyatt(4.2) · 3★: MidtownWest(4.3), Murray(4.0) · 2★: Budget
    items: [4,7,3,1,2,6,5,8].map(id => HOTELS.find(h => h.id === id)),
  },
  4: {
    label:        'Car Rentals — Recommended',
    product_type: 'car',
    sort_label:   'Recommended',
    context:      'JFK Airport, New York  ·  Oct 15–17  ·  3 days',
    instruction:  "You need to rent a car at <strong>JFK Airport for 3 days</strong>. Which would you most likely rent?",
    items: [2,3,1,4,5,6].map(id => CARS.find(c => c.id === id)),
  },
  5: {
    label:        'Vacation Packages — Featured',
    product_type: 'package',
    sort_label:   'Featured',
    context:      'Departing New York  ·  Oct 15–20  ·  5 nights  ·  2 adults',
    instruction:  "Finally, you're planning a <strong>5-night vacation from New York</strong>. Which package would you book?",
    items: [1,2,3,4,5,6].map(id => PACKAGES.find(p => p.id === id)),
  },
};

// Focal item position by condition (for admin analysis)
const FOCAL = {
  1: { item_id: 1, item_name: 'The Roosevelt', position: 1 },
  2: { item_id: 1, item_name: 'The Roosevelt', position: 5 },
  3: { item_id: 1, item_name: 'The Roosevelt', position: 4 },
  4: null,
  5: null,
};

module.exports = { HOTELS, CARS, PACKAGES, CONDITIONS, FOCAL };
