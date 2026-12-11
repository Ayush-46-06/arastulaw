import { useEffect } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';

function upsertMetaTag(attrName, attrValue, content) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!content) {
    if (tag) tag.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!url) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function toAbsoluteUrl(value, origin) {
  if (!value) return '';
  if (value.startsWith('http://') || value.startsWith('https://')) {
    return value;
  }
  const cleanPath = value.startsWith('/') ? value : `/${value}`;
  return `${origin}${cleanPath}`;
}

/**
 * Updates document head metadata, Open Graph, Twitter cards, canonical link, and JSON-LD schema.
 */
export default function SeoHead({
  title,
  description,
  keywords = [],
  canonicalPath,
  image,
  type = 'website',
  noindex = false,
  publishedTime = '',
  modifiedTime = '',
  section = '',
  author = '',
  structuredData = null,
}) {
  const fullTitle = title
    ? `${title} | ${SITE_CONFIG.firmName}`
    : `${SITE_CONFIG.firmName} — One Stop Boutique Law Firm in New Delhi`;
  const finalDescription =
    description ||
    'Arastu Law is a New Delhi boutique law firm advising on corporate law, IBC insolvency, IPR, arbitration, litigation, and regulatory compliances.';
  const keywordsContent = Array.isArray(keywords)
    ? keywords.filter(Boolean).join(', ')
    : String(keywords || '');
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const canonicalUrl = canonicalPath ? `${origin}${canonicalPath}` : window.location.href;
  const resolvedImage = toAbsoluteUrl(image || '/arastu-logo.jpg', origin);

  useEffect(() => {
    document.title = fullTitle;

    upsertMetaTag('name', 'description', finalDescription);
    upsertMetaTag('name', 'keywords', keywordsContent);
    upsertMetaTag(
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'
    );

    upsertMetaTag('property', 'og:site_name', SITE_CONFIG.firmName);
    upsertMetaTag('property', 'og:locale', 'en_IN');
    upsertMetaTag('property', 'og:type', type);
    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', finalDescription);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', resolvedImage);

    if (type === 'article') {
      upsertMetaTag('property', 'article:published_time', publishedTime);
      upsertMetaTag('property', 'article:modified_time', modifiedTime);
      upsertMetaTag('property', 'article:section', section);
      upsertMetaTag('property', 'article:author', author);
    } else {
      upsertMetaTag('property', 'article:published_time', '');
      upsertMetaTag('property', 'article:modified_time', '');
      upsertMetaTag('property', 'article:section', '');
      upsertMetaTag('property', 'article:author', '');
    }

    upsertMetaTag(
      'name',
      'twitter:card',
      resolvedImage ? 'summary_large_image' : 'summary'
    );
    upsertMetaTag('name', 'twitter:title', fullTitle);
    upsertMetaTag('name', 'twitter:description', finalDescription);
    upsertMetaTag('name', 'twitter:image', resolvedImage);

    upsertCanonical(noindex ? '' : canonicalUrl);

    const existingJsonLd = document.getElementById('arastu-seo-jsonld');
    if (structuredData && !noindex) {
      const script = existingJsonLd || document.createElement('script');
      script.id = 'arastu-seo-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      if (!existingJsonLd) {
        document.head.appendChild(script);
      }
    } else if (existingJsonLd) {
      existingJsonLd.remove();
    }
  }, [
    fullTitle,
    finalDescription,
    keywordsContent,
    canonicalUrl,
    resolvedImage,
    type,
    noindex,
    publishedTime,
    modifiedTime,
    section,
    author,
    structuredData,
  ]);

  return null;
}
