import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface InquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  locality: string;
  service: string;
  propertySize: string;
  preferredDate: string;
  estimatedPrice: number | null;
  notes: string;
  createdAt: string;
}

interface SitemapPageEntry {
  filename: string;
  routePath: string;
  priority: string;
  changefreq: string;
  images: { path: string; title: string }[];
}

const CANONICAL_ROUTES = {
  home: '/',
  about: '/about-deep-cleaning-company-coimbatore',
  services: '/deep-cleaning-services-coimbatore',
  gallery: '/deep-cleaning-before-after-gallery-coimbatore',
  contact: '/book-deep-cleaning-coimbatore',
} as const;

const LEGACY_REDIRECTS: { from: string; to: string }[] = [
  { from: '/about', to: CANONICAL_ROUTES.about },
  { from: '/services', to: CANONICAL_ROUTES.services },
  { from: '/gallery', to: CANONICAL_ROUTES.gallery },
  { from: '/contact', to: CANONICAL_ROUTES.contact },
];

const SITEMAP_PAGES: SitemapPageEntry[] = [
  {
    filename: 'sitemap-home.xml',
    routePath: CANONICAL_ROUTES.home,
    priority: '1.0',
    changefreq: 'weekly',
    images: [
      {
        path: '/src/assets/images/hero_living_room_1797939715547.jpg',
        title: 'Deep Cleaning Services in Coimbatore – Living Room',
      },
    ],
  },
  {
    filename: 'sitemap-about.xml',
    routePath: CANONICAL_ROUTES.about,
    priority: '0.8',
    changefreq: 'monthly',
    images: [
      {
        path: '/src/assets/images/cleaning_equipment_team_1797939718239.jpg',
        title: 'Eco-Friendly Deep Cleaning Equipment in Coimbatore',
      },
    ],
  },
  {
    filename: 'sitemap-services.xml',
    routePath: CANONICAL_ROUTES.services,
    priority: '0.9',
    changefreq: 'weekly',
    images: [
      {
        path: '/src/assets/images/kitchen_after_real_1797940380356.jpg',
        title: 'Modular Kitchen and Chimney Degreasing in Coimbatore',
      },
      {
        path: '/src/assets/images/post_renovation_clean_1797939717674.jpg',
        title: 'Post-Renovation and Move-In Deep Cleaning Coimbatore',
      },
    ],
  },
  {
    filename: 'sitemap-gallery.xml',
    routePath: CANONICAL_ROUTES.gallery,
    priority: '0.8',
    changefreq: 'weekly',
    images: [
      {
        path: '/src/assets/images/kitchen_before_real_1797940380492.jpg',
        title: 'Kitchen Deep Cleaning Before – RS Puram Coimbatore',
      },
      {
        path: '/src/assets/images/kitchen_after_real_1797940380356.jpg',
        title: 'Kitchen Deep Cleaning After – RS Puram Coimbatore',
      },
      {
        path: '/src/assets/images/bath_split_before.jpg',
        title: 'Bathroom Hard-Water Glass Before – Peelamedu Coimbatore',
      },
      {
        path: '/src/assets/images/bath_split_after.jpg',
        title: 'Bathroom Hard-Water Glass After – Peelamedu Coimbatore',
      },
      {
        path: '/src/assets/images/sofa_before_real_1797940381823.jpg',
        title: 'Sofa Steam Cleaning Before – Saibaba Colony Coimbatore',
      },
      {
        path: '/src/assets/images/sofa_after_real_1797940381239.jpg',
        title: 'Sofa Steam Cleaning After – Saibaba Colony Coimbatore',
      },
    ],
  },
  {
    filename: 'sitemap-contact.xml',
    routePath: CANONICAL_ROUTES.contact,
    priority: '0.9',
    changefreq: 'monthly',
    images: [],
  },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveOrigin(req: Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl.replace(/\/+$/, '');
  }
  const forwardedProto = req.headers['x-forwarded-proto'];
  const proto =
    typeof forwardedProto === 'string' && forwardedProto.length > 0
      ? forwardedProto.split(',')[0].trim()
      : req.protocol || 'https';
  const host = req.get('host');
  if (host) {
    return `${proto}://${host}`;
  }
  return 'https://kovaipure.in';
}

function buildRobotsTxt(origin: string): string {
  const sitemapLines = [
    `Sitemap: ${origin}/sitemap.xml`,
    ...SITEMAP_PAGES.map((page) => `Sitemap: ${origin}/${page.filename}`),
  ];

  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    ...sitemapLines,
    '',
  ].join('\n');
}

