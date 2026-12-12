import React, { useEffect } from 'react';

export interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: string;
  noindex?: boolean;
  schema?: Record<string, any> | Record<string, any>[];
}

const BASE_URL = 'https://www.aeitch.com';

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  noindex = false,
  schema,
}) => {
  useEffect(() => {
    // 1. Update Title
    const originalTitle = document.title;
    document.title = title;

    // Helper to get or create a tag
    const getOrCreateMeta = (attr: 'name' | 'property', key: string): HTMLMetaElement => {
      let meta = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attr, key);
        document.head.appendChild(meta);
      }
      return meta;
    };

    // Helper to get or create link[rel="canonical"]
    const getOrCreateCanonical = (): HTMLLinkElement => {
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      return link;
    };

    const canonicalUrl = `${BASE_URL}${canonicalPath === '/' ? '' : canonicalPath}`;

    // 2. Set Robots Meta
    const robotsMeta = getOrCreateMeta('name', 'robots');
    const prevRobots = robotsMeta.getAttribute('content');
    robotsMeta.setAttribute('content', noindex ? 'noindex, follow' : 'index, follow');

    // 3. Set Meta Description
    const metaDesc = getOrCreateMeta('name', 'description');
    const prevDesc = metaDesc.getAttribute('content');
    metaDesc.setAttribute('content', description);

    // 4. Set Canonical Link
    const canonicalLink = getOrCreateCanonical();
    const prevCanonical = canonicalLink.getAttribute('href');
    canonicalLink.setAttribute('href', canonicalUrl);

    // 4. Set OpenGraph tags
    const ogTitle = getOrCreateMeta('property', 'og:title');
    ogTitle.setAttribute('content', title);

    const ogDesc = getOrCreateMeta('property', 'og:description');
    ogDesc.setAttribute('content', description);

    const ogUrl = getOrCreateMeta('property', 'og:url');
    ogUrl.setAttribute('content', canonicalUrl);

    const ogTypeTag = getOrCreateMeta('property', 'og:type');
    ogTypeTag.setAttribute('content', ogType);

    // 5. Set Twitter tags
    const twTitle = getOrCreateMeta('name', 'twitter:title');
    twTitle.setAttribute('content', title);

    const twDesc = getOrCreateMeta('name', 'twitter:description');
    twDesc.setAttribute('content', description);

    return () => {
      document.title = originalTitle;
      if (prevRobots) robotsMeta.setAttribute('content', prevRobots);
      if (prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (prevCanonical) canonicalLink.setAttribute('href', prevCanonical);
    };
  }, [title, description, canonicalPath, ogType, noindex]);

  // Page-specific JSON-LD is rendered (not injected in an effect) so it is in the
  // prerendered HTML for crawlers that do not run JavaScript.
  if (!schema) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
};

export default SEOHead;
