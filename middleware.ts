/**
 * Vercel Routing Middleware: return 410 Gone for spam URLs left over from an
 * old hack of a previous edition of aeitch.com (Japanese "shop" pages,
 * Vietnamese casino/betting slugs, ?shop query strings).
 * 410 tells Google these pages are permanently gone, so it drops them from
 * its crawl faster than a 404. Real AEITCH routes are never affected.
 */
export const config = {
  matcher: ['/', '/shop/:path*', '/store/:path*', '/:slug'],
};

const KNOWN_SINGLE_SEGMENT = new Set([
  'about', 'contact', 'pricing', 'solutions', 'insights', 'stack', 'case-studies',
  'privacy-policy', 'terms-of-service', '404', 'sitemap.xml', 'robots.txt', 'rss.xml',
  'logo.png', 'favicon.ico', 'favicon.png', 'favicon.svg', 'manifest.json', 'llms.txt',
]);

const SPAM_SLUG =
  /(casino|88|soi-keo|xo-so|nha-cai|keo-|dang-nhap|dang-ky|fabet|hit-club|lich-bay|ngan-hang|de-ve-|de-ra-|so-mien|kqbd|phim-|minh-phu|sieu-no|chocopie|coi-xe|chac-heo|y6-|emil-fukada|\.shtml$|\.htm$)/i;

const gone = () =>
  new Response('410 Gone', {
    status: 410,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex' },
  });

export default function middleware(request: Request): Response | undefined {
  const url = new URL(request.url);
  const path = url.pathname;

  if (path.startsWith('/shop/') || path.startsWith('/store/')) return gone();

  if (path === '/' && /^\?shop/i.test(url.search)) return gone();

  const segments = path.split('/').filter(Boolean);
  if (segments.length === 1) {
    const slug = decodeURIComponent(segments[0]).toLowerCase();
    if (!KNOWN_SINGLE_SEGMENT.has(slug) && SPAM_SLUG.test(slug)) return gone();
  }

  return undefined;
}
