/* eslint-disable no-console */
/**
 * PlayIndia comprehensive seed script.
 *
 * Safe defaults: targets a LOCAL Mongo URI unless explicitly told to use Atlas.
 * Idempotent: re-running upserts by deterministic _id. Pass --reset to drop first.
 *
 *   node scripts/seed.js                  -> local mongo, upsert
 *   node scripts/seed.js --reset          -> local mongo, drop+seed
 *   node scripts/seed.js --target=atlas   -> Atlas (uses MONGODB_URI from .env)
 */

require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// --- CLI flags ---------------------------------------------------------------
const args = process.argv.slice(2);
const isAtlas = args.includes('--target=atlas');
const reset = args.includes('--reset');
const skipConfirm = args.includes('--yes') || args.includes('-y');

const LOCAL_URI = 'mongodb://localhost:27017/playindia-seed';
const uri = isAtlas ? process.env.MONGODB_URI : LOCAL_URI;

// --- Models ------------------------------------------------------------------
const modelsDir = path.join(__dirname, '..', 'src', 'models');
const User = require(path.join(modelsDir, 'user.model.js'));
const Coach = require(path.join(modelsDir, 'coach.model.js'));
const Store = require(path.join(modelsDir, 'Store.model.js'));
const Product = require(path.join(modelsDir, 'product.model.js'));
const Tournament = require(path.join(modelsDir, 'tournament.model.js'));
const Team = require(path.join(modelsDir, 'team.model.js'));
const Booking = require(path.join(modelsDir, 'booking.model.js'));
const Order = require(path.join(modelsDir, 'order.model.js'));
const Review = require(path.join(modelsDir, 'Review.model.js'));
const Banner = require(path.join(modelsDir, 'banner.model.js'));
const Admin = require(path.join(modelsDir, 'Admin.model.js'));
const Delivery = require(path.join(modelsDir, 'delivery.model.js'));
const PlatformConfig = require(path.join(modelsDir, 'platformConfig.model.js'));
const Notification = require(path.join(modelsDir, 'Notification.model.js'));
const Wallet = require(path.join(modelsDir, 'Wallet.model.js'));

// --- Helpers -----------------------------------------------------------------
const oid = (hex) => new mongoose.Types.ObjectId(hex.padEnd(24, '0').slice(0, 24));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const pickN = (arr, n) => {
  const copy = [...arr];
  const out = [];
  while (out.length < n && copy.length) {
    out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  }
  return out;
};
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randFloat = (min, max, decimals = 1) =>
  parseFloat((Math.random() * (max - min) + min).toFixed(decimals));

const SEED_PASSWORD = 'Player@2026';
const ADMIN_PASSWORD = 'Admin@2026';

