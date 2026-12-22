import type { BeforeAfterCase } from '../components/BeforeAfterSlider';

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_living_room_1797939715547.jpg',
  kitchen: '/src/assets/images/kitchen_after_real_1797940380356.jpg',
  kitchenBefore: '/src/assets/images/kitchen_before_real_1797940380492.jpg',
  bathroom: '/src/assets/images/bath_split_after.jpg',
  bathroomBefore: '/src/assets/images/bath_split_before.jpg',
  bathroomHeavyBefore: '/src/assets/images/bath_before_real_1797940378246.jpg',
  sofa: '/src/assets/images/sofa_after_real_1797940381239.jpg',
  sofaBefore: '/src/assets/images/sofa_before_real_1797940381823.jpg',
  postRenovation: '/src/assets/images/post_renovation_clean_1797939717674.jpg',
  equipment: '/src/assets/images/cleaning_equipment_team_1797939718239.jpg',
} as const;

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'ba-kitchen',
    title: 'Modular Kitchen & Chimney Degreasing – RS Puram',
    service: 'Kitchen Deep Cleaning',
    locality: 'RS Puram',
    duration: '3.5 hrs',
    beforeImage: IMAGES.kitchenBefore,
    afterImage: IMAGES.kitchen,
    beforeAlt:
      'Before deep cleaning: greasy stainless steel chimney hood, oil-stained wall tiles, and dirty gas stove in a Coimbatore kitchen',
    afterAlt:
      'After deep cleaning: spotless gleaming chimney hood, grease-free tiles, and polished black granite countertop in Coimbatore',
    problem: 'Baked-on oil film across chimney baffles, backsplash splatters, and greasy burner rings.',
    result: 'Food-safe citrus degreasing and steam restored steel shine and spotless granite.',
    objectPosition: 'object-center',
  },
  {
    id: 'ba-bathroom',
    title: 'Hard-Water Shower Glass Descaling – Peelamedu',
    service: 'Bathroom Descaling',
    locality: 'Peelamedu',
    duration: '1.5 hrs',
    beforeImage: IMAGES.bathroomBefore,
    afterImage: IMAGES.bathroom,
    beforeAlt:
      'Before bathroom descaling: cloudy white borewell hard-water calcium spots on frameless glass shower partition in Coimbatore',
    afterAlt:
      'After bathroom descaling: crystal-clear frameless shower glass and gleaming chrome rainfall shower in Coimbatore',
    problem: 'Cloudy borewell limescale streaks across toughened glass and dull spotted chrome.',
    result: 'Non-corrosive organic descaling cleared mineral film without etching the glass.',
    objectPosition: 'object-[50%_46%]',
  },
  {
    id: 'ba-sofa',
    title: 'Fabric Sofa Steam Stain Removal – Saibaba Colony',
    service: 'Sofa Steam Cleaning',
    locality: 'Saibaba Colony',
    duration: '2 hrs',
    beforeImage: IMAGES.sofaBefore,
    afterImage: IMAGES.sofa,
    beforeAlt:
      'Before sofa cleaning: warm grey 3-seater fabric sofa with dark coffee spill stain and darkened armrests in Coimbatore home',
    afterAlt:
      'After sofa steam extraction: bright spotless warm grey fabric sofa with coffee stain completely removed in Coimbatore',
    problem: 'Set-in coffee spill on center cushion, darkened armrests, and trapped fine dust.',
    result: 'Enzyme pre-treatment and low-moisture steam extraction dried evenly in under 4 hours.',
    objectPosition: 'object-center',
  },
];

export const BUSINESS_INFO = {
  name: 'Kovai Pure',
  tagline: 'Deep Cleaning Services in Coimbatore',
  phoneDisplay: '+91 422 254 0192',
  phoneHref: 'tel:+914222540192',
  mobileDisplay: '+91 98422 50192',
  email: 'hello@kovaipure.in',
  address: '184 DB Road, RS Puram, Coimbatore, Tamil Nadu 641002',
  hours: 'Monday – Sunday · 7:00 AM – 8:00 PM',
  serviceAreaSummary: 'Zero travel surcharge inside Coimbatore Corporation limits',
} as const;

export const COIMBATORE_LOCALITIES = [
  'RS Puram',
  'Race Course',
  'Peelamedu',
  'Saibaba Colony',
  'Gandhipuram',
  'Saravanampatti',
  'Singanallur',
  'Vadavalli',
  'Avinashi Road',
  'Ramanathapuram',
  'Hopes College',
  'Thudiyalur',
  'Kuniyamuthur',
  'Kovaipudur',
] as const;

