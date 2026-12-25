export interface ContentBlock {
  subheading: string;
  body: string;
  bullets?: string[];
}

export interface ComparisonRow {
  feature: string;
  optionA: string;
  optionB: string;
  kovaiPure: string;
}

export interface LocalInsightCard {
  area: string;
  propertyType: string;
  commonChallenge: string;
  recommendedSolution: string;
}

export interface ProductDetail {
  name: string;
  category: string;
  purpose: string;
  safetyNote: string;
}

export interface PageEditorialGuide {
  eyebrow: string;
  heading: string;
  intro: string;
  infoHeading: string;
  infoBlocks: ContentBlock[];
  commercialHeading: string;
  commercialIntro: string;
  comparisonHeaders: [string, string, string, string];
  comparisonRows: ComparisonRow[];
  transactionalHeading: string;
  transactionalIntro: string;
  checklistTitle: string;
  checklistItems: string[];
  ctaLabel: string;
  ctaService?: string;
}

export const PRODUCTS_AND_MACHINES: ProductDetail[] = [
  {
    name: 'HEPA-13 Multi-Stage Dry & Wet Vacuum',
    category: 'Dust & Allergen Extraction',
    purpose:
      'Captures 99.95% of fine Coimbatore red-soil dust, PM2.5 particles, pet dander, and microscopic dust mites from UPVC window channels, sofa seams, mattresses, and false ceilings.',
    safetyNote: 'Sealed exhaust prevents fine dust from recirculating back into bedrooms.',
  },
  {
    name: 'Single-Disc Rotary Floor Scrubber',
    category: 'Floor Restoration',
    purpose:
      'Uses soft nylon or white buffing pads with pH-neutral stone cleaner to lift embedded foot-traffic grime from vitrified tiles, ceramic flooring, granite, and Italian marble without dulling the gloss.',
    safetyNote: 'Pad softness calibrated to prevent swirl marks on glossy surfaces.',
  },
  {
    name: 'Pressurized Dry-Vapor Steam Cleaner',
    category: 'Thermal Sanitization',
    purpose:
      'Superheated steam softens baked-on oil around gas hobs, sanitizes bathroom grout lines, eliminates kitchen odors, and kills upholstery allergens while using very little water.',
    safetyNote: 'Chemical-light disinfection ideal for nurseries, kitchens, and pet zones.',
  },
  {
    name: 'Low-Moisture Hot Water Extractor',
    category: 'Upholstery & Mattress Care',
    purpose:
      'Injects enzyme pre-treated solution into fabric fibers and immediately vacuums away dirty slurry so sofas, dining chairs, and mattresses dry evenly within 3 to 4 hours.',
    safetyNote: 'Prevents soggy cushion foam, mold odors, and dye bleeding on linen or cotton blends.',
  },
  {
    name: 'Plant-Based Citrus Degreaser',
    category: 'Kitchen Chemistry',
    purpose:
      'Breaks down thick, sticky South Indian cooking oil, tadka splatter, and carbonized grease inside chimney baffle filters, exhaust fans, and modular cabinet handles.',
    safetyNote: 'Food-zone friendly and free from harsh caustic soda or choking bleach fumes.',
  },
  {
    name: 'Organic Non-Corrosive Descaler',
    category: 'Hard-Water Treatment',
    purpose:
      'Dissolves chalky white calcium and magnesium deposits caused by Coimbatore borewell water on frameless shower glass, mirrors, washbasins, and chrome rainfall fixtures.',
    safetyNote: 'Safe on stainless steel, brass, and tempered glass—zero hydrochloric acid etching.',
  },
];

