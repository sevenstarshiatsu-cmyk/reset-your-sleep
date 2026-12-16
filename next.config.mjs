/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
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
    ];
  },
};

export default nextConfig;