export type ServiceCategory = 'all' | 'residential' | 'specialized' | 'commercial';

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  shortName: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  description: string;
  startingPrice: number;
  unitLabel: string;
  duration: string;
  frequency: string;
  image: string;
  imageAlt: string;
  inclusions: string[];
  idealFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'full-home',
    index: '01',
    name: 'Full Home Deep Cleaning',
    shortName: 'Full Home',
    category: 'residential',
    categoryLabel: 'Residential',
    summary:
      'Top-to-bottom sanitization covering vitrified floors, ceiling fans, window tracks, bathrooms, and kitchen surfaces.',
    description:
      'Built for Coimbatore apartments and independent villas dealing with fine red-soil dust and seasonal buildup. Our uniformed crew uses single-disc floor scrubbers, HEPA-13 vacuums, and biodegradable degreasers across every room.',
    startingPrice: 2800,
    unitLabel: 'starting · 1BHK',
    duration: '4 – 8 hrs',
    frequency: 'Every 4–6 months',
    image: IMAGES.heroLiving,
    imageAlt: 'Spotless sunlit minimalist living room in Coimbatore after full home deep cleaning',
    inclusions: [
      'Mechanized floor scrubbing and corner detailing',
      'Sliding glass doors, mesh frames, and red-soil track vacuuming',
      'Dry dusting of walls, wardrobes, switchboards, and ceiling fans',
      'Complete bathroom descaling and fixture polishing',
      'Exterior kitchen cabinet degreasing, platform, and sink sanitization',
    ],
    idealFor: 'Occupied 1BHK–4BHK flats, gated villas, festive preparation',
  },
  {
    id: 'kitchen-chimney',
    index: '02',
    name: 'Modular Kitchen & Chimney Degreasing',
    shortName: 'Kitchen & Chimney',
    category: 'specialized',
    categoryLabel: 'Specialized',
    summary:
      'Food-safe degreasing of baffle filters, stainless steel chimneys, glass backsplashes, and cabinet interiors.',
    description:
      'Indian cooking leaves stubborn oil film inside chimneys, above stove backsplashes, and along cabinet hinges. We strip baked-on grease using plant-based citrus solvents and pressurized steam without harsh caustic fumes.',
    startingPrice: 1650,
    unitLabel: 'per kitchen',
    duration: '2.5 – 4 hrs',
    frequency: 'Every 3–4 months',
    image: IMAGES.kitchen,
    imageAlt: 'Gleaming modular kitchen with spotless chimney and quartz countertop after degreasing',
    inclusions: [
      'Chimney baffle filter soaking and hood degreasing',
      'Interior and exterior wipe-down of modular trolleys and shelves',
      'Hob burner detailing, backsplash tile and grout degreasing',
      'Quartz/granite countertop, sink, and drain trap sanitization',
      'Exhaust fan blade cleaning and appliance exterior polishing',
    ],
    idealFor: 'Modular kitchens, heavy daily cooking households, rentals',
  },
  {
    id: 'bathroom-descaling',
    index: '03',
    name: 'Bathroom Hard-Water Descaling',
    shortName: 'Bathroom Descaling',
    category: 'specialized',
    categoryLabel: 'Specialized',
    summary:
      'Restores cloudy shower glass, chrome faucets, and tile grout affected by Coimbatore borewell hard water.',
    description:
      'Siruvani and borewell mixed water leaves chalky calcium deposits on glass partitions and stainless fittings. Our non-corrosive organic descalers lift limescale safely while sanitizing drains, vents, and porcelainware.',
    startingPrice: 699,
    unitLabel: 'per bathroom',
    duration: '60 – 90 mins',
    frequency: 'Every 2–3 months',
    image: IMAGES.bathroom,
    imageAlt: 'Minimalist bathroom with crystal clear shower glass and descaled chrome fixtures',
    inclusions: [
      'Hard-water stain removal from frameless shower glass and mirrors',
      'Non-acidic polishing of brushed chrome, brass, and rainfall fixtures',
      'Tile grout scrubbing and floor trap disinfection',
      'WC bowl, flush plate, vanity basin, and underside sanitization',
      'Exhaust fan and window louver dust removal',
    ],
    idealFor: 'Master baths, glass enclosures, apartments with borewell supply',
  },
  {
    id: 'sofa-mattress',
    index: '04',
    name: 'Sofa & Mattress Steam Extraction',
    shortName: 'Sofa & Mattress',
    category: 'specialized',
    categoryLabel: 'Specialized',
    summary:
      'Low-moisture hot water extraction removing dust mites, perspiration stains, pet dander, and deep fabric odors.',
    description:
      'Designed to dry quickly in Coimbatore’s indoor conditions. We test colorfastness first, apply an enzyme pre-spray for coffee or food marks, gently agitate seams, and extract soil deep from cushion foam.',
    startingPrice: 1100,
    unitLabel: '3-seater sofa',
    duration: '1.5 – 2.5 hrs',
    frequency: 'Every 6 months',
    image: IMAGES.sofa,
    imageAlt: 'Technician using steam extraction nozzle on light grey fabric sofa',
    inclusions: [
      'High-suction dry HEPA vacuuming of crevices and piping',
      'Targeted spot treatment for stains, collars, and armrest oils',
      'Low-moisture hot-water shampooing and foam extraction',
      'High-temperature steam sanitization for odor and allergen reduction',
      'Fast air-dry finish ready for use within 3–4 hours',
    ],
    idealFor: 'Fabric sofas, dining chairs, single/king mattresses, area rugs',
  },
  {
    id: 'post-renovation',
    index: '05',
    name: 'Post-Renovation & Move-In Cleaning',
    shortName: 'Post-Renovation',
    category: 'residential',
    categoryLabel: 'Residential',
    summary:
      'Removal of paint flecks, cement haze, carpentry sawdust, and masking tape residue before you shift furniture.',
    description:
      'Ideal for new handovers across Peelamedu, Saravanampatti, and Avinashi Road apartments. We lift fine POP dust from ceiling coves, sticker glue from UPVC windows, and grout haze from newly laid porcelain tiles.',
    startingPrice: 4500,
    unitLabel: 'empty 2BHK',
    duration: '6 – 9 hrs',
    frequency: 'One-time handover',
    image: IMAGES.postRenovation,
    imageAlt: 'Freshly cleaned empty modern apartment with sparkling floors and balcony glass',
    inclusions: [
      'Fine cement dust and POP powder extraction with industrial vacuums',
      'Safe blade scraping of paint droplets and putty from tiles and glass',
      'Interior cleaning of newly built wardrobes, lofts, and drawers',
      'UPVC window channel, grill, and balcony glass adhesive removal',
      'Sanitization of bathrooms, kitchen platform, and lighting fixtures',
    ],
    idealFor: 'New apartment handovers, post-painting resets, tenant move-ins',
  },
  {
    id: 'commercial-office',
    index: '06',
    name: 'Office & Commercial Deep Cleaning',
    shortName: 'Office Cleaning',
    category: 'commercial',
    categoryLabel: 'Commercial',
    summary:
      'After-hours and weekend deep sanitization for IT studios, clinics, boutiques, and workspaces across Coimbatore.',
    description:
      'Keep client-facing reception areas, glass cabins, ergonomic seating, and pantry stations immaculate without interrupting weekday workflows. Scheduled on Saturday/Sunday or post-8 PM shifts.',
    startingPrice: 3800,
    unitLabel: 'up to 1,000 sq. ft.',
    duration: '4 – 8 hrs',
    frequency: 'Monthly / Quarterly',
    image: IMAGES.equipment,
    imageAlt: 'Organized eco-friendly cleaning bottles, microfiber cloths, and HEPA vacuum nozzle',
    inclusions: [
      'Workstation desk, cable tray, and ergonomic chair sanitization',
      'Conference room glass partition polishing and smudge removal',
      'Pantry degreasing, microwave/fridge wipe-down, and restroom descaling',
      'Carpet/tile machine scrubbing and reception floor buffing',
      'High-touch switchplate, biometric door, and handrail disinfection',
    ],
    idealFor: 'Offices along Avinashi Road & Saravanampatti, dental clinics, studios',
  },
];

