/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Optimised photos are kept for 31 days, so a reader's phone and Vercel's
    // cache reuse them instead of re-checking on every visit.
    minimumCacheTTL: 2678400,
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    // The companion lives at resetyoursleep.app. The old subdomain keeps
    // working for any link already sent, carrying the path and query across.
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'sleepreset.stevenboothacupuncture.com.au' }],
        destination: 'https://resetyoursleep.app/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Nothing here is for search engines, and no page is framed elsewhere.
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'geolocation=(), camera=(), microphone=()' },
        ],
      },
      {
        // Photos, audio and the zone table change rarely; a week's cache.
        source: '/:dir(img|audio)/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      {
        source: '/zones.json',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }],
      },
      {
        // The offline helper must always be fresh, or an old one lingers.
        source: '/sw.js',
        headers: [{ key: 'Cache-Control', value: 'no-cache' }],
      },
    ];
  },
};

export default nextConfig;
