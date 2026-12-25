import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  SITE_ORIGIN,
  SITEMAP_LASTMOD,
  STATIC_PAGES,
  escapeHtml,
  renderPageHtml,
} from './seo/staticPagesData.mjs';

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

const LEGACY_REDIRECTS: { from: string; to: string }[] = [
  { from: '/about', to: '/about-deep-cleaning-company-coimbatore' },
  { from: '/services', to: '/deep-cleaning-services-coimbatore' },
  { from: '/gallery', to: '/deep-cleaning-before-after-gallery-coimbatore' },
  { from: '/contact', to: '/book-deep-cleaning-coimbatore' },
];

function buildRobotsTxt(): string {
  const sitemapLines = [
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    `Sitemap: ${SITE_ORIGIN}/sitemap-index.xml`,
    ...STATIC_PAGES.map((page) => `Sitemap: ${SITE_ORIGIN}/${page.sitemapFile}`),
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

function buildFlatSitemapXml(): string {
  const entries = STATIC_PAGES.map((page) => {
    const imageNodes = page.images
      .map(
        (img) => `    <image:image>
      <image:loc>${escapeHtml(`${SITE_ORIGIN}${img.path}`)}</image:loc>
      <image:title>${escapeHtml(img.title)}</image:title>
    </image:image>`
      )
      .join('\n');

    return `  <url>
    <loc>${escapeHtml(`${SITE_ORIGIN}${page.route}`)}</loc>
    <lastmod>${SITEMAP_LASTMOD}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>${imageNodes ? `\n${imageNodes}` : ''}
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries}
</urlset>
`;
}

function buildSitemapIndexXml(): string {
  const items = STATIC_PAGES.map(
    (page) => `  <sitemap>
    <loc>${escapeHtml(`${SITE_ORIGIN}/${page.sitemapFile}`)}</loc>
    <lastmod>${SITEMAP_LASTMOD}</lastmod>
  </sitemap>`
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</sitemapindex>
`;
}

function buildPageSitemapXml(page: (typeof STATIC_PAGES)[number]): string {
  const hasImages = page.images.length > 0;
  const imageNs = hasImages
    ? '\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'
    : '';
  const imageNodes = page.images
    .map(
      (img) => `    <image:image>
      <image:loc>${escapeHtml(`${SITE_ORIGIN}${img.path}`)}</image:loc>
      <image:title>${escapeHtml(img.title)}</image:title>
    </image:image>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${imageNs}>
  <url>
    <loc>${escapeHtml(`${SITE_ORIGIN}${page.route}`)}</loc>
    <lastmod>${SITEMAP_LASTMOD}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>${imageNodes ? `\n${imageNodes}` : ''}
  </url>
</urlset>
`;
}

function findStaticPage(reqPath: string) {
  const normalized = reqPath === '/' ? '/' : reqPath.replace(/\/+$/, '');
  return STATIC_PAGES.find((p) => p.route === normalized) || STATIC_PAGES[0];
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

  app.use('/api', (_req: Request, res: Response, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  app.get('/robots.txt', (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buildRobotsTxt());
  });

  // Flat sitemap listing all 5 canonical URLs directly (zero-error discovery)
  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buildFlatSitemapXml());
  });

  // Sitemap index referencing the 5 separate per-page sitemaps
  app.get('/sitemap-index.xml', (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buildSitemapIndexXml());
  });

  for (const page of STATIC_PAGES) {
    app.get(`/${page.sitemapFile}`, (_req: Request, res: Response) => {
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(buildPageSitemapXml(page));
    });
  }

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
      appType: 'custom',
    });
    app.use(vite.middlewares);
    app.use('*', async (req: Request, res: Response, next) => {
      if (req.method !== 'GET' || req.originalUrl.startsWith('/api')) {
        next();
        return;
      }
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let html = fs.readFileSync(templatePath, 'utf-8');
        html = await vite.transformIndexHtml(req.originalUrl, html);
        const requestPathname = req.originalUrl.split('?')[0] || '/';
        const page = findStaticPage(requestPathname);
        html = renderPageHtml(html, page);
        res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('X-Robots-Tag', 'index, follow');
        res.send(html);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      const requestPathname = req.originalUrl.split('?')[0] || '/';
      const page = findStaticPage(requestPathname);
      const staticPagePath = path.join(distPath, page.outputFile);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('X-Robots-Tag', 'index, follow');
      if (fs.existsSync(staticPagePath)) {
        res.sendFile(staticPagePath);
      } else {
        res.sendFile(path.join(distPath, 'index.html'));
      }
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