export interface PricingTier {
  property: string;
  approxArea: string;
  furnishedRate: string;
  emptyRate: string;
  crewSize: string;
  duration: string;
}

export const PRICING_TABLE: PricingTier[] = [
  {
    property: '1BHK Apartment',
    approxArea: '550 – 750 sq. ft.',
    furnishedRate: '₹2,800',
    emptyRate: '₹2,300',
    crewSize: '2 specialists',
    duration: '3.5 – 4.5 hrs',
  },
  {
    property: '2BHK Apartment',
    approxArea: '900 – 1,250 sq. ft.',
    furnishedRate: '₹4,200',
    emptyRate: '₹3,400',
    crewSize: '3 specialists',
    duration: '4.5 – 6 hrs',
  },
  {
    property: '3BHK Apartment',
    approxArea: '1,350 – 1,800 sq. ft.',
    furnishedRate: '₹5,800',
    emptyRate: '₹4,500',
    crewSize: '4 specialists',
    duration: '6 – 8 hrs',
  },
  {
    property: '4BHK / Duplex Villa',
    approxArea: '2,200 – 3,200 sq. ft.',
    furnishedRate: '₹8,400',
    emptyRate: '₹6,800',
    crewSize: '5 specialists',
    duration: '8 – 10 hrs',
  },
  {
    property: 'Commercial / Office',
    approxArea: 'Per sq. ft. rate',
    furnishedRate: '₹4 / sq. ft.',
    emptyRate: '₹3 / sq. ft.',
    crewSize: 'Scaled team',
    duration: 'Custom shift',
  },
];

