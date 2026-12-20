import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const isDev = process.env.NODE_ENV !== 'production';

const csp = [
  "default-src 'self'",
  // Next.js App Router needs unsafe-inline for hydration scripts and JSON-LD;
  // 'unsafe-eval' is required ONLY in dev (React DevTools / HMR / Fast Refresh).
  // Vercel Analytics loads from va.vercel-scripts.com.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://va.vercel-scripts.com https://www.googletagmanager.com`,
  // Inline styles are used extensively via style={} props throughout the app
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https:",
  "media-src 'self'",
  "connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com https://*.google-analytics.com https://www.googletagmanager.com",
  // Embedded sample report on /projekty and /en/projects
  "frame-src 'self' https://app.powerbi.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    qualities: [75, 80, 82],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
  async rewrites() {
    return [
      // iOS Safari requests these fixed paths regardless of <link rel="apple-touch-icon">
      { source: '/apple-touch-icon.png', destination: '/apple-icon' },
      { source: '/apple-touch-icon-precomposed.png', destination: '/apple-icon' },
    ];
  },
  async redirects() {
    return [
      // Retired reporting-maturity quiz (archived outside the repo)
      { source: '/audyt', destination: '/szkolenia', permanent: true },
      // Wedding invitation QR code (printed) — TEMPORARY test target; change destination when the final page is ready
      { source: '/wesele', destination: 'https://www.wp.pl/', permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path((?!og\\.jpg).*)',
        headers: [
          { key: 'X-Content-Type-Options',      value: 'nosniff' },
          { key: 'X-Frame-Options',              value: 'DENY' },
          { key: 'Referrer-Policy',              value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy',           value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
          { key: 'Strict-Transport-Security',    value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Content-Security-Policy',      value: csp },
          { key: 'X-DNS-Prefetch-Control',       value: 'on' },
        ],
      },
      {
        source: '/og.jpg',
        headers: [
          { key: 'Cache-Control',              value: 'public, max-age=31536000, immutable' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'X-Content-Type-Options',     value: 'nosniff' },
        ],
      },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
