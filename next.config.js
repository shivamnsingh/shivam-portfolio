/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
  },
  async redirects() {
    // The old /about route was an unused template page; send visitors to the
    // real About section instead of a 404.
    return [{ source: "/about", destination: "/#about", permanent: true }];
  },
};

module.exports = nextConfig;