export const LOCAL_NEIGHBORHOOD_INSIGHTS: LocalInsightCard[] = [
  {
    area: 'RS Puram & Race Course',
    propertyType: 'Heritage bungalows, 3BHK–4BHK villas & premium flats',
    commonChallenge:
      'Italian marble maintenance, tall wooden window louvers, courtyard glass dust, and borewell scaling on designer chrome fittings.',
    recommendedSolution:
      'pH-neutral rotary marble care, hand-detailed teak dusting, and organic glass descaling.',
  },
  {
    area: 'Peelamedu & Avinashi Road',
    propertyType: 'Gated apartments, clinics & corporate offices',
    commonChallenge:
      'Heavy traffic soot on balcony sliders, dense borewell hard-water film in master ensuites, and high-touch office pantry buildup.',
    recommendedSolution:
      'Quarterly full-home sanitization, UPVC track vacuuming, and weekend commercial deep cleans.',
  },
  {
    area: 'Saravanampatti & Hopes College',
    propertyType: 'Newly handed-over flats & IT corridor residences',
    commonChallenge:
      'POP ceiling dust, cement haze on vitrified flooring, masking-tape adhesive on windows, and balcony construction debris.',
    recommendedSolution:
      'Post-renovation move-in deep cleaning before furniture and wooden interiors arrive.',
  },
  {
    area: 'Saibaba Colony & Vadavalli',
    propertyType: 'Family homes, duplexes & senior-friendly apartments',
    commonChallenge:
      'Sticky masala and oil film from daily cooking, red-soil dust blowing in from the foothills, and fabric sofa staining.',
    recommendedSolution:
      'Low-VOC kitchen chimney degreasing, HEPA-13 bedroom vacuuming, and fast-dry sofa steam extraction.',
  },
];

export const HOME_EDITORIAL_GUIDE: PageEditorialGuide = {
  eyebrow: 'Coimbatore Home Care Guide',
  heading: 'Complete Guide to Deep Cleaning Services & Products in Coimbatore',
  intro:
    'Understanding what makes Coimbatore homes uniquely difficult to maintain helps you choose the right deep cleaning package, safe surface products, and cleaning schedule for your family or workplace.',
  infoHeading: 'Why Coimbatore Homes Need Periodic Machine-Assisted Deep Cleaning',
  infoBlocks: [
    {
      subheading: 'Red-Soil Dust, Foothill Winds & Window Track Buildup',
      body: 'Across Vadavalli, Saibaba Colony, RS Puram, and Thudiyalur, seasonal winds carry fine red-soil particulate dust straight through mosquito mesh screens and balcony doors. Over time, this silt packs into sliding UPVC channels, ceiling fan motors, curtain pelmets, and mattress fibers where ordinary brooms cannot reach. HEPA-13 extraction lifts trapped fine dust and indoor allergens cleanly instead of blowing them across freshly mopped rooms.',
      bullets: [
        'Recommended frequency: Full house deep cleaning every 4 to 6 months for occupied flats.',
        'Ideal timing: Before Pongal, Deepavali, monsoon onset, or immediately after painting work.',
      ],
    },
    {
      subheading: 'Hard-Water Limescale from Borewell & Mixed Municipal Supply',
      body: 'Many apartments and independent villas in Peelamedu, Saravanampatti, Singanallur, and Ramanathapuram rely on blended Siruvani and borewell water. Evaporated droplets leave stubborn white calcium rings on frameless shower enclosures, mirrors, granite wash counters, and rainfall showerheads. Harsh acid cleaners strip chrome plating permanently—so we use buffered, non-corrosive organic descalers that dissolve mineral buildup safely.',
      bullets: [
        'Prevents permanent cloudy etching on toughened glass partitions.',
        'Restores mirror clarity and chrome brightness in 60 to 90 minutes per bathroom.',
      ],
    },
    {
      subheading: 'South Indian Cooking Grease & Modular Kitchen Hygiene',
      body: 'Daily tempering, deep frying, and spice cooking produce fine aerosolized oil that coats chimney baffle filters, upper laminates, wall grout, and switchboards. Regular dish-soap wipes only spread this tacky film. Our plant-based citrus degreasing and pressurized steam break down polymerized kitchen grease around burners, exhaust fans, and under-sink traps with zero pungent ammonia fumes.',
    },
  ],
  commercialHeading: 'Comparing Deep Cleaning Options in Coimbatore',
  commercialIntro:
    'Before hiring a local housekeeping crew, compare equipment standards, chemical safety, pricing transparency, and accountability.',
  comparisonHeaders: ['Factor', 'Regular Daily Maid', 'Casual Gig Aggregator', 'Kovai Pure Specialist Team'],
  comparisonRows: [
    {
      feature: 'Equipment Brought',
      optionA: 'Household broom & floor mop',
      optionB: 'Basic portable vacuum only',
      kovaiPure: 'HEPA-13 vacuum, rotary scrubber, dry-vapor steamer & extraction unit',
    },
    {
      feature: 'Products & Surface Safety',
      optionA: 'Bleach, phenyl or acidic liquids',
      optionB: 'Mixed generic bulk detergents',
      kovaiPure: 'Low-VOC, pH-neutral marble cleaner, citrus degreaser & organic descaler',
    },
    {
      feature: 'Staff Verification',
      optionA: 'Informal personal referral',
      optionB: 'Rotating freelance contractors',
      kovaiPure: 'Full-time salaried, uniform-clad & background-verified Coimbatore crew',
    },
    {
      feature: 'Hard-Water & Grease Depth',
      optionA: 'Surface wipe only',
      optionB: 'Variable depending on worker',
      kovaiPure: 'Targeted baffle degreasing, track detailing & non-etching glass descaling',
    },
    {
      feature: 'Pricing & Accountability',
      optionA: 'Monthly wage (excludes deep work)',
      optionB: 'Frequent add-on charges on site',
      kovaiPure: 'Flat-rate INR quote locked before arrival + 48-hour free re-clean guarantee',
    },
  ],
  transactionalHeading: 'Ready to Schedule Home or Office Cleaning in Coimbatore?',
  transactionalIntro:
    'Reserve a morning (7:30 AM) or afternoon (1:30 PM) dispatch slot anywhere inside Coimbatore Corporation limits with zero travel surcharge.',
  checklistTitle: 'Quick Checklist Before Our Cleaning Team Arrives',
  checklistItems: [
    'Keep small valuables, jewelry, cash, and sensitive documents secured in a locked drawer.',
    'Ensure running water supply and standard 5A/15A electrical outlets are accessible.',
    'Clear loose cutlery from kitchen counters if booking interior modular cabinet degreasing.',
    'Share apartment association gate-pass details or visitor parking instructions during confirmation.',
    'Keep infants or sensitive pets in a separate well-ventilated room while machines operate.',
  ],
  ctaLabel: 'Get an Instant Flat-Rate Quote',
};

