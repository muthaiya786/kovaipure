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

  app.use(express.json({ limit: '100kb' }));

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
