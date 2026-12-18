/** @type {import('next').NextConfig} */

const isDev = process.env.NODE_ENV !== "production";

// Strict Content Security Policy. Fonts are self-hosted by next/font, so no
// third-party origins are needed. 'unsafe-inline' is required for Next.js's
// inline bootstrap scripts on statically rendered pages and for framer-motion's
// inline styles; 'unsafe-eval' is only allowed in development (React Refresh).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Force HTTPS for two years, including subdomains (HSTS preload-eligible).
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Old top-level portfolio addresses permanently redirect to their new home
  // under /visual-portfolio. The exact rules come first so a bare address lands
  // directly on its target without a trailing-slash double redirect; the
  // subtree rules cover any future detail pages. /events has no subtree rule
  // because public/events/* holds the event photos, which must be served as-is.
  async redirects() {
    return [
      { source: "/work", destination: "/visual-portfolio/work", permanent: true },
      { source: "/oss", destination: "/visual-portfolio/oss", permanent: true },
      { source: "/about", destination: "/visual-portfolio/about", permanent: true },
      { source: "/events", destination: "/visual-portfolio/events", permanent: true },
      { source: "/contact", destination: "/visual-portfolio/contact", permanent: true },
      { source: "/work/:path+", destination: "/visual-portfolio/work/:path+", permanent: true },
      { source: "/oss/:path+", destination: "/visual-portfolio/oss/:path+", permanent: true },
      { source: "/about/:path+", destination: "/visual-portfolio/about/:path+", permanent: true },
      { source: "/contact/:path+", destination: "/visual-portfolio/contact/:path+", permanent: true },
    ];
  },
};

export default nextConfig;