export const ABOUT_EDITORIAL_GUIDE: PageEditorialGuide = {
  eyebrow: 'Products, Standards & Local Expertise',
  heading: 'Understanding Kovai Pure Cleaning Products, Machines & Safety Protocol',
  intro:
    'Most homeowners wonder what actually separates a genuine professional deep cleaning company in Coimbatore from a regular cleaning squad. The difference lies in calibrated industrial equipment, surface-matched chemistry, and trained local teams.',
  infoHeading: 'Safe Cleaning Chemistry for Children, Elders & Indoor Pets',
  infoBlocks: [
    {
      subheading: 'Why We Avoid Hydrochloric Acid & Ammonia Cleaners',
      body: 'Many budget cleaning services in Tamil Nadu pour diluted acid onto bathroom tiles and glass doors to force instant shine. While it appears clean on day one, acid permanently etches granite, turns marble chalky, rusts steel drain grates, and releases harsh respiratory fumes. Kovai Pure follows a surface-first, low-VOC cleaning protocol designed for occupied Indian family homes.',
    },
    {
      subheading: 'Color-Coded Microfiber Cross-Contamination Control',
      body: 'Every apartment receives a freshly laundered set of four distinct microfiber cloth colors: blue for mirrors and toughened glass, green for kitchen platforms and cabinets, yellow for dust-prone furniture and switchboards, and red strictly for toilets and bathroom floors. Nothing used in a washroom ever touches your dining table or bedroom.',
    },
    {
      subheading: 'Trained Salaried Staff Rooted in Coimbatore',
      body: 'Our 24 specialists live across Coimbatore neighborhoods and speak both Tamil and English clearly. Each technician completes hands-on training in rotary scrubber balance, marble vs. vitrified tile chemistry, modular hinge protection, and sofa colorfastness testing before entering a customer residence.',
    },
  ],
  commercialHeading: 'How Our Cleaning Standard Compares with Budget Alternatives',
  commercialIntro:
    'Protecting high-value modular kitchens, quartz counters, Italian marble, and linen upholstery requires the right tools—not aggressive scrubbing.',
  comparisonHeaders: ['Cleaning Stage', 'Typical Budget Service', 'DIY Home Effort', 'Kovai Pure Protocol'],
  comparisonRows: [
    {
      feature: 'Glass & Chrome Descaling',
      optionA: 'Raw acid wipes (risk of etching)',
      optionB: 'Vinegar / scrub pad (partial result)',
      kovaiPure: 'Organic buffered descaler + soft non-scratch buffing pad',
    },
    {
      feature: 'Cloth Hygiene',
      optionA: 'Reused damp cotton rags',
      optionB: '1–2 kitchen towels per floor',
      kovaiPure: 'Freshly sanitized 4-color microfiber system per home',
    },
    {
      feature: 'Upholstery Drying Time',
      optionA: 'Wet brush soaking (12–24 hrs dry)',
      optionB: 'Surface vacuuming only',
      kovaiPure: 'Low-moisture hot water extraction (3–4 hrs even dry)',
    },
    {
      feature: 'Quality Sign-Off',
      optionA: 'Leaves immediately after payment',
      optionB: 'Unverified self-check',
      kovaiPure: 'Supervisor room-by-room walkthrough + 48-hr support',
    },
  ],
  transactionalHeading: 'Hire a Verified Deep Cleaning Team You Can Trust Inside Your Home',
  transactionalIntro:
    'Operating from our supply hub on DB Road, RS Puram, we dispatch punctual residential and commercial teams seven days a week from 7:00 AM to 8:00 PM.',
  checklistTitle: 'Our 5 Commitments to Every Coimbatore Homeowner',
  checklistItems: [
    'Confirmed upfront quote locked over phone or WhatsApp before dispatch.',
    'Punctual arrival with company uniforms, ID badges, and full equipment kit.',
    'Zero outsourcing to unverified daily-wage laborers or third-party brokers.',
    'Surface-safe testing on delicate fabrics, wallpaper, brass, and natural stone.',
    '48-hour complimentary supervisor revisit if any missed detail is reported.',
  ],
  ctaLabel: 'Book Our Verified Local Crew',
};

