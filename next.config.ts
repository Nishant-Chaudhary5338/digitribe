import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [320, 375, 640, 768, 1024, 1280, 1536, 1920],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/fonts/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/work',
        destination: '/about',
        permanent: false,
      },
      // The DTC/SaaS split is retired -- the DTC variant is now the site itself.
      { source: '/dtc', destination: '/', permanent: true },
      { source: '/dtc/:path*', destination: '/:path*', permanent: true },
      { source: '/saas', destination: '/', permanent: true },
      { source: '/saas/:path*', destination: '/:path*', permanent: true },
    ]
  },
}

export default nextConfig
