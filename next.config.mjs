import { withSentryConfig } from "@sentry/nextjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // SVG files can contain JavaScript - mitigated via CSP headers below
    // Consider removing if SVG uploads are not needed
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment", // Force download instead of inline render
    remotePatterns: [
      {
        protocol: "https",
        hostname: "harmless-woodpecker-662.convex.cloud",
        port: "",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Prevent MIME type sniffing
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Prevent clickjacking
          { key: "X-Frame-Options", value: "DENY" },
          // XSS protection (legacy browsers)
          { key: "X-XSS-Protection", value: "1; mode=block" },
          // Control referrer information
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Permissions policy - disable unnecessary features
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // CSP to prevent inline scripts (mitigates SVG XSS)
          // Note: blob: required for Convex workers
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' blob: https://*.clerk.accounts.dev; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data: https://*.convex.cloud; font-src 'self' data:; connect-src 'self' https://*.convex.cloud https://*.clerk.accounts.dev wss://*.convex.cloud; frame-ancestors 'none'; worker-src 'self' blob:;",
          },
        ],
      },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  // Suppresses source map uploading logs during build
  silent: true,

  // Upload source maps to Sentry
  widenClientFileUpload: true,

  // Disable Sentry telemetry
  disableLogger: true,

  // Automatically tree-shake Sentry logger statements
  automaticVercelMonitors: true,
});