export const SERVICES_EDITORIAL_GUIDE: PageEditorialGuide = {
  eyebrow: 'Buyer’s Guide & Scope Clarity',
  heading: 'How to Choose the Right Deep Cleaning Package in Coimbatore',
  intro:
    'Whether you need a complete occupied 2BHK deep clean before guests arrive, post-handover construction dust removal in Saravanampatti, or a standalone kitchen chimney degreasing in RS Puram, this guide clarifies exact scope, drying times, and value.',
  infoHeading: 'Detailed Scope Explanations & Local Maintenance Timelines',
  infoBlocks: [
    {
      subheading: 'Occupied Full Home vs. Empty Post-Renovation Cleaning',
      body: 'An occupied home deep clean focuses on degreasing active kitchens, descaling daily-use bathrooms, dusting ceiling fans, cleaning under movable furniture, and restoring window channels. Empty post-renovation or move-in cleaning replaces furniture care with intensive paint-speck scraping, white cement-haze neutralization, POP ceiling powder extraction, interior wardrobe wiping, and sticker-glue removal from new UPVC glass.',
    },
    {
      subheading: 'Standalone Room Services vs. Full House Packages',
      body: 'If your home receives reliable daily mopping, bundling just a Modular Kitchen & Chimney Degreasing (₹1,650) with two Bathroom Hard-Water Descalings (₹699 each) offers maximum visual impact at lower cost. For festive resets, tenant move-outs, or homes last deep-cleaned over six months ago, the Full Home package delivers far better per-room value because rotary scrubbers and HEPA vacuums cover every square foot in one coordinated shift.',
    },
    {
      subheading: 'Commercial & Clinic Deep Cleaning Without Business Downtime',
      body: 'IT offices along Avinashi Road and Saravanampatti, dental clinics in Peelamedu, and retail boutiques in Race Course rely on our Saturday/Sunday or post-8 PM deep sanitization shifts. We disinfect biometric entry pads, workstation cable trays, ergonomic mesh chairs, glass conference partitions, pantry microwaves, and customer restrooms using fast-evaporating low-odor sanitizers.',
    },
  ],
  commercialHeading: 'Which Package Fits Your Coimbatore Property Best?',
  commercialIntro:
    'Use this quick side-by-side matrix to match your home condition, schedule, and budget to the ideal cleaning service.',
  comparisonHeaders: ['Decision Criteria', 'Standalone Room Clean', 'Occupied Full Home', 'Post-Renovation / Handover'],
  comparisonRows: [
    {
      feature: 'Best Starting Rate',
      optionA: '₹699 bath · ₹1,650 kitchen',
      optionB: '₹2,800 (1BHK) – ₹8,400 (Villa)',
      kovaiPure: '₹2,300 (empty 1BHK) – ₹6,800 (Villa)',
    },
    {
      feature: 'Average Duration',
      optionA: '1.5 to 3.5 hours',
      optionB: '4 to 8 hours (2–5 specialists)',
      kovaiPure: '6 to 10 hours (intensive dust lift)',
    },
    {
      feature: 'Wardrobe & Loft Interiors',
      optionA: 'Not included (exterior wipe)',
      optionB: 'Add-on if emptied beforehand',
      kovaiPure: 'Included (interior drawers & shelves)',
    },
    {
      feature: 'Paint & Cement Removal',
      optionA: 'Targeted minor marks only',
      optionB: 'Light edge detailing',
      kovaiPure: 'Full safe scraping & haze removal',
    },
  ],
  transactionalHeading: 'Transparent Inclusions & Zero Hidden Charges',
  transactionalIntro:
    'Every quoted INR rate includes machinery, labor, fresh microfiber kits, eco-safe chemicals, and Coimbatore Corporation travel. Add extra bathrooms, chimney deep soak, or sofa extraction only if needed.',
  checklistTitle: 'Common Exclusions to Know Before Booking (Honest Transparency)',
  checklistItems: [
    'Heavy exterior facade glass above ground level requiring scaffolding or rope access.',
    'Deep rust damage, permanent hard-water etching, or chipped tile replacement.',
    'Dismantling ceiling chandeliers, split AC internal coils, or electrical fixtures.',
    'Biohazard cleanup, pest-control fumigation, or outdoor terrace pressure washing beyond scope.',
    'Moving heavy solid-wood wardrobes or marble dining tables without homeowner clearance.',
  ],
  ctaLabel: 'Calculate Your Package Price',
};