export type GalleryCategory = 'all' | 'living' | 'kitchen' | 'bathroom' | 'commercial';

export interface GalleryItem {
  id: string;
  title: string;
  locality: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  propertyMeta: string;
  duration: string;
  image: string;
  alt: string;
  beforeIssue: string;
  outcome: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sunlit Courtyard Living Room',
    locality: 'Race Course',
    category: 'living',
    categoryLabel: 'Living & Bedrooms',
    propertyMeta: '4BHK Independent Villa',
    duration: '7.5 hrs',
    image: IMAGES.heroLiving,
    alt: 'Cleaned sunlit living room with honed vitrified tile floor in Race Course Coimbatore',
    beforeIssue: 'Fine dust film on honed flooring, smudged sliding glass panels, and clogged track channels.',
    outcome: 'Restored satin floor sheen and crystal-clear courtyard views with streak-free zero-residue finish.',
  },
  {
    id: 'gal-2',
    title: 'Modular Kitchen & Hood Reset',
    locality: 'RS Puram',
    category: 'kitchen',
    categoryLabel: 'Kitchens',
    propertyMeta: '3BHK Apartment',
    duration: '3.5 hrs',
    image: IMAGES.kitchen,
    alt: 'Spotless stainless chimney and white quartz countertop in RS Puram Coimbatore kitchen',
    beforeIssue: 'Sticky cooking oil buildup on chimney baffles, dull glass backsplash, and yellowed grout seams.',
    outcome: 'Fully degreased steel hood, food-safe sanitized quartz counters, and spotless sink fixtures.',
  },
  {
    id: 'gal-3',
    title: 'Frameless Glass Bath Descaling',
    locality: 'Peelamedu',
    category: 'bathroom',
    categoryLabel: 'Bathrooms',
    propertyMeta: 'Master Ensuite',
    duration: '1.5 hrs',
    image: IMAGES.bathroom,
    alt: 'Descaled frameless glass shower and chrome faucet in Peelamedu bathroom',
    beforeIssue: 'Dense borewell limescale crusting across frameless glass and dull rainfall showerhead.',
    outcome: 'Removed calcium deposits cleanly without etching glass or tarnishing chrome plating.',
  },
  {
    id: 'gal-4',
    title: 'Linen Sofa Steam Extraction',
    locality: 'Saibaba Colony',
    category: 'living',
    categoryLabel: 'Living & Bedrooms',
    propertyMeta: 'L-Shape Fabric Sofa',
    duration: '2 hrs',
    image: IMAGES.sofa,
    alt: 'Technician steam extracting warm grey fabric sofa in Saibaba Colony home',
    beforeIssue: 'Coffee spills, dark armrest wear, and trapped allergen dust inside deep cushion seams.',
    outcome: 'Evenly brightened upholstery fabric with dry-to-touch finish in under 4 hours.',
  },
  {
    id: 'gal-5',
    title: 'Post-Handover Apartment Polish',
    locality: 'Saravanampatti',
    category: 'commercial',
    categoryLabel: 'Handover & Spaces',
    propertyMeta: 'Empty 3BHK Flat',
    duration: '6.5 hrs',
    image: IMAGES.postRenovation,
    alt: 'Post-renovation cleaned empty apartment overlooking trees in Saravanampatti',
    beforeIssue: 'White cement haze on tile floors, paint specks near skirting, and sticker glue on balcony glass.',
    outcome: 'Turnkey move-in condition ready for wooden flooring furniture installation the same evening.',
  },
  {
    id: 'gal-6',
    title: 'Botanical Supply & HEPA Kit',
    locality: 'Gandhipuram Hub',
    category: 'commercial',
    categoryLabel: 'Handover & Spaces',
    propertyMeta: 'Standard Dispatch Protocol',
    duration: 'Every Job',
    image: IMAGES.equipment,
    alt: 'Minimalist eco-friendly cleaning bottles, folded microfiber cloths, and HEPA nozzle',
    beforeIssue: 'Cross-contamination risk from reused rags and harsh ammonia fumes in closed rooms.',
    outcome: 'Color-coded fresh microfiber cloths per room and low-VOC plant-derived formulations.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  locality: string;
  serviceUsed: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Our Race Course villa had cloudy shower glass and dust packed inside every window channel after road work outside. Four hours in, the glass looked newly installed and there was zero harsh chemical smell.',
    name: 'Meenakshi Sundaram',
    role: 'Homeowner',
    locality: 'Race Course',
    serviceUsed: 'Full Home Deep Cleaning',
  },
  {
    id: 't2',
    quote:
      'We booked Kovai Pure for a post-renovation handover in Saravanampatti before shifting furniture. They scraped off every paint drop around our balcony sliders and cleared POP dust from high loft corners.',
    name: 'Karthik Rajendran',
    role: 'Software Architect',
    locality: 'Saravanampatti',
    serviceUsed: 'Post-Renovation Cleaning',
  },
  {
    id: 't3',
    quote:
      'Our clinic on Avinashi Road schedules monthly Sunday deep cleaning. The crew arrives right at 7 AM, sanitizes waiting chairs and glass cabins quietly, and shares a clear checklist before locking up.',
    name: 'Dr. Priya Narendran',
    role: 'Managing Partner, Narendran Dental',
    locality: 'Peelamedu',
    serviceUsed: 'Office & Clinic Cleaning',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'How much does 2BHK deep cleaning cost in Coimbatore?',
    answer:
      'A complete furnished 2BHK deep cleaning in Coimbatore starts at ₹4,200 (₹3,400 if empty). This covers mechanized floor scrubbing, ceiling fans, sliding window tracks, bathrooms, and kitchen exterior degreasing with all equipment included.',
  },
  {
    question: 'How long does a full home deep cleaning take?',
    answer:
      'Depending on furnishing and buildup, a 1BHK takes 3.5 to 4.5 hours, a 2BHK takes 4.5 to 6 hours, a 3BHK takes 6 to 8 hours, and independent duplex villas take 8 to 10 hours with a dedicated 3 to 5 member team.',
  },
  {
    question: 'Can you remove Coimbatore borewell hard-water stains from bathroom glass?',
    answer:
      'Yes. Hard-water limescale is the most common concern in Peelamedu, Vadavalli, and RS Puram homes. We use controlled non-corrosive organic descalers and soft buffing pads to clear mineral buildup without scratching toughened glass or chrome fittings.',
  },
  {
    question: 'Do I need to provide buckets, vacuums, or cleaning liquids?',
    answer:
      'No. Every Kovai Pure crew arrives with HEPA-13 vacuums, single-disc scrubbers, pressurized steamers, telescopic dusters, fresh color-coded microfiber cloths, and eco-friendly formulations. We only need running water and standard electricity outlets.',
  },
  {
    question: 'What is included in your 48-hour re-clean guarantee?',
    answer:
      'If you spot any missed corner, streak, or degreasing gap within 48 hours of service completion, send us a quick message or call +91 422 254 0192. A supervisor will revisit your Coimbatore address to rectify it at zero additional cost.',
  },
  {
    question: 'Which areas of Coimbatore do you serve without extra travel fees?',
    answer:
      'We cover RS Puram, Race Course, Peelamedu, Saibaba Colony, Gandhipuram, Saravanampatti, Singanallur, Vadavalli, Avinashi Road, Ramanathapuram, Hopes College, Thudiyalur, Kuniyamuthur, and Kovaipudur with no travel surcharge.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Request a Deep Cleaning Quote',
    description:
      'Choose your home size, locality, and target areas online or by phone to receive a transparent flat-rate estimate.',
  },
  {
    step: '02',
    title: 'Trained Cleaning Crew Arrival',
    description:
      'A background-verified team arrives at your slot with HEPA vacuums, steam units, fresh cloths, and low-VOC agents.',
  },
  {
    step: '03',
    title: 'Final Room-by-Room Inspection',
    description:
      'Before leaving, the team lead walks room by room with you to inspect grout, glass, chimney baffles, and window tracks.',
  },
];
