import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoKeywordSection } from '../components/SeoKeywordSection';
import { PageContentGuide } from '../components/PageContentGuide';
import { PAGE_SEO, ROUTES } from '../data/seoConfig';
import { CONTACT_EDITORIAL_GUIDE } from '../data/seoContentData';
import { BUSINESS_INFO, COIMBATORE_LOCALITIES, SERVICES } from '../data/siteData';

const HOME_BASES = [
  { id: '1bhk', label: '1BHK Apartment', base: 2800 },
  { id: '2bhk', label: '2BHK Apartment', base: 4200 },
  { id: '3bhk', label: '3BHK Apartment', base: 5800 },
  { id: 'villa', label: '4BHK / Duplex Villa', base: 8400 },
];

const ADDONS = [
  { id: 'chimney', label: 'Chimney deep degreasing', price: 750 },
  { id: 'sofa', label: '3-seater sofa steam clean', price: 1100 },
  { id: 'bath', label: 'Extra bathroom descaling', price: 699 },
];

const MAP_HUBS = [
  { name: 'Vadavalli', x: 74, y: 120 },
  { name: 'RS Puram', x: 145, y: 140, hq: true },
  { name: 'Saibaba Colony', x: 145, y: 92 },
  { name: 'Gandhipuram', x: 198, y: 118 },
  { name: 'Race Course', x: 194, y: 162 },
  { name: 'Saravanampatti', x: 256, y: 56 },
  { name: 'Peelamedu', x: 274, y: 128 },
  { name: 'Singanallur', x: 292, y: 178 },
];

interface SubmissionResult {
  referenceId: string;
  message: string;
}