export const GALLERY_EDITORIAL_GUIDE: PageEditorialGuide = {
  eyebrow: 'Real Field Documentation',
  heading: 'How to Read Our Coimbatore Before & After Deep Cleaning Results',
  intro:
    'Every photograph in this gallery reflects authentic Indian household dirt—heavy South Indian cooking oil, borewell mineral scale, coffee spills on light upholstery, and renovation dust—documented right after completion without heavy editing.',
  infoHeading: 'What Each Surface Transformation Demonstrates',
  infoBlocks: [
    {
      subheading: 'Kitchen Chimney & Backsplash Grease Breakdown',
      body: 'Yellowed steel baffles and sticky glass tiles often tempt homeowners to buy harsh drain acids or wire scourers that scratch stainless steel permanently. Our RS Puram transformation proves that soaking baffles in plant-based citrus degreaser paired with high-temperature steam restores brushed metallic reflectivity and hygienic cooking surfaces in about 3.5 hours.',
    },
    {
      subheading: 'Borewell Calcium Film Removal on Toughened Glass',
      body: 'Cloudy shower partitions in Peelamedu and Avinashi Road homes are usually mistaken for permanently fogged glass. The before-and-after slider shows how controlled organic descaling lifts hardened calcium deposits cleanly—leaving transparent glass and mirror-bright chrome rainfall fittings without chemical etching.',
    },
    {
      subheading: 'Deep Stain & Odor Extraction on Light Fabric Sofas',
      body: 'Spilled filter coffee, monsoon dampness, and armrest body oils slowly darken beige and warm-grey sofas. Rather than aggressively scrubbing foam cushions wet, our Saibaba Colony project uses enzyme spotting plus low-moisture extraction to pull soil upward into the machine tank so cushions dry evenly in under 4 hours.',
    },
  ],
  commercialHeading: 'Before & After Benchmarks Across Key Surfaces',
  commercialIntro:
    'Realistic outcome expectations help you decide whether a surface needs deep cleaning restoration or physical replacement.',
  comparisonHeaders: ['Surface Type', 'Common Coimbatore Issue', 'Our Treatment Method', 'Expected Result'],
  comparisonRows: [
    {
      feature: 'Chimney & Gas Hob',
      optionA: 'Sticky oil film & carbon rings',
      optionB: 'Citrus soak + steam detailing',
      kovaiPure: 'Grease-free steel & improved suction airflow',
    },
    {
      feature: 'Shower Glass Partition',
      optionA: 'White borewell limescale spots',
      optionB: 'Organic non-etching descaling',
      kovaiPure: '90–98% clarity (unless acid-etched prior)',
    },
    {
      feature: 'Fabric Sofa & Mattress',
      optionA: 'Coffee stains, sweat & dust mites',
      optionB: 'Enzyme pre-spray + hot extraction',
      kovaiPure: 'Brightened weave & fresh odor; 3–4 hr dry',
    },
    {
      feature: 'Vitrified & Marble Floors',
      optionA: 'Dust haze & grey grout lines',
      optionB: 'pH-neutral single-disc scrubbing',
      kovaiPure: 'Even satin sheen & sanitized tile joints',
    },
  ],
  transactionalHeading: 'Want Similar Results in Your Apartment or Villa?',
  transactionalIntro:
    'Send a quick WhatsApp photo of your kitchen chimney, bathroom glass, or stained sofa along with your Coimbatore locality—we will reply with an honest assessment and exact flat-rate quote.',
  checklistTitle: 'Care Tips to Keep Your Home Spotless Longer After Service',
  checklistItems: [
    'Keep a quick microfiber squeegee inside glass shower enclosures to swipe droplets after bathing.',
    'Soak modular kitchen chimney baffle filters in warm soapy water once every 3 to 4 weeks.',
    'Vacuum UPVC window channels monthly to stop red-soil dust from jamming sliding rollers.',
    'Blot fresh coffee or tea spills on fabric sofas immediately—never rub sideways into the weave.',
    'Use pH-neutral floor wash instead of harsh phenyl or bleach to protect tile grout and marble polish.',
  ],
  ctaLabel: 'Book the Same Treatment',
};