// First user of each role gets these specific demo credentials so the
// "Demo accounts" card on /login can advertise stable creds.
const DEMO_CREDS = {
  player:   { email: 'aarav@playindia.com',  password: 'Player@2026',   name: 'Aarav Mehta'           },
  coach:    { email: 'ravi@playindia.com',   password: 'Coach@2026',    name: 'Ravi Iyer'             },
  seller:   { email: 'bandra@playindia.com', password: 'Store@2026',    name: 'Bandra Sports Hub Owner' },
  delivery: { email: 'kabir@playindia.com',  password: 'Delivery@2026', name: 'Kabir Singh'           },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// --- Data pools (Indian-flavoured) ------------------------------------------
const PLAYER_NAMES = [
  'Aarav Mehta', 'Priya Sharma', 'Imran Khan', 'Mehek Iyer', 'Rohan Patil',
  'Diya Krishnan', 'Riya Kapoor', 'Aman Singh', 'Sahil Verma', 'Tara Reddy',
  'Kabir Joshi', 'Neha Pillai', 'Vikram Rao', 'Ananya Desai', 'Karan Gupta',
  'Pooja Nair', 'Rahul Bhat', 'Sanya Malhotra', 'Arjun Menon', 'Isha Saxena',
  'Rohit Jain', 'Kavya Iyer', 'Yash Choudhary', 'Shreya Mukherjee', 'Dev Patel',
  'Nikita Dubey', 'Aditya Bansal', 'Tanvi Shah', 'Manish Tiwari', 'Riddhi Goyal',
  'Siddharth Pawar', 'Mehul Sinha', 'Anvi Bhattacharya', 'Harsh Agarwal', 'Sneha Kulkarni',
  'Varun Chopra', 'Ishita Sen', 'Nikhil Wadhwa', 'Aditi Roy', 'Parth Khanna',
];

const COACH_NAMES = [
  'Coach Suresh Kambli', 'Coach Lalita Babar', 'Coach Vinod Kumble', 'Coach Aruna George',
  'Coach Rakesh Yadav', 'Coach Meena Bhatt', 'Coach Sanjay Pillai', 'Coach Deepika Pednekar',
  'Coach Mahesh Bhosle', 'Coach Sushma Chawla',
];

const STORE_OWNER_NAMES = [
  'Rakesh Bhatia', 'Suhasini Naik', 'Jignesh Trivedi', 'Mamta Lakhani', 'Vivek Apte',
];

const DELIVERY_NAMES = [
  'Sandeep Kale', 'Bhushan More', 'Imran Shaikh', 'Ravi Yadav',
];

const SPORTS = ['cricket', 'football', 'badminton', 'tennis', 'pickleball', 'kabaddi'];
const VALID_FAV_SPORTS = SPORTS; // user model takes [String], so anything is fine
const SKILL_LEVELS = ['beginner', 'intermediate', 'advanced'];

const CITIES = [
  { name: 'Mumbai', state: 'Maharashtra', lat: 19.076, lng: 72.8777, pincode: '400050', weight: 0.6 },
  { name: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567, pincode: '411001', weight: 0.15 },
  { name: 'Bengaluru', state: 'Karnataka', lat: 12.9716, lng: 77.5946, pincode: '560001', weight: 0.15 },
  { name: 'Delhi', state: 'Delhi', lat: 28.6139, lng: 77.209, pincode: '110001', weight: 0.1 },
];

const pickCityWeighted = () => {
  const r = Math.random();
  let acc = 0;
  for (const c of CITIES) {
    acc += c.weight;
    if (r <= acc) return c;
  }
  return CITIES[0];
};

const mumbaiPoint = () => ({
  // Bandra/Andheri-ish jitter
  lng: parseFloat((72.82 + Math.random() * 0.03).toFixed(6)),
  lat: parseFloat((19.05 + Math.random() * 0.07).toFixed(6)),
});

const cityPoint = (city) => {
  if (city.name === 'Mumbai') return mumbaiPoint();
  return {
    lng: parseFloat((city.lng + (Math.random() - 0.5) * 0.06).toFixed(6)),
    lat: parseFloat((city.lat + (Math.random() - 0.5) * 0.06).toFixed(6)),
  };
};

// Deterministic mobile generator: 9XXXXXXXXX, indexed
const mobileFor = (i) => `9${String(800000000 + i).padStart(9, '0')}`;

// --- Deterministic ObjectIds -------------------------------------------------
// Stable prefix per entity so re-runs upsert cleanly.
const idAdmin = oid('a0000000000000000000a001');
const idUser = (i) => oid(`a1${String(i).padStart(22, '0')}`);
const idCoachUser = (i) => oid(`a2${String(i).padStart(22, '0')}`);
const idStoreUser = (i) => oid(`a3${String(i).padStart(22, '0')}`);
const idDeliveryUser = (i) => oid(`a4${String(i).padStart(22, '0')}`);
const idCoach = (i) => oid(`b1${String(i).padStart(22, '0')}`);
const idStore = (i) => oid(`b2${String(i).padStart(22, '0')}`);
const idProduct = (i) => oid(`b3${String(i).padStart(22, '0')}`);
const idTournament = (i) => oid(`b4${String(i).padStart(22, '0')}`);
const idBooking = (i) => oid(`b5${String(i).padStart(22, '0')}`);
const idOrder = (i) => oid(`b6${String(i).padStart(22, '0')}`);
const idReview = (i) => oid(`b7${String(i).padStart(22, '0')}`);
const idBanner = (i) => oid(`b8${String(i).padStart(22, '0')}`);
const idDelivery = (i) => oid(`b9${String(i).padStart(22, '0')}`);

// --- Product catalog ---------------------------------------------------------
const PRODUCT_CATALOG = [
  { name: 'Kookaburra Kahuna Bat',     category: 'cricket',   brand: 'Kookaburra', original: 4500, selling: 4200, weight: '1.2 kg', features: ['English Willow', 'Short handle'] },
  { name: 'SG Sunny Tonny Bat',        category: 'cricket',   brand: 'SG',         original: 4200, selling: 3800, weight: '1.15 kg', features: ['Kashmir Willow', 'Mid-blade sweet spot'] },
  { name: 'SS Ton Player Bat',         category: 'cricket',   brand: 'SS',         original: 5900, selling: 5500, weight: '1.18 kg', features: ['English Willow Grade 1'] },
  { name: 'Adidas Predator Boots',     category: 'football',  brand: 'Adidas',     original: 7500, selling: 6800, weight: '0.31 kg', features: ['Firm ground stud', 'Control skin'] },
  { name: 'Nivia Storm Football',      category: 'football',  brand: 'Nivia',      original: 990,  selling: 890,  weight: '0.42 kg', features: ['Size 5', 'Hand-stitched'] },
  { name: 'Yonex Astrox 99 Racket',    category: 'badminton', brand: 'Yonex',      original: 15500, selling: 14500, weight: '88 g', features: ['Head heavy', 'Steep smash'] },
  { name: 'Yonex Mavis 350 Shuttle (Box)', category: 'badminton', brand: 'Yonex', original: 1300, selling: 1200, weight: '0.18 kg', features: ['Nylon', '6 shuttles'] },
  { name: 'Wilson Pro Staff Tennis Racket', category: 'tennis', brand: 'Wilson',  original: 20500, selling: 19500, weight: '0.32 kg', features: ['16x19 string pattern'] },
  { name: 'Decathlon Kipsta Jersey',   category: 'sports-wear', brand: 'Kipsta',  original: 699,  selling: 599,  weight: '0.18 kg', features: ['Breathable mesh'] },
  { name: 'Cosco Bat Oil',             category: 'cricket',   brand: 'Cosco',      original: 150,  selling: 125,  weight: '0.1 kg', features: ['Linseed oil', '100 ml'] },
  { name: 'Tennis Balls (Can of 3)',   category: 'tennis',    brand: 'Head',       original: 500,  selling: 450,  weight: '0.18 kg', features: ['Pressurised', 'All-court'] },
  { name: 'Cricket Pads (Set)',        category: 'cricket',   brand: 'SG',         original: 2100, selling: 1800, weight: '1.4 kg', features: ['Senior size', 'Foam padding'] },
  { name: 'Goalkeeper Gloves',         category: 'football',  brand: 'Nivia',      original: 1100, selling: 950,  weight: '0.22 kg', features: ['Latex palm', 'Wrist strap'] },
  { name: 'Pickleball Paddle',         category: 'accessories', brand: 'Selkirk', original: 2800, selling: 2400, weight: '0.23 kg', features: ['Graphite face', 'USAPA approved'] },
  { name: 'Cricket Helmet (Senior)',   category: 'cricket',   brand: 'Masuri',     original: 4900, selling: 4500, weight: '0.78 kg', features: ['Titanium grille'] },
  { name: 'Football Studs Cleaners',   category: 'accessories', brand: 'Nivia',   original: 350,  selling: 299,  weight: '0.15 kg', features: ['Brush + scraper'] },
  { name: 'Shin Guards (Pair)',        category: 'football',  brand: 'Adidas',     original: 1200, selling: 999,  weight: '0.2 kg', features: ['Lightweight EVA'] },
  { name: 'Badminton Grip Tape (3 Pack)', category: 'badminton', brand: 'Yonex',  original: 450,  selling: 380,  weight: '0.05 kg', features: ['Towel grip'] },
  { name: 'Cricket Stumps Set',        category: 'cricket',   brand: 'SS',         original: 1800, selling: 1500, weight: '2.1 kg', features: ['Spring base', 'Wooden bails'] },
  { name: 'Tennis Strings (Reel)',     category: 'tennis',    brand: 'Luxilon',    original: 4200, selling: 3800, weight: '0.2 kg', features: ['Polyester monofilament'] },
  { name: 'Yoga Mat (6mm)',            category: 'gym',       brand: 'Decathlon',  original: 999,  selling: 849,  weight: '1.1 kg', features: ['Non-slip', 'TPE'] },
  { name: 'Skipping Rope',             category: 'gym',       brand: 'Nivia',      original: 350,  selling: 299,  weight: '0.18 kg', features: ['Ball-bearing handles'] },
  { name: 'Dumbbells 5kg (Pair)',      category: 'gym',       brand: 'Cosco',      original: 2200, selling: 1850, weight: '10 kg', features: ['Cast iron', 'Rubber coated'] },
  { name: 'Cricket Gloves (Batting)',  category: 'cricket',   brand: 'GM',         original: 1800, selling: 1550, weight: '0.3 kg', features: ['Sheep leather palm'] },
];

// --- Main --------------------------------------------------------------------
async function connect() {
  if (!uri) {
    throw new Error('No MongoDB URI available. Set MONGODB_URI or run without --target=atlas.');
  }
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
}

async function maybeReset() {
  if (!reset) return;
  console.log('-- --reset flag detected. Dropping seeded collections...');
  const collections = [
    User, Admin, Coach, Store, Product, Tournament, Team,
    Booking, Order, Review, Banner, Delivery, PlatformConfig,
  ];
  for (const Model of collections) {
    try {
      await Model.deleteMany({});
      console.log(`   x cleared ${Model.modelName}`);
    } catch (e) {
      console.log(`   ! could not clear ${Model.modelName}: ${e.message}`);
    }
  }
}

// upsert helper: replace by _id so re-runs are deterministic
async function upsert(Model, _id, doc) {
  await Model.updateOne({ _id }, { $set: { ...doc, _id } }, { upsert: true });
}

// Special: User model has a pre-save bcrypt hook, but updateOne bypasses it.
// Hash manually (same cost 12) so passwords are always hashed.
async function hashPassword(plain) {
  return bcrypt.hash(plain, 12);
}

async function seedAdmin() {
  const hashed = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await Admin.updateOne(
    { _id: idAdmin },
    {
      $set: {
        _id: idAdmin,
        name: 'PlayIndia Admin',
        email: 'admin@playindia.com',
        password: hashed,
        role: 'super_admin',
        status: 'active',
        isActive: true,
        permissions: {
          users: { view: true, create: true, edit: true, delete: true, approve: true },
          coaches: { view: true, create: true, edit: true, delete: true, approve: true },
          stores: { view: true, create: true, edit: true, delete: true, approve: true },
          deliveries: { view: true, create: true, edit: true, delete: true, approve: true },
          bookings: { view: true, edit: true, cancel: true },
          orders: { view: true, edit: true, cancel: true },
          payments: { view: true, process: true, refund: true },
          content: { view: true, create: true, edit: true, delete: true },
          analytics: { view: true, export: true },
        },
      },
    },
    { upsert: true },
  );

  // Also seed a User row with admin role (some endpoints check the User model)
  const userPwd = await hashPassword(ADMIN_PASSWORD);
  await User.updateOne(
    { _id: oid('a0000000000000000000a002') },
    {
      $set: {
        _id: oid('a0000000000000000000a002'),
        name: 'PlayIndia Admin',
        email: 'admin.user@playindia.com',
        mobile: '9000000001',
        password: userPwd,
        role: 'admin',
        status: 'active',
        profileComplete: true,
        isActive: true,
        location: {
          type: 'Point',
          coordinates: [72.8777, 19.076],
          address: 'PlayIndia HQ, Bandra West',
          city: 'Mumbai',
          state: 'Maharashtra',
        },
      },
    },
    { upsert: true },
  );
  return 1;
}

async function seedPlayers() {
  const hashed = await hashPassword(SEED_PASSWORD);
  const demoHashed = await hashPassword(DEMO_CREDS.player.password);
  let count = 0;
  for (let i = 0; i < 40; i++) {
    const isDemo = i === 0;
    const name = isDemo ? DEMO_CREDS.player.name : PLAYER_NAMES[i % PLAYER_NAMES.length];
    const city = isDemo ? CITIES[0] : pickCityWeighted();    // Mumbai for demo
    const point = cityPoint(city);
    const skill = i < 12 ? 'beginner' : i < 32 ? 'intermediate' : 'advanced';
    const favs = pickN(VALID_FAV_SPORTS, rand(1, 3));
    await upsert(User, idUser(i), {
      name,
      email: isDemo ? DEMO_CREDS.player.email : `player${i + 1}@playindia.test`,
      mobile: mobileFor(i),
      password: isDemo ? demoHashed : hashed,
      role: 'user',
      status: 'active',
      profileComplete: true,
      isActive: true,
      trustScore: rand(70, 95),
      walletBalance: rand(0, 1500),
      level: pick(['rookie', 'pro', 'elite']),
      experiencePoints: rand(0, 5000),
      preferences: {
        favoriteGames: favs,
        skillLevel: skill,
        age: rand(18, 42),
        city: city.name,
        preferredPlayTime: pickN(['morning', 'evening', 'weekend'], rand(1, 2)),
        distancePreference: rand(3, 10),
        notificationSettings: { push: true, email: true, sms: false, whatsapp: true },
        privacySettings: { profileVisibility: 'public', locationSharing: true, contactSharing: false },
      },
      profile: {
        gender: i % 3 === 0 ? 'female' : 'male',
        age: rand(18, 42),
        city: city.name,
        bio: `${skill[0].toUpperCase()}${skill.slice(1)} ${favs[0]} player from ${city.name}.`,
        preferredTime: pick(['Morning', 'Evening', 'Weekend']),
        availableDays: pick(['Mon-Fri', 'Sat-Sun', 'Any Day']),
      },
      location: {
        type: 'Point',
        coordinates: [point.lng, point.lat],
        address: `${city.name} - sector ${rand(1, 30)}`,
        city: city.name,
        state: city.state,
      },
      stats: {
        gamesPlayed: rand(0, 80),
        wins: rand(0, 40),
        losses: rand(0, 30),
        winLossRatio: randFloat(0.3, 2.5, 2),
      },
      lastActive: new Date(Date.now() - rand(0, 7 * 24 * 60 * 60 * 1000)),
    });
    count++;
  }
  return count;
}

async function seedCoaches() {
  const hashed = await hashPassword(SEED_PASSWORD);
  const coachSportsPlan = [
    'cricket', 'cricket', 'cricket', 'cricket',
    'badminton', 'badminton',
    'football', 'football',
    'tennis',
    'pickleball',
  ];

  let userCount = 0;
  let profileCount = 0;

  for (let i = 0; i < 10; i++) {
    const name = COACH_NAMES[i];
    const sport = coachSportsPlan[i];
    const city = pickCityWeighted();
    const point = cityPoint(city);
    const years = rand(2, 15);

    // Coach user account
    await upsert(User, idCoachUser(i), {
      name,
      email: i === 0 ? DEMO_CREDS.coach.email : `coach${i + 1}@playindia.test`,
      mobile: mobileFor(1000 + i),
      password: hashed,
      role: 'coach',
      status: 'active',
      profileComplete: true,
      isActive: true,
      trustScore: rand(85, 99),
      preferences: {
        favoriteGames: [sport],
        skillLevel: 'advanced',
        city: city.name,
      },
      profile: {
        age: rand(28, 55),
        city: city.name,
        bio: `${years} saal ka coaching experience. ${sport} specialist.`,
        experience: `${years} years`,
      },
      location: {
        type: 'Point',
        coordinates: [point.lng, point.lat],
        address: `${city.name} sports academy`,
        city: city.name,
        state: city.state,
      },
      verification: {
        email: { verified: true },
        mobile: { verified: true },
      },
    });
    userCount++;

    // Coach profile
    const sessionPrice = rand(400, 1500);
    await upsert(Coach, idCoach(i), {
      userId: idCoachUser(i),
      experience: {
        years,
        description: `${years} years coaching ${sport} at maidans and academies.`,
      },
      sports: [sport],
      specialization: sport === 'cricket' ? 'Right-arm seam, batting technique' :
                      sport === 'badminton' ? 'Smash technique and footwork' :
                      sport === 'football' ? 'Midfield play and defending' :
                      sport === 'tennis' ? 'Baseline play and serve' :
                      'Doubles strategy and dinks',
      coachingStyle: pick(['Patient', 'Drill-heavy', 'Match-based', 'Video-analysis driven']),
      coachingFees: { perSession: sessionPrice, perMonth: sessionPrice * 10 },
      bio: sport === 'cricket'
        ? `Right-arm seamer, ${years} saal coaching. Marine Lines Maidan regular.`
        : sport === 'badminton'
        ? `Ex-state level player. Footwork drills and smash technique are my focus.`
        : sport === 'football'
        ? `5-a-side coach, Andheri turf circuit. Conditioning + tactics.`
        : sport === 'tennis'
        ? `Khar Gymkhana coach, ${years} years. Junior + adult batches.`
        : `Pickleball is the future. Beginner-friendly drills, Powai meetups.`,
      rating: { average: randFloat(4.2, 4.9, 1), count: rand(8, 60) },
      ratings: {
        average: randFloat(4.2, 4.9, 1),
        count: rand(8, 60),
        breakdown: { 5: rand(10, 50), 4: rand(5, 20), 3: rand(0, 5), 2: 0, 1: 0 },
      },
      verified: true,
      commissionPercentage: 15,
      location: {
        type: 'Point',
        coordinates: [point.lng, point.lat],
        address: `${city.name} ground`,
        city: city.name,
        state: city.state,
      },
      languages: pickN(['English', 'Hindi', 'Marathi', 'Tamil', 'Kannada'], rand(2, 3)),
      onlineCoaching: { enabled: i % 3 === 0, platforms: ['zoom'] },
      pricing: {
        // NOTE: schema declares sessionTypes as `[{ type: String, price, duration }]`,
        // which Mongoose collapses to `[String]` (schema bug). Skipping it here.
        groupSessions: { enabled: true, pricePerPerson: Math.round(sessionPrice * 0.5), maxGroupSize: 6 },
        packageDeals: [
          { name: '4-session pack', sessions: 4, price: sessionPrice * 4 - 200, validity: 30 },
          { name: '12-session pack', sessions: 12, price: sessionPrice * 12 - 1200, validity: 90 },
        ],
      },
      availability: {
        isAvailable: true,
        schedule: [
          { day: 'monday', startTime: '06:00', endTime: '09:00', available: true },
          { day: 'tuesday', startTime: '06:00', endTime: '09:00', available: true },
          { day: 'wednesday', startTime: '06:00', endTime: '09:00', available: true },
          { day: 'thursday', startTime: '17:00', endTime: '20:00', available: true },
          { day: 'friday', startTime: '17:00', endTime: '20:00', available: true },
          { day: 'saturday', startTime: '07:00', endTime: '12:00', available: true },
        ],
        bufferTime: 30,
      },
      sessions: {
        total: rand(20, 200),
        completed: rand(15, 180),
        cancelled: rand(0, 8),
      },
      earnings: {
        total: rand(10000, 250000),
        available: rand(5000, 50000),
        pending: rand(0, 15000),
      },
      successRate: rand(70, 95),
    });
    profileCount++;
  }
  return { users: userCount, profiles: profileCount };
}

async function seedStores() {
  const hashed = await hashPassword(SEED_PASSWORD);
  const storeDefs = [
    { name: 'Bandra Sports Hub',    category: 'multi-sports', city: 'Mumbai',    area: 'Bandra West',    pin: '400050' },
    { name: 'Andheri Cricket Co.',  category: 'cricket',      city: 'Mumbai',    area: 'Andheri East',   pin: '400069' },
    { name: 'Powai PlayKit',        category: 'multi-sports', city: 'Mumbai',    area: 'Powai',          pin: '400076' },
    { name: 'Khar Gymkhana Supply', category: 'badminton',    city: 'Mumbai',    area: 'Khar West',      pin: '400052' },
    { name: 'Pune Sports Depot',    category: 'football',     city: 'Pune',      area: 'Koregaon Park',  pin: '411001' },
  ];

  let userCount = 0;
  let storeCount = 0;

  for (let i = 0; i < storeDefs.length; i++) {
    const def = storeDefs[i];
    const owner = STORE_OWNER_NAMES[i];
    const cityRec = CITIES.find((c) => c.name === def.city);
    const point = cityPoint(cityRec);

    await upsert(User, idStoreUser(i), {
      name: owner,
      email: i === 0 ? DEMO_CREDS.seller.email : `seller${i + 1}@playindia.test`,
      mobile: mobileFor(2000 + i),
      password: hashed,
      role: 'seller',
      status: 'active',
      profileComplete: true,
      isActive: true,
      profile: { city: def.city, bio: `Owner of ${def.name}` },
      location: {
        type: 'Point',
        coordinates: [point.lng, point.lat],
        address: def.area,
        city: def.city,
        state: cityRec.state,
      },
      verification: { email: { verified: true }, mobile: { verified: true } },
    });
    userCount++;

    await upsert(Store, idStore(i), {
      userId: idStoreUser(i),
      storeName: def.name,
      ownerName: owner,
      category: def.category,
      gst: { number: `27ABCDE${1000 + i}F1Z5`, verified: true },
      address: {
        street: `Shop ${rand(1, 60)}, ${def.area}`,
        city: def.city,
        state: cityRec.state,
        pincode: def.pin,
        coordinates: [point.lng, point.lat],
      },
      contact: {
        phone: mobileFor(2000 + i),
        email: `contact@${def.name.toLowerCase().replace(/[^a-z]/g, '')}.in`,
        whatsapp: mobileFor(2000 + i),
      },
      businessHours: {
        monday:    { open: '10:00', close: '21:00' },
        tuesday:   { open: '10:00', close: '21:00' },
        wednesday: { open: '10:00', close: '21:00' },
        thursday:  { open: '10:00', close: '21:00' },
        friday:    { open: '10:00', close: '22:00' },
        saturday:  { open: '10:00', close: '22:00' },
        sunday:    { open: '11:00', close: '20:00' },
      },
      commissionPercentage: 10,
      ratings: { average: randFloat(4.0, 4.8, 1), count: rand(15, 120) },
      verified: true,
      status: 'active',
      features: {
        deliveryAvailable: true,
        pickupAvailable: true,
        onlineBooking: true,
        homeDelivery: true,
        sameDayDelivery: i < 3,
      },
      deliveryZones: [
        { area: def.area, radius: 5, charges: { base: 40, perKm: 8 } },
        { area: def.city, radius: 12, charges: { base: 60, perKm: 6 } },
      ],
      orders: { total: rand(40, 600), completed: rand(30, 550), cancelled: rand(0, 20) },
      earnings: { total: rand(50000, 900000), available: rand(5000, 80000), pending: rand(0, 25000) },
      bankDetails: {
        accountNumber: `XXXX${rand(1000, 9999)}`,
        ifscCode: 'HDFC0001234',
        bankName: 'HDFC Bank',
        accountHolderName: owner,
      },
    });
    storeCount++;
  }
  return { users: userCount, stores: storeCount };
}

async function seedProducts() {
  let count = 0;
  // 8 products per store, cycle through catalog
  for (let s = 0; s < 5; s++) {
    for (let p = 0; p < 8; p++) {
      const catalog = PRODUCT_CATALOG[(s * 8 + p) % PRODUCT_CATALOG.length];
      const idx = s * 8 + p;
      const discount = Math.round(((catalog.original - catalog.selling) / catalog.original) * 100);
      const sku = `PI-${String(s + 1).padStart(2, '0')}-${String(p + 1).padStart(3, '0')}`;
      const slug = `${catalog.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${sku.toLowerCase()}`;

      await upsert(Product, idProduct(idx), {
        storeId: idStore(s),
        name: catalog.name,
        description: `${catalog.brand} ${catalog.name}. ${catalog.features.join('. ')}. Genuine product, store warranty.`,
        category: catalog.category,
        subCategory: catalog.category,
        brand: catalog.brand,
        sku,
        images: [`https://placehold.co/600x600?text=${encodeURIComponent(catalog.name)}`],
        price: {
          original: catalog.original,
          selling: catalog.selling,
          discount,
        },
        inventory: {
          quantity: rand(5, 80),
          reserved: rand(0, 5),
          lowStockThreshold: 10,
          totalSold: rand(0, 120),
        },
        specifications: {
          weight: catalog.weight,
          color: pick(['Black', 'Red', 'Blue', 'White', 'Yellow']),
          features: catalog.features,
        },
        ratings: { average: randFloat(3.8, 4.9, 1), count: rand(5, 80) },
        seo: {
          metaTitle: `${catalog.name} - ${catalog.brand}`,
          metaDescription: `Buy ${catalog.name} online. Best price in India.`,
          slug,
          keywords: [catalog.brand.toLowerCase(), catalog.category, 'sports', 'india'],
        },
        availability: {
          isActive: true,
          availableIn: ['Mumbai', 'Pune', 'Bengaluru', 'Delhi'],
          deliveryTime: '2-4 days',
        },
        features: {
          isFeatured: p < 2,
          isBestSeller: p === 0,
          isNew: p === 7,
          isOnSale: discount > 5,
        },
        tags: [catalog.brand.toLowerCase(), catalog.category],
      });
      count++;
    }
  }
  return count;
}

async function seedDelivery() {
  const hashed = await hashPassword(SEED_PASSWORD);
  let userCount = 0;
  let profileCount = 0;
  for (let i = 0; i < 4; i++) {
    const name = DELIVERY_NAMES[i];
    const city = CITIES[0]; // Mumbai
    const point = cityPoint(city);
    await upsert(User, idDeliveryUser(i), {
      name,
      email: i === 0 ? DEMO_CREDS.delivery.email : `delivery${i + 1}@playindia.test`,
      mobile: mobileFor(3000 + i),
      password: hashed,
      role: 'delivery',
      status: 'active',
      profileComplete: true,
      isActive: true,
      profile: { city: city.name, bio: `Delivery partner in ${city.name}` },
      location: {
        type: 'Point',
        coordinates: [point.lng, point.lat],
        city: city.name,
        state: city.state,
      },
    });
    userCount++;

    await upsert(Delivery, idDelivery(i), {
      userId: idDeliveryUser(i),
      vehicle: {
        type: 'bike',
        number: `MH${String(rand(1, 47)).padStart(2, '0')}AB${rand(1000, 9999)}`,
        model: pick(['Honda Activa', 'TVS Jupiter', 'Bajaj Pulsar 150']),
        color: pick(['Black', 'Red', 'Blue']),
        licenseNumber: `MH${String(rand(10, 99))}${rand(20100000, 20239999)}`,
      },
      serviceRadius: 10,
      currentLocation: { type: 'Point', coordinates: [point.lng, point.lat] },
      rating: { average: randFloat(4.0, 4.9, 1), count: rand(20, 200) },
      deliveries: {
        today: rand(0, 12),
        total: rand(50, 800),
        completed: rand(40, 750),
        cancelled: rand(0, 15),
        avgDeliveryTime: rand(25, 55),
      },
      earnings: {
        today: rand(0, 800),
        total: rand(5000, 120000),
        available: rand(0, 5000),
        pending: rand(0, 2000),
      },
      availability: { isAvailable: true, lastActive: new Date() },
      zones: ['Bandra', 'Khar', 'Andheri'],
      verified: true,
      status: 'active',
      commissionPercentage: 5,
    });
    profileCount++;
  }
  return { users: userCount, profiles: profileCount };
}

async function seedTournaments() {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;
  const tournaments = [
    {
      name: 'Marine Lines T20 Cup',
      category: 'cricket',
      maxTeams: 16,
      fee: 1200,
      prizePool: 50000,
      regStatus: 'open',
      status: 'active',
      venue: 'Marine Lines Maidan',
      regStart: now - 7 * day,
      regEnd: now + 10 * day,
      tStart: now + 14 * day,
      tEnd: now + 21 * day,
      currentTeams: 6,
    },
    {
      name: 'Andheri 5-a-side League',
      category: 'football',
      maxTeams: 8,
      fee: 800,
      prizePool: 20000,
      regStatus: 'open',
      status: 'active',
      venue: 'Andheri Sports Complex',
      regStart: now - 5 * day,
      regEnd: now + 5 * day,
      tStart: now + 9 * day,
      tEnd: now + 16 * day,
      currentTeams: 5,
    },
    {
      name: 'Shivaji Park Kabaddi Friendly',
      category: 'volleyball', // kabaddi not in enum; using volleyball as fallback
      maxTeams: 6,
      fee: 500,
      prizePool: 8000,
      regStatus: 'open',
      status: 'active',
      venue: 'Shivaji Park Maidan',
      regStart: now - 3 * day,
      regEnd: now + 4 * day,
      tStart: now + 7 * day,
      tEnd: now + 8 * day,
      currentTeams: 3,
    },
    {
      name: 'Khar Gymkhana Badminton Singles',
      category: 'badminton',
      maxTeams: 32,
      fee: 400,
      prizePool: 15000,
      regStatus: 'open',
      status: 'active',
      venue: 'Khar Gymkhana',
      regStart: now - 4 * day,
      regEnd: now + 3 * day,
      tStart: now + 6 * day,
      tEnd: now + 7 * day,
      currentTeams: 28,
    },
    {
      name: 'MIG Club Box Cricket',
      category: 'cricket',
      maxTeams: 12,
      fee: 2500,
      prizePool: 75000,
      regStatus: 'open',
      status: 'active',
      venue: 'MIG Club Bandra',
      regStart: now - 10 * day,
      regEnd: now + 2 * day,
      tStart: now + 5 * day,
      tEnd: now + 12 * day,
      currentTeams: 11,
    },
  ];

  let count = 0;
  for (let i = 0; i < tournaments.length; i++) {
    const t = tournaments[i];
    const organizerId = idCoachUser(i % 10);
    const point = mumbaiPoint();

    await upsert(Tournament, idTournament(i), {
      name: t.name,
      description: `${t.name} - join the action. Limited slots, register early.`,
      organizer: organizerId,
      category: t.category,
      level: 'city',
      type: 'knockout',
      location: {
        type: 'Point',
        coordinates: [point.lng, point.lat],
        address: `${t.venue}, Mumbai`,
        city: 'Mumbai',
        state: 'Maharashtra',
        venue: t.venue,
      },
      dates: {
        registrationStart: new Date(t.regStart),
        registrationEnd: new Date(t.regEnd),
        tournamentStart: new Date(t.tStart),
        tournamentEnd: new Date(t.tEnd),
      },
      registration: {
        fee: t.fee,
        maxTeams: t.maxTeams,
        minTeams: Math.max(2, Math.floor(t.maxTeams / 4)),
        currentTeams: t.currentTeams,
        status: t.regStatus,
      },
      prize: {
        first: Math.round(t.prizePool * 0.6),
        second: Math.round(t.prizePool * 0.25),
        third: Math.round(t.prizePool * 0.15),
      },
      status: t.status,
      visibility: 'public',
      features: { liveScore: true, digitalCertificates: true, photoGallery: true, shareableLeaderboard: true },
      ratings: { average: randFloat(4.2, 4.9, 1), count: rand(5, 30) },
      analytics: { views: rand(100, 2000), registrations: t.currentTeams, shares: rand(5, 60) },
    });
    count++;
  }
  return count;
}

async function seedBookings() {
  let count = 0;
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;
  const statuses = ['pending', 'confirmed', 'completed', 'confirmed', 'completed'];

  for (let i = 0; i < 15; i++) {
    const playerIdx = rand(0, 39);
    const coachIdx = rand(0, 9);
    const status = statuses[i % statuses.length];
    const dayOffset = status === 'completed' ? -rand(1, 14) : rand(1, 14);
    const date = new Date(now + dayOffset * day);
    const sessionPrice = rand(400, 1500);
    const hour = rand(7, 19);
    const startTime = `${String(hour).padStart(2, '0')}:00`;
    const endTime = `${String(hour + 1).padStart(2, '0')}:00`;
    const point = mumbaiPoint();

    await upsert(Booking, idBooking(i), {
      bookingId: `BK${String(100000 + i)}`,
      userId: idUser(playerIdx),
      coachId: idCoachUser(coachIdx),
      coachProfileId: idCoach(coachIdx),
      type: 'session',
      service: {
        name: '60-min coaching session',
        description: 'On-ground individual training session',
        duration: 60,
        price: sessionPrice,
      },
      schedule: { date, startTime, endTime, timezone: 'Asia/Kolkata' },
      location: {
        type: 'Point',
        coordinates: [point.lng, point.lat],
        address: 'Bandra Maidan, Mumbai',
        venue: 'Bandra Maidan',
      },
      status,
      payment: {
        method: pick(['upi', 'card', 'wallet']),
        status: status === 'pending' ? 'pending' : 'completed',
        amount: sessionPrice,
        transactionId: `TXN${String(rand(100000, 999999))}`,
        gateway: 'razorpay',
        paidAt: status !== 'pending' ? new Date(date.getTime() - day) : undefined,
      },
      coach: {
        status: status === 'pending' ? 'pending' : status === 'completed' ? 'completed' : 'accepted',
        acceptedAt: status !== 'pending' ? new Date(date.getTime() - 2 * day) : undefined,
        completedAt: status === 'completed' ? date : undefined,
      },
      analytics: {
        duration: status === 'completed' ? 60 : undefined,
        value: sessionPrice,
        commission: Math.round(sessionPrice * 0.15),
        platformEarnings: Math.round(sessionPrice * 0.15),
      },
    });
    count++;
  }
  return count;
}

async function seedOrders() {
  let count = 0;
  const statuses = ['pending', 'confirmed', 'processing', 'delivered', 'delivered', 'in_transit', 'cancelled'];
  for (let i = 0; i < 12; i++) {
    const playerIdx = rand(0, 39);
    const storeIdx = rand(0, 4);
    const productIdx = storeIdx * 8 + rand(0, 7);
    const catalog = PRODUCT_CATALOG[productIdx % PRODUCT_CATALOG.length];
    const qty = rand(1, 3);
    const itemTotal = catalog.selling * qty;
    const shipCharge = itemTotal > 1000 ? 0 : 60;
    const totalAmount = itemTotal + shipCharge;
    const status = statuses[i % statuses.length];
    const cityRec = pickCityWeighted();
    const point = cityPoint(cityRec);

    await upsert(Order, idOrder(i), {
      orderId: `OD${String(200000 + i)}`,
      userId: idUser(playerIdx),
      storeId: idStore(storeIdx),
      items: [{
        productId: idProduct(productIdx),
        name: catalog.name,
        price: { original: catalog.original, selling: catalog.selling },
        quantity: qty,
        total: itemTotal,
      }],
      totalAmount,
      shipping: {
        address: {
          street: `Flat ${rand(101, 1801)}, ${cityRec.name}`,
          city: cityRec.name,
          state: cityRec.state,
          pincode: cityRec.pincode,
          coordinates: [point.lng, point.lat],
        },
        charges: shipCharge,
        method: 'standard',
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      },
      payment: {
        method: pick(['upi', 'card', 'cod', 'wallet']),
        status: status === 'delivered' ? 'completed' : status === 'cancelled' ? 'refunded' : 'pending',
        amount: totalAmount,
        transactionId: `TXN${String(rand(100000, 999999))}`,
        gateway: 'razorpay',
      },
      status,
      analytics: {
        value: totalAmount,
        commission: Math.round(totalAmount * 0.1),
        platformEarnings: Math.round(totalAmount * 0.1),
      },
    });
    count++;
  }
  return count;
}

async function seedReviews() {
  let count = 0;
  const reviewPool = [
    { rating: 5, comment: 'Bahut accha coach hai, technique smooth ho gayi 2 sessions me.', tags: ['punctual', 'patient', 'knowledgeable'] },
    { rating: 4, comment: 'Good experience overall. Slight delay in start but session worth it.', tags: ['knowledgeable'] },
    { rating: 5, comment: 'Product quality top class. Delivery was same day.', tags: ['quality', 'fast-delivery'] },
    { rating: 4, comment: 'Decent product, packaging could be better.', tags: ['quality'] },
    { rating: 3, comment: 'Tournament was okay but scheduling chaotic.', tags: ['organisation'] },
    { rating: 5, comment: 'Marine Lines T20 was super organised, will join again!', tags: ['organisation', 'fun'] },
    { rating: 5, comment: 'Coach explains drills clearly, kid loves the sessions.', tags: ['patient', 'kids-friendly'] },
    { rating: 4, comment: 'Store has wide range. Prices fair.', tags: ['value'] },
  ];
  for (let i = 0; i < 20; i++) {
    const r = reviewPool[i % reviewPool.length];
    const reviewerIdx = rand(0, 39);
    const reviewType = i % 3 === 0 ? 'coach' : i % 3 === 1 ? 'store' : 'tournament';
    let revieweeId, service, serviceId;
    if (reviewType === 'coach') {
      revieweeId = idCoachUser(rand(0, 9));
      service = 'coach';
      serviceId = idCoach(rand(0, 9));
    } else if (reviewType === 'store') {
      revieweeId = idStoreUser(rand(0, 4));
      service = 'store';
      serviceId = idStore(rand(0, 4));
    } else {
      revieweeId = idCoachUser(rand(0, 9)); // organiser
      service = 'tournament';
      serviceId = idTournament(rand(0, 4));
    }

    await upsert(Review, idReview(i), {
      reviewId: `RV${String(300000 + i)}`,
      reviewer: {
        userId: idUser(reviewerIdx),
        name: PLAYER_NAMES[reviewerIdx % PLAYER_NAMES.length],
        role: 'user',
      },
      reviewee: {
        userId: revieweeId,
        role: reviewType === 'store' ? 'seller' : 'coach',
      },
      service,
      serviceId,
      rating: r.rating,
      title: r.rating >= 4 ? 'Recommended' : 'Could be better',
      comment: r.comment,
      tags: r.tags,
      verified: true,
      status: 'approved',
      isPublic: true,
    });
    count++;
  }
  return count;
}

async function seedBanners() {
  const banners = [
    {
      title: 'Marine Lines T20 - Register Now',
      subtitle: 'Prize pool 50,000. Limited slots.',
      image: 'https://placehold.co/1200x400/ff7a00/ffffff?text=Marine+Lines+T20',
      link: '/tournaments',
      linkType: 'tournament',
      bannerType: 'home',
      priority: 95,
    },
    {
      title: '10% off Kookaburra Equipment',
      subtitle: 'Limited time offer at partner stores',
      image: 'https://placehold.co/1200x400/c6f432/000000?text=10%25+off+Kookaburra',
      link: '/venues',
      linkType: 'product',
      bannerType: 'shop',
      priority: 80,
    },
    {
      title: 'Coach onboarding - earn from your skill',
      subtitle: 'Join PlayIndia as a coach',
      image: 'https://placehold.co/1200x400/0f172a/ffffff?text=Become+a+Coach',
      link: '/register/coach',
      linkType: 'external',
      bannerType: 'general',
      priority: 70,
    },
  ];
  let count = 0;
  for (let i = 0; i < banners.length; i++) {
    const b = banners[i];
    await upsert(Banner, idBanner(i), {
      ...b,
      status: 'active',
      targetAudience: ['all'],
      startDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      createdBy: idAdmin,
    });
    count++;
  }
  return count;
}

async function seedPlatformConfig() {
  const configs = [
    {
      key: 'commissions',
      value: { coach: 15, store: 10, delivery: 5, tournament: 20 },
    },
    {
      key: 'settings',
      value: {
        platformName: 'PlayIndia',
        currency: 'INR',
        timezone: 'Asia/Kolkata',
        supportEmail: 'support@playindia.com',
        maintenanceMode: false,
        allowRegistrations: true,
      },
    },
    {
      key: 'security',
      value: {
        twoFactorEnabled: false,
        loginNotifications: true,
        securityEmail: 'admin@playindia.com',
      },
    },
  ];
  let count = 0;
  for (const cfg of configs) {
    await PlatformConfig.updateOne(
      { key: cfg.key },
      { $set: cfg },
      { upsert: true },
    );
    count++;
  }
  return count;
}

// --- Entry -------------------------------------------------------------------
async function main() {
  const t0 = Date.now();

  if (isAtlas && !skipConfirm) {
    if (!uri) {
      console.error('No MONGODB_URI in .env. Cannot seed Atlas. Aborting.');
      process.exit(1);
    }
    console.warn('\n!!! ABOUT TO SEED ATLAS / PRODUCTION-LIKE DB !!!');
    console.warn(`URI host: ${uri.replace(/\/\/[^@]*@/, '//<redacted>@').slice(0, 80)}...`);
    console.warn('Press Ctrl+C in 5 seconds to abort.\n');
    await sleep(5000);
  }

  console.log(`> Target: ${isAtlas ? 'ATLAS (from .env)' : LOCAL_URI}`);
  console.log(`> Mode:   ${reset ? 'RESET + seed' : 'upsert (safe re-run)'}`);
  console.log('> Connecting...');

  try {
    await connect();
  } catch (e) {
    console.error('\n[fail] Could not connect to MongoDB.');
    console.error(`        ${e.message}`);
    if (!isAtlas) {
      console.error('\nTip: make sure local MongoDB is running on port 27017.');
      console.error('     On Windows: `net start MongoDB`  or run `mongod` manually.');
      console.error('     Or pass --target=atlas to use the Atlas URI from .env.');
    }
    process.exit(1);
  }

  await maybeReset();

  console.log('> Seeding admin...');
  const admins = await seedAdmin();
  console.log('> Seeding 40 players...');
  const players = await seedPlayers();
  console.log('> Seeding 10 coaches...');
  const coachRes = await seedCoaches();
  console.log('> Seeding 5 stores...');
  const storeRes = await seedStores();
  console.log('> Seeding 40 products...');
  const products = await seedProducts();
  console.log('> Seeding 4 delivery partners...');
  const deliveryRes = await seedDelivery();
  console.log('> Seeding 5 tournaments...');
  const tournaments = await seedTournaments();
  console.log('> Seeding 15 bookings...');
  const bookings = await seedBookings();
  console.log('> Seeding 12 orders...');
  const orders = await seedOrders();
  console.log('> Seeding 20 reviews...');
  const reviews = await seedReviews();
  console.log('> Seeding 3 banners...');
  const banners = await seedBanners();
  console.log('> Seeding 3 platform configs...');
  const platformConfigs = await seedPlatformConfig();

  const totalUsers = players + coachRes.users + storeRes.users + deliveryRes.users + admins;
  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);

  console.log('\n=== Seed summary ===');
  console.log(`OK Seeded ${totalUsers} users (${admins} admin + ${players} players + ${coachRes.users} coaches + ${storeRes.users} stores + ${deliveryRes.users} delivery)`);
  console.log(`OK Seeded ${coachRes.profiles} coach profiles`);
  console.log(`OK Seeded ${storeRes.stores} stores * ${products} products`);
  console.log(`OK Seeded ${deliveryRes.profiles} delivery profiles`);
  console.log(`OK Seeded ${tournaments} tournaments`);
  console.log(`OK Seeded ${bookings} bookings * ${orders} orders * ${reviews} reviews`);
  console.log(`OK Seeded ${banners} banners * ${platformConfigs} platform configs`);
  console.log(`Target: ${isAtlas ? '(Atlas from .env)' : LOCAL_URI}`);
  console.log(`Done in ${elapsed}s`);
  console.log('\nLogins:');
  console.log(`  Admin   : admin@playindia.com / ${ADMIN_PASSWORD}`);
  console.log(`  Players : player1@playindia.test ... player40@playindia.test / ${SEED_PASSWORD}`);
  console.log(`  Coaches : coach1@playindia.test  ... coach10@playindia.test  / ${SEED_PASSWORD}`);
  console.log(`  Sellers : seller1@playindia.test ... seller5@playindia.test  / ${SEED_PASSWORD}`);
  console.log(`  Delivery: delivery1@playindia.test ... delivery4@playindia.test / ${SEED_PASSWORD}`);

  await mongoose.disconnect();
  process.exit(0);
}

main().catch(async (err) => {
  console.error('\n[seed fatal]', err);
  try { await mongoose.disconnect(); } catch (_) { /* noop */ }
  process.exit(1);
});
