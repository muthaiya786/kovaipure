import { useEffect } from 'react';
import { DEFAULT_SITE_ORIGIN, ROUTES, SITE_BRAND } from '../data/seoConfig';

interface BreadcrumbEntry {
  name: string;
  path: string;
}

interface DocumentMetaOptions {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string[];
  ogImage?: string;
  breadcrumbs?: BreadcrumbEntry[];
  pageSchema?: Record<string, unknown> | Record<string, unknown>[];
}

const DYNAMIC_LD_ATTR = 'data-kp-dynamic-schema';

function resolveOrigin(): string {
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return DEFAULT_SITE_ORIGIN;
}

export function useDocumentMeta({
  title,
  description,
  canonicalPath,
  keywords = [],
  ogImage,
  breadcrumbs,
  pageSchema,
}: DocumentMetaOptions) {
  const keywordsKey = keywords.join('|');
  const breadcrumbsKey = JSON.stringify(breadcrumbs ?? []);
  const schemaKey = JSON.stringify(pageSchema ?? null);

  useEffect(() => {
    const origin = resolveOrigin();
    const normalizedPath = canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
    const canonicalUrl = `${origin}${normalizedPath}`;
    const fullOgImage = ogImage
      ? ogImage.startsWith('http')
        ? ogImage
        : `${origin}${ogImage}`
      : undefined;

    document.title = title;

    const setMeta = (
      selector: string,
      attribute: 'name' | 'property',
      key: string,
      content: string
    ) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attribute, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setLink = (rel: string, href: string, hreflang?: string) => {
      const selector = hreflang
        ? `link[rel="${rel}"][hreflang="${hreflang}"]`
        : `link[rel="${rel}"]:not([hreflang])`;
      let el = document.querySelector<HTMLLinkElement>(selector);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        if (hreflang) el.setAttribute('hreflang', hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    if (keywords.length > 0) {
      setMeta('meta[name="keywords"]', 'name', 'keywords', keywords.join(', '));
    }

    // OpenGraph tags
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    if (fullOgImage) {
      setMeta('meta[property="og:image"]', 'property', 'og:image', fullOgImage);
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', fullOgImage);
    }

    // Twitter tags
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    // Canonical URL + Hreflang alternates
    setLink('canonical', canonicalUrl);
    setLink('alternate', canonicalUrl, 'en-IN');
    setLink('alternate', canonicalUrl, 'x-default');

    // Inject dynamic per-page JSON-LD graph (WebPage + BreadcrumbList + page-specific Schema)
    const graphNodes: Record<string, unknown>[] = [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: 'en-IN',
        isPartOf: {
          '@id': `${origin}${ROUTES.home}#website`,
        },
        about: {
          '@id': `${origin}${ROUTES.home}#organization`,
        },
        ...(keywords.length > 0 ? { keywords: keywords.join(', ') } : {}),
        ...(fullOgImage ? { primaryImageOfPage: { '@type': 'ImageObject', url: fullOgImage } } : {}),
        publisher: {
          '@type': 'Organization',
          name: SITE_BRAND,
          url: origin,
        },
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graphNodes.push({
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${origin}${crumb.path}`,
        })),
      });
    }

    if (pageSchema) {
      const items = Array.isArray(pageSchema) ? pageSchema : [pageSchema];
      graphNodes.push(...items);
    }

    let script = document.querySelector<HTMLScriptElement>(`script[${DYNAMIC_LD_ATTR}]`);
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute(DYNAMIC_LD_ATTR, 'true');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graphNodes,
    });
  }, [title, description, canonicalPath, keywordsKey, ogImage, breadcrumbsKey, schemaKey]);
}