export const CONTACT_EDITORIAL_GUIDE: PageEditorialGuide = {
  eyebrow: 'Booking, Dispatch & Local Support',
  heading: 'How Deep Cleaning Booking & On-Time Dispatch Works in Coimbatore',
  intro:
    'We keep scheduling simple, transparent, and local. Whether you prefer using the online price estimator, emailing a floor plan, or calling our DB Road RS Puram desk directly, you receive a confirmed slot and itemized price with zero obligation.',
  infoHeading: 'Helpful Booking Information for Coimbatore Residents & Offices',
  infoBlocks: [
    {
      subheading: 'Same-Week Residential & Weekend Commercial Slots',
      body: 'Most residential bookings in RS Puram, Race Course, Peelamedu, Saibaba Colony, and Saravanampatti are fulfilled within 24 to 48 hours. Festive periods (Pongal, Deepavali, Ayudha Pooja) and month-end apartment move-outs fill quickly—booking 3 to 5 days ahead secures your preferred morning shift.',
    },
    {
      subheading: 'Zero Travel Surcharge & Outskirts Coverage',
      body: 'Every neighborhood inside Coimbatore Corporation limits carries zero travel surcharge. For independent villas, farmhouses, or manufacturing offices along Pollachi Road, Mettupalayam Road, Neelambur, and Sulur, we schedule custom full-day teams with minimal transparent transport confirmed in advance.',
    },
    {
      subheading: 'Simple Payment After Satisfaction Walkthrough',
      body: 'We never force full upfront payment to lock standard residential slots. You inspect every room alongside our team lead once work finishes and settle smoothly via UPI, bank transfer, debit/credit card, or cash. Commercial GST invoices are provided for offices, clinics, and corporate billing.',
    },
  ],
  commercialHeading: 'Estimated Dispatch Response & Shift Windows',
  commercialIntro:
    'Choose the dispatch window that fits your household routine or office closure hours.',
  comparisonHeaders: ['Shift / Booking Type', 'Arrival Window', 'Ideal Property / Service', 'Confirmation SLA'],
  comparisonRows: [
    {
      feature: 'Morning Shift',
      optionA: '7:30 AM – 8:30 AM',
      optionB: '3BHK/4BHK villas & post-renovation',
      kovaiPure: 'Confirmed in 30 mins (business hrs)',
    },
    {
      feature: 'Afternoon Shift',
      optionA: '1:30 PM – 2:30 PM',
      optionB: '1BHK, kitchens, baths & sofa steam',
      kovaiPure: 'Confirmed in 30 mins (business hrs)',
    },
    {
      feature: 'Weekend Commercial',
      optionA: 'Sat / Sun · 7:00 AM',
      optionB: 'IT offices, clinics & retail studios',
      kovaiPure: 'Custom GST quote within 2 hours',
    },
    {
      feature: 'Re-Clean Guarantee',
      optionA: 'Within 48 hours',
      optionB: 'Any missed corner or streak',
      kovaiPure: 'Complimentary supervisor revisit',
    },
  ],
  transactionalHeading: 'Prefer Instant Help? Call or Message Our RS Puram Team',
  transactionalIntro:
    'Need guidance estimating bathrooms, high balcony glass, or post-painting paint marks? Speak directly with our Coimbatore coordinators—available in Tamil and English, Monday to Sunday from 7:00 AM to 8:00 PM.',
  checklistTitle: 'Information That Helps Us Quote Faster & More Accurately',
  checklistItems: [
    'Your Coimbatore locality and apartment/villa name (for gate pass and parking planning).',
    'Home configuration (1BHK–4BHK), occupied vs. empty status, and total bathroom count.',
    'Special targets such as modular chimney grease, hard-water shower glass, or sofa fabric stains.',
    'Recent painting, carpentry, or renovation debris requiring safe scraping tools.',
    'Preferred date and whether morning or afternoon works best for your family.',
  ],
  ctaLabel: 'Jump to Pricing Matrix',
};