export function ContactPage() {
  const seo = PAGE_SEO.contact;
  useDocumentMeta({
    title: seo.title,
    description: seo.description,
    canonicalPath: seo.path,
    keywords: [seo.primaryKeyword, ...seo.secondaryKeywords],
    ogImage: seo.ogImage,
    breadcrumbs: [
      { name: 'Home', path: ROUTES.home },
      { name: seo.breadcrumbLabel, path: seo.path },
    ],
    pageSchema: {
      '@type': 'ContactPage',
      name: seo.title,
      description: seo.description,
      inLanguage: 'en-IN',
      mainEntity: {
        '@type': 'ContactPoint',
        telephone: BUSINESS_INFO.phoneDisplay,
        contactType: 'reservations',
        areaServed: 'Coimbatore, Tamil Nadu',
        availableLanguage: ['English', 'Tamil'],
      },
    },
  });

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES[0].name;

  // Quick Estimator State
  const [selectedBaseId, setSelectedBaseId] = useState('2bhk');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const estimatedTotal = useMemo(() => {
    const baseObj = HOME_BASES.find((b) => b.id === selectedBaseId) || HOME_BASES[1];
    const addonTotal = selectedAddons.reduce((sum, id) => {
      const found = ADDONS.find((a) => a.id === id);
      return sum + (found ? found.price : 0);
    }, 0);
    return baseObj.base + addonTotal;
  }, [selectedBaseId, selectedAddons]);

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [locality, setLocality] = useState<string>('RS Puram');
  const [service, setService] = useState<string>(initialService);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionResult | null>(null);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!locality) {
      nextErrors.locality = 'Select a Coimbatore locality.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    const activeBase = HOME_BASES.find((b) => b.id === selectedBaseId);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          locality,
          service,
          propertySize: activeBase ? activeBase.label : '2BHK Apartment',
          preferredDate,
          estimatedPrice: estimatedTotal,
          notes: notes.trim(),
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        if (payload?.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        } else {
          setFormError(payload?.error || 'Could not submit request. Please call us directly.');
        }
        return;
      }

      setReceipt({
        referenceId: payload.referenceId,
        message: payload.message,
      });
    } catch {
      setFormError('Network error while submitting. Please try again or call +91 422 254 0192.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Breadcrumbs currentLabel={seo.breadcrumbLabel} />
      {/* Header */}
      <section className="border-b border-[#E1E6E2] bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F5C4D]">Contact & Booking</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.5vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#121816]">
              Book Deep Cleaning Services in Coimbatore
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#52605B]">
              Calculate a transparent quote for 1BHK–4BHK home deep cleaning, kitchen chimney degreasing, bathroom hard-water descaling, or sofa steam cleaning in Coimbatore. Our RS Puram dispatch desk confirms appointments across Race Course, Peelamedu, Saibaba Colony, and Saravanampatti within 30 minutes.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Split */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Estimator + Inquiry Form */}
            <div className="space-y-8 lg:col-span-7">
              {/* Quick Estimate Calculator */}
              <div className="rounded-lg border border-[#E1E6E2] bg-white p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E1E6E2] pb-4">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#121816]">
                      Deep Cleaning Price Estimator for Coimbatore
                    </h2>
                    <p className="text-xs text-[#6D7B76]">
                      Select property size and optional add-ons to attach to your request.
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#6D7B76]">Indicative total</p>
                    <p className="font-mono text-2xl font-medium text-[#0F5C4D] tabular-nums">
                      ₹{estimatedTotal.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {HOME_BASES.map((base) => {
                    const active = selectedBaseId === base.id;
                    return (
                      <button
                        key={base.id}
                        type="button"
                        onClick={() => setSelectedBaseId(base.id)}
                        className={`min-h-[38px] rounded-md border px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'border-[#0F5C4D] bg-[#E6F0ED] text-[#0F5C4D]'
                            : 'border-[#E1E6E2] bg-white text-[#52605B] hover:border-[#CBD3CE] hover:text-[#121816]'
                        }`}
                      >
                        {base.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-md border px-3 py-2 text-xs transition-colors ${
                          checked
                            ? 'border-[#0F5C4D] bg-[#F7F8F7] text-[#121816]'
                            : 'border-[#E1E6E2] text-[#52605B] hover:border-[#CBD3CE]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="h-3.5 w-3.5 accent-[#0F5C4D]"
                          />
                          {addon.label}
                        </span>
                        <span className="font-mono tabular-nums text-[#121816]">
                          +₹{addon.price}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Form or Confirmation Receipt */}
              <div className="rounded-lg border border-[#E1E6E2] bg-white p-6 lg:p-8">
                {receipt ? (
                  <div className="py-6">
                    <CheckCircle2 className="h-10 w-10 text-[#0F5C4D]" strokeWidth={1.75} />
                    <h2 className="mt-4 font-display text-2xl font-bold text-[#121816]">
                      Deep Cleaning Booking Request Received
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#52605B]">
                      {receipt.message}
                    </p>
                    <div className="mt-6 grid grid-cols-1 gap-3 border-y border-[#E1E6E2] py-4 text-sm sm:grid-cols-2">
                      <div>
                        <span className="text-xs text-[#6D7B76]">Reference ID</span>
                        <p className="font-mono font-medium text-[#121816] tabular-nums">
                          {receipt.referenceId}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-[#6D7B76]">Attached Estimate</span>
                        <p className="font-mono font-medium text-[#0F5C4D] tabular-nums">
                          ₹{estimatedTotal.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setNotes('');
                      }}
                      className="mt-6 inline-flex min-h-[40px] items-center rounded-md border border-[#E1E6E2] px-4 py-2 text-sm font-medium text-[#121816] hover:bg-[#F7F8F7]"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <h2 className="font-display text-xl font-semibold text-[#121816]">
                      Schedule Your Deep Cleaning Appointment
                    </h2>

                    {formError && (
                      <div
                        role="alert"
                        className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                      >
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-[#121816]">
                          Full name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Suresh Krishnan"
                          className="mt-1.5 w-full rounded-md border border-[#CBD3CE] bg-white px-3.5 py-2.5 text-sm text-[#121816] placeholder:text-[#6D7B76]/70 focus:border-[#0F5C4D]"
                        />
                        {fieldErrors.name && (
                          <p className="mt-1 text-xs text-red-700">{fieldErrors.name}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="block text-sm font-medium text-[#121816]">
                          Mobile number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98422 00000"
                          className="mt-1.5 w-full rounded-md border border-[#CBD3CE] bg-white px-3.5 py-2.5 text-sm text-[#121816] placeholder:text-[#6D7B76]/70 focus:border-[#0F5C4D] tabular-nums"
                        />
                        {fieldErrors.phone && (
                          <p className="mt-1 text-xs text-red-700">{fieldErrors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium text-[#121816]">
                          Email address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="mt-1.5 w-full rounded-md border border-[#CBD3CE] bg-white px-3.5 py-2.5 text-sm text-[#121816] placeholder:text-[#6D7B76]/70 focus:border-[#0F5C4D]"
                        />
                        {fieldErrors.email && (
                          <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-locality" className="block text-sm font-medium text-[#121816]">
                          Coimbatore locality *
                        </label>
                        <select
                          id="contact-locality"
                          value={locality}
                          onChange={(e) => setLocality(e.target.value)}
                          className="mt-1.5 w-full rounded-md border border-[#CBD3CE] bg-white px-3.5 py-2.5 text-sm text-[#121816] focus:border-[#0F5C4D]"
                        >
                          {COIMBATORE_LOCALITIES.map((area) => (
                            <option key={area} value={area}>
                              {area}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.locality && (
                          <p className="mt-1 text-xs text-red-700">{fieldErrors.locality}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-service" className="block text-sm font-medium text-[#121816]">
                          Service required *
                        </label>
                        <select
                          id="contact-service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="mt-1.5 w-full rounded-md border border-[#CBD3CE] bg-white px-3.5 py-2.5 text-sm text-[#121816] focus:border-[#0F5C4D]"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-date" className="block text-sm font-medium text-[#121816]">
                          Preferred date
                        </label>
                        <input
                          id="contact-date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="mt-1.5 w-full rounded-md border border-[#CBD3CE] bg-white px-3.5 py-2.5 text-sm text-[#121816] focus:border-[#0F5C4D] tabular-nums"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-notes" className="block text-sm font-medium text-[#121816]">
                        Specific concerns (optional)
                      </label>
                      <textarea
                        id="contact-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Number of bathrooms, hard-water glass stains, renovation paint marks, or parking access notes."
                        className="mt-1.5 w-full rounded-md border border-[#CBD3CE] bg-white px-3.5 py-2.5 text-sm text-[#121816] placeholder:text-[#6D7B76]/70 focus:border-[#0F5C4D]"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0F5C4D] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0B463B] disabled:opacity-60 sm:w-auto"
                      >
                        {isSubmitting ? 'Sending request...' : 'Request Booking Confirmation'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Direct Details + Interactive SVG Coverage Map */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-[#E1E6E2] bg-white p-6">
                <h2 className="font-display text-lg font-semibold text-[#121816]">
                  Coimbatore Deep Cleaning Contact Desk
                </h2>

                <div className="mt-5 space-y-4 text-sm text-[#52605B]">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C4D]" strokeWidth={1.75} />
                    <div>
                      <p className="text-xs text-[#6D7B76]">Phone & WhatsApp</p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-medium text-[#121816] hover:text-[#0F5C4D] tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      <p className="tabular-nums">{BUSINESS_INFO.mobileDisplay}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C4D]" strokeWidth={1.75} />
                    <div>
                      <p className="text-xs text-[#6D7B76]">Email</p>
                      <a
                        href={`mailto:${BUSINESS_INFO.email}`}
                        className="font-medium text-[#121816] hover:text-[#0F5C4D]"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C4D]" strokeWidth={1.75} />
                    <div>
                      <p className="text-xs text-[#6D7B76]">Office & Supply Hub</p>
                      <p className="font-medium text-[#121816]">{BUSINESS_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C4D]" strokeWidth={1.75} />
                    <div>
                      <p className="text-xs text-[#6D7B76]">Operating Hours</p>
                      <p className="font-medium text-[#121816]">{BUSINESS_INFO.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stylized Coimbatore Coverage Map (Interactive Pins) */}
              <div className="rounded-lg border border-[#E1E6E2] bg-white p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-semibold text-[#121816]">
                    Coimbatore Deep Cleaning Service Zones
                  </h2>
                  <span className="text-xs text-[#6D7B76]">Click pin to select</span>
                </div>

                <div className="mt-4 overflow-hidden rounded-md border border-[#E1E6E2] bg-[#F7F8F7]">
                  <svg
                    viewBox="0 0 360 220"
                    role="img"
                    aria-label="Coimbatore city deep cleaning dispatch hub map"
                    className="w-full h-auto block"
                  >
                    {/* Subtle stylized arterial road geometry (Avinashi Rd, Sathy Rd, DB Rd, Trichy Rd) */}
                    <path
                      d="M 20 140 Q 120 138 198 118 T 350 118"
                      fill="none"
                      stroke="#CBD3CE"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M 198 118 L 256 56 L 285 10"
                      fill="none"
                      stroke="#CBD3CE"
                      strokeWidth="2"
                    />
                    <path
                      d="M 198 118 L 194 162 L 292 178 L 350 198"
                      fill="none"
                      stroke="#CBD3CE"
                      strokeWidth="2"
                    />
                    <path
                      d="M 145 140 L 145 92 L 138 18"
                      fill="none"
                      stroke="#CBD3CE"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 145 140 L 74 120 L 20 108"
                      fill="none"
                      stroke="#CBD3CE"
                      strokeWidth="1.5"
                    />

                    {/* Coverage radius ring */}
                    <circle
                      cx="198"
                      cy="128"
                      r="96"
                      fill="#0F5C4D"
                      fillOpacity="0.05"
                      stroke="#0F5C4D"
                      strokeOpacity="0.2"
                      strokeDasharray="4 4"
                    />

                    {/* Clickable Localities */}
                    {MAP_HUBS.map((hub) => {
                      const isSelected = locality === hub.name;
                      return (
                        <g
                          key={hub.name}
                          className="cursor-pointer"
                          onClick={() => setLocality(hub.name)}
                        >
                          <circle
                            cx={hub.x}
                            cy={hub.y}
                            r={isSelected ? 7 : hub.hq ? 6 : 4.5}
                            fill={isSelected || hub.hq ? '#0F5C4D' : '#52605B'}
                            stroke="#FFFFFF"
                            strokeWidth="2"
                          />
                          <text
                            x={hub.x}
                            y={hub.y - 11}
                            textAnchor="middle"
                            fontSize="9.5"
                            fontWeight={isSelected || hub.hq ? '600' : '500'}
                            fill={isSelected ? '#0F5C4D' : '#121816'}
                            style={{ fontFamily: 'DM Sans, sans-serif' }}
                          >
                            {hub.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#6D7B76]">
                  Selected area: <span className="font-medium text-[#121816]">{locality}</span> · {BUSINESS_INFO.serviceAreaSummary}.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <PageContentGuide guide={CONTACT_EDITORIAL_GUIDE} ctaTo={ROUTES.services} />

      <SeoKeywordSection seo={seo} />
    </>
  );
}
