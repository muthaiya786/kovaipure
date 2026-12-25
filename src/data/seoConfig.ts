export const SITE_BRAND = 'Kovai Pure';
export const DEFAULT_SITE_ORIGIN = 'https://kovaipure.vercel.app';

export const ROUTES = {
  home: '/',
  about: '/about-deep-cleaning-company-coimbatore',
  services: '/deep-cleaning-services-coimbatore',
  gallery: '/deep-cleaning-before-after-gallery-coimbatore',
  contact: '/book-deep-cleaning-coimbatore',
} as const;

export const LEGACY_REDIRECTS = [
  { from: '/about', to: ROUTES.about },
  { from: '/services', to: ROUTES.services },
  { from: '/gallery', to: ROUTES.gallery },
  { from: '/contact', to: ROUTES.contact },
] as const;

export interface PageSeoMeta {
  key: 'home' | 'about' | 'services' | 'gallery' | 'contact';
  path: string;
  sitemapFile: string;
  breadcrumbLabel: string;
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  ogImage: string;
  sectionHeading: string;
  sectionIntro: string;
  topics: { label: string; to: string; note: string }[];
}

export const PAGE_SEO: Record<PageSeoMeta['key'], PageSeoMeta> = {
  home: {
    key: 'home',
    path: ROUTES.home,
    sitemapFile: 'sitemap-home.xml',
    breadcrumbLabel: 'Home',
    title: 'Deep Cleaning Services in Coimbatore | Kovai Pure',
    description:
      'Eco-friendly home, kitchen, bathroom, sofa & office deep cleaning services in Coimbatore. Transparent pricing, trained staff, and 48-hour guarantee.',
    primaryKeyword: 'Deep Cleaning Services in Coimbatore',
    secondaryKeywords: [
      'home deep cleaning Coimbatore',
      'full house cleaning services RS Puram',
      'villa deep cleaning Race Course',
      'eco-friendly cleaners Peelamedu',
      'professional housekeeping Coimbatore',
      'apartment deep cleaning Saibaba Colony',
      'deep cleaning near me Coimbatore',
      'house sanitization services Coimbatore',
      'affordable deep cleaning Coimbatore',
      'borewell hard water stain removal Coimbatore',
      'red soil dust cleaning homes Coimbatore',
      'HEPA vacuum home cleaning Tamil Nadu',
    ],
    ogImage: '/src/assets/images/hero_living_room_1797939715547.jpg',
    sectionHeading: 'Targeted Deep Cleaning Specialties in Coimbatore',
    sectionIntro:
      'Explore dedicated cleaning programs built around the dust, hard-water, and kitchen maintenance needs of Coimbatore homes and offices.',
    topics: [
      {
        label: 'Home Deep Cleaning Coimbatore',
        to: ROUTES.services,
        note: '1BHK, 2BHK, 3BHK flats and duplex villas',
      },
      {
        label: 'Kitchen & Chimney Degreasing',
        to: `${ROUTES.contact}?service=${encodeURIComponent('Modular Kitchen & Chimney Degreasing')}`,
        note: 'Baffle filters, gas hob & granite polishing',
      },
      {
        label: 'Bathroom Hard-Water Descaling',
        to: `${ROUTES.contact}?service=${encodeURIComponent('Bathroom Hard-Water Descaling')}`,
        note: 'Borewell limescale removal for glass & chrome',
      },
      {
        label: 'Sofa & Mattress Steam Cleaning',
        to: `${ROUTES.contact}?service=${encodeURIComponent('Sofa & Mattress Steam Extraction')}`,
        note: 'Low-moisture extraction & stain removal',
      },
      {
        label: 'Before & After Proof Gallery',
        to: ROUTES.gallery,
        note: 'Real Coimbatore apartment transformations',
      },
      {
        label: 'Book Deep Cleaning Online',
        to: ROUTES.contact,
        note: 'Instant rate estimator & RS Puram dispatch',
      },
    ],
  },
  about: {
    key: 'about',
    path: ROUTES.about,
    sitemapFile: 'sitemap-about.xml',
    breadcrumbLabel: 'About Us',
    title: 'Best Deep Cleaning Company in Coimbatore | About Kovai Pure',
    description:
      'Meet Kovai Pure, a trusted deep cleaning company in Coimbatore with background-verified staff, HEPA-13 vacuums, and eco-friendly cleaning agents.',
    primaryKeyword: 'Best Deep Cleaning Company in Coimbatore',
    secondaryKeywords: [
      'verified cleaning crew Coimbatore',
      'eco-friendly house cleaning company RS Puram',
      'HEPA-13 home sanitization Coimbatore',
      'non-toxic deep cleaning agents',
      'salaried housekeeping professionals Tamil Nadu',
      'trusted cleaning agency Coimbatore',
      'local deep cleaning specialists RS Puram',
      'safe cleaning for kids and pets Coimbatore',
      'single disc rotary floor scrubber cleaning',
      'pressurized dry vapor steam sanitization',
      'color coded microfiber cleaning protocol',
      'plant based citrus kitchen degreaser',
    ],
    ogImage: '/src/assets/images/cleaning_equipment_team_1797939718239.jpg',
    sectionHeading: 'Core Cleaning Credentials & Service Focus',
    sectionIntro:
      'Every crew operates from our RS Puram supply hub using calibrated machines and surface-safe formulations.',
    topics: [
      {
        label: 'Trained Local Technicians',
        to: ROUTES.contact,
        note: 'Full-time staff serving 14 Coimbatore areas',
      },
      {
        label: 'Residential & Villa Packages',
        to: ROUTES.services,
        note: 'Transparent INR rates with equipment included',
      },
      {
        label: 'Verified Before & After Results',
        to: ROUTES.gallery,
        note: 'Documented finishes across Peelamedu & RS Puram',
      },
      {
        label: 'Low-VOC Cleaning Protocol',
        to: ROUTES.home,
        note: 'Safe for children, elders & indoor pets',
      },
    ],
  },
  services: {
    key: 'services',
    path: ROUTES.services,
    sitemapFile: 'sitemap-services.xml',
    breadcrumbLabel: 'Services & Rates',
    title: 'House & Office Deep Cleaning Services Coimbatore | Rates',
    description:
      'Compare transparent prices for 1BHK–4BHK home deep cleaning, kitchen chimney degreasing, bathroom descaling, sofa steam & office cleaning in Coimbatore.',
    primaryKeyword: 'House & Office Deep Cleaning Services Coimbatore',
    secondaryKeywords: [
      '2BHK deep cleaning cost Coimbatore',
      '1BHK house cleaning price Coimbatore',
      '3BHK villa deep cleaning rates Coimbatore',
      'modular kitchen chimney cleaning Coimbatore',
      'bathroom descaling services Peelamedu',
      'sofa steam cleaning price Coimbatore',
      'mattress sanitization Coimbatore',
      'post-renovation cleaning Saravanampatti',
      'move-in cleaning services Coimbatore',
      'commercial office cleaning Avinashi Road',
      'GST office sanitization Coimbatore',
      'occupied vs empty house cleaning price',
      'deep cleaning vs regular housekeeping',
    ],
    ogImage: '/src/assets/images/kitchen_after_real_1797940380356.jpg',
    sectionHeading: 'Popular Coimbatore Deep Cleaning Searches',
    sectionIntro:
      'Direct booking links for our most requested residential, specialized, and commercial deep cleaning packages.',
    topics: [
      {
        label: '1BHK & 2BHK Deep Cleaning Rates',
        to: `${ROUTES.contact}?service=${encodeURIComponent('Full Home Deep Cleaning')}`,
        note: 'Starting from ₹2,800 · machines included',
      },
      {
        label: 'Chimney & Gas Stove Degreasing',
        to: `${ROUTES.contact}?service=${encodeURIComponent('Modular Kitchen & Chimney Degreasing')}`,
        note: 'Starting from ₹1,650 per kitchen',
      },
      {
        label: 'Hard-Water Bathroom Descaling',
        to: `${ROUTES.contact}?service=${encodeURIComponent('Bathroom Hard-Water Descaling')}`,
        note: 'Starting from ₹699 per bathroom',
      },
      {
        label: 'Post-Renovation Move-In Clean',
        to: `${ROUTES.contact}?service=${encodeURIComponent('Post-Renovation & Move-In Cleaning')}`,
        note: 'Cement haze, POP dust & paint speck removal',
      },
      {
        label: 'Weekend Office Deep Cleaning',
        to: `${ROUTES.contact}?service=${encodeURIComponent('Office & Commercial Deep Cleaning')}`,
        note: 'IT studios & clinics across Saravanampatti',
      },
    ],
  },
  gallery: {
    key: 'gallery',
    path: ROUTES.gallery,
    sitemapFile: 'sitemap-gallery.xml',
    breadcrumbLabel: 'Before & After Gallery',
    title: 'Before & After Deep Cleaning Coimbatore | Real Results',
    description:
      'View unedited before and after deep cleaning photos from Coimbatore apartments: kitchen chimney degreasing, hard-water glass descaling & sofa cleaning.',
    primaryKeyword: 'Before and After Deep Cleaning Coimbatore',
    secondaryKeywords: [
      'kitchen degreasing before and after photos',
      'bathroom hard-water stain removal results',
      'sofa coffee stain removal Coimbatore',
      'real apartment cleaning gallery RS Puram',
      'post-handover flat cleaning Peelamedu',
      'chimney cleaning before after Coimbatore',
      'deep cleaning results Saibaba Colony',
      'villa cleaning portfolio Race Course',
      'shower glass limescale removal proof',
      'upholstery low moisture extraction results',
      'vitrified floor polishing before after',
    ],
    ogImage: '/src/assets/images/bath_split_after.jpg',
    sectionHeading: 'Explore Cleaning Results by Service Type',
    sectionIntro:
      'Every photograph represents real residential dirt, borewell limescale, and cooking oil conditions common across Coimbatore.',
    topics: [
      {
        label: 'Modular Kitchen Results – RS Puram',
        to: `${ROUTES.contact}?service=${encodeURIComponent('Modular Kitchen & Chimney Degreasing')}`,
        note: 'Grease-free steel baffle chimney restoration',
      },
      {
        label: 'Bathroom Glass Descaling – Peelamedu',
        to: `${ROUTES.contact}?service=${encodeURIComponent('Bathroom Hard-Water Descaling')}`,
        note: 'Crystal-clear toughened shower enclosure',
      },
      {
        label: 'Fabric Sofa Cleaning – Saibaba Colony',
        to: `${ROUTES.contact}?service=${encodeURIComponent('Sofa & Mattress Steam Extraction')}`,
        note: 'Deep coffee spill extraction & fast dry',
      },
      {
        label: 'Compare All Deep Cleaning Rates',
        to: ROUTES.services,
        note: 'Flat-rate pricing for apartments & villas',
      },
    ],
  },
  contact: {
    key: 'contact',
    path: ROUTES.contact,
    sitemapFile: 'sitemap-contact.xml',
    breadcrumbLabel: 'Book Deep Cleaning',
    title: 'Book Deep Cleaning in Coimbatore | Free Quote & Estimator',
    description:
      'Calculate an instant deep cleaning estimate and book verified home, kitchen, bathroom, sofa, or office cleaners anywhere in Coimbatore. Call +91 422 254 0192.',
    primaryKeyword: 'Book Deep Cleaning in Coimbatore',
    secondaryKeywords: [
      'deep cleaning quote Coimbatore',
      'home cleaning booking RS Puram',
      'deep cleaning price calculator Coimbatore',
      'schedule house cleaners Peelamedu',
      'cleaning service contact number Coimbatore',
      'same week deep cleaning Saravanampatti',
      'weekend office cleaning booking Coimbatore',
      'house cleaning estimate Singanallur',
      'deep cleaning WhatsApp quote Coimbatore',
      'zero travel surcharge cleaners Coimbatore',
      'morning shift deep cleaning booking',
    ],
    ogImage: '/src/assets/images/sofa_after_real_1797940381239.jpg',
    sectionHeading: 'Fast Booking Across Coimbatore Neighborhoods',
    sectionIntro:
      'Zero travel surcharge within Coimbatore Corporation limits with morning, afternoon, and weekend commercial slots.',
    topics: [
      {
        label: 'Review Full Home Cleaning Inclusions',
        to: ROUTES.services,
        note: 'Check every room checklist before booking',
      },
      {
        label: 'See Real Before & After Transformations',
        to: ROUTES.gallery,
        note: 'Compare grease, limescale & stain outcomes',
      },
      {
        label: 'Why Homeowners Choose Kovai Pure',
        to: ROUTES.about,
        note: 'Verified salaried crew & 48-hour guarantee',
      },
      {
        label: 'Read Deep Cleaning FAQs',
        to: ROUTES.home,
        note: 'Pricing, drying time & chemical safety answers',
      },
    ],
  },
};