export const HOME_ADDITIONAL_FAQS = [
  {
    question: 'Are your deep cleaning liquids safe for toddlers, elders, and pets?',
    answer:
      'Yes. All Kovai Pure formulations are biodegradable, low-VOC, and free from harsh hydrochloric acid or pungent ammonia fumes. Kitchen surfaces receive food-safe citrus degreasers, and bedrooms are cleaned with HEPA-13 vacuums plus pressurized steam.',
  },
  {
    question: 'Do you provide GST bills for corporate office or clinic deep cleaning in Coimbatore?',
    answer:
      'Yes. We issue proper GST invoices for commercial offices, IT studios, clinics, showrooms, and property management agencies across Avinashi Road, Saravanampatti, Peelamedu, and Race Course.',
  },
  {
    question: 'How soon can I use my sofa or mattress after steam extraction cleaning?',
    answer:
      'Our low-moisture hot water extraction pulls most rinse water back out during cleaning. With normal ceiling fan airflow inside Coimbatore homes, fabric sofas and mattresses are ready for comfortable use within 3 to 4 hours.',
  },
  {
    question: 'Is there any extra charge for weekend or Sunday deep cleaning bookings?',
    answer:
      'No extra surcharge applies for Saturday or Sunday residential appointments. Because weekend and festive slots fill first across Coimbatore, we recommend reserving 3 to 5 days in advance.',
  },
];