function buildSitemapIndex(origin: string): string {
  const lastmod = new Date().toISOString().slice(0, 10);
  const items = SITEMAP_PAGES.map(
    (page) => `  <sitemap>
    <loc>${escapeXml(`${origin}/${page.filename}`)}</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</sitemapindex>
`;
}

function buildPageSitemap(origin: string, page: SitemapPageEntry): string {
  const lastmod = new Date().toISOString().slice(0, 10);
  const hasImages = page.images.length > 0;
  const imageNs = hasImages
    ? '\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'
    : '';
  const imageNodes = page.images
    .map(
      (img) => `    <image:image>
      <image:loc>${escapeXml(`${origin}${img.path}`)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
    </image:image>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${imageNs}>
  <url>
    <loc>${escapeXml(`${origin}${page.routePath}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>${imageNodes ? `\n${imageNodes}` : ''}
  </url>
</urlset>
`;
}

const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

const inMemoryInquiries: InquiryRecord[] = [];

function loadInquiries(): InquiryRecord[] {
  try {
    if (fs.existsSync(INQUIRIES_FILE)) {
      const raw = fs.readFileSync(INQUIRIES_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to in-memory store if filesystem read fails
  }
  return [...inMemoryInquiries];
}

function saveInquiry(record: InquiryRecord): void {
  inMemoryInquiries.push(record);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const existing = loadInquiries();
    const deduped = existing.some((item) => item.id === record.id)
      ? existing
      : [...existing, record];
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(deduped, null, 2), 'utf-8');
  } catch {
    // Keep runtime stable even if disk write is restricted
  }
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidIndianPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 12 && digits.startsWith('91'));
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const serviceSummaryList = [
  { id: 'full-home', name: 'Full Home Deep Cleaning', startingPrice: 2800 },
  { id: 'kitchen-chimney', name: 'Modular Kitchen & Chimney Degreasing', startingPrice: 1650 },
  { id: 'bathroom-descaling', name: 'Bathroom Hard-Water Descaling', startingPrice: 699 },
  { id: 'sofa-mattress', name: 'Sofa & Mattress Steam Extraction', startingPrice: 1100 },
  { id: 'post-renovation', name: 'Post-Renovation & Move-In Cleaning', startingPrice: 4500 },
  { id: 'commercial-office', name: 'Office & Commercial Deep Cleaning', startingPrice: 3800 },
];

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', true);
  app.use(express.json({ limit: '100kb' }));

  // Keep API endpoints out of search engine indexes
  app.use('/api', (_req: Request, res: Response, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  // Dynamic robots.txt matching active origin for error-free indexing
  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin = resolveOrigin(req);
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buildRobotsTxt(origin));
  });

  // Dynamic XML Sitemap Index
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const origin = resolveOrigin(req);
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buildSitemapIndex(origin));
  });

  // Dynamic Separate XML Sitemap per Page
  for (const page of SITEMAP_PAGES) {
    app.get(`/${page.filename}`, (req: Request, res: Response) => {
      const origin = resolveOrigin(req);
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(buildPageSitemap(origin, page));
    });
  }

  // Permanent 301 redirects from short legacy slugs to canonical keyword URLs
  for (const redirect of LEGACY_REDIRECTS) {
    app.get(redirect.from, (req: Request, res: Response) => {
      const qIndex = req.originalUrl.indexOf('?');
      const query = qIndex >= 0 ? req.originalUrl.slice(qIndex) : '';
      res.redirect(301, `${redirect.to}${query}`);
    });
  }

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'Kovai Pure API', city: 'Coimbatore' });
  });

  app.get('/api/services', (_req: Request, res: Response) => {
    res.json({ services: serviceSummaryList });
  });

  app.post('/api/inquiries', (req: Request, res: Response) => {
    const body = req.body ?? {};
    const name = sanitizeText(body.name, 100);
    const phone = sanitizeText(body.phone, 20);
    const email = sanitizeText(body.email, 120);
    const locality = sanitizeText(body.locality, 80);
    const service = sanitizeText(body.service, 100);
    const propertySize = sanitizeText(body.propertySize, 60);
    const preferredDate = sanitizeText(body.preferredDate, 20);
    const notes = sanitizeText(body.notes, 600);
    const rawEstimate = Number(body.estimatedPrice);
    const estimatedPrice =
      Number.isFinite(rawEstimate) && rawEstimate > 0 && rawEstimate < 500000
        ? Math.round(rawEstimate)
        : null;

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) fieldErrors.name = 'Please enter your full name.';
    if (!isValidIndianPhone(phone)) {
      fieldErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (email && !isValidEmail(email)) {
      fieldErrors.email = 'Enter a valid email address.';
    }
    if (!locality) fieldErrors.locality = 'Select a Coimbatore locality.';
    if (!service) fieldErrors.service = 'Select a cleaning service.';

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({ error: 'Validation failed', fieldErrors });
      return;
    }

    const seq = 1040 + loadInquiries().length + Math.floor(Math.random() * 5);
    const referenceId = `KP-${new Date().getFullYear()}-${seq}`;

    const record: InquiryRecord = {
      id: referenceId,
      name,
      phone,
      email,
      locality,
      service,
      propertySize: propertySize || 'Standard',
      preferredDate: preferredDate || 'Flexible',
      estimatedPrice,
      notes,
      createdAt: new Date().toISOString(),
    };

    saveInquiry(record);

    res.status(201).json({
      success: true,
      referenceId,
      message: `Thank you, ${name}. Our ${locality} dispatch team will confirm your ${service.toLowerCase()} slot shortly.`,
      receivedAt: record.createdAt,
    });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.setHeader('X-Robots-Tag', 'index, follow');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Kovai Pure server running on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
