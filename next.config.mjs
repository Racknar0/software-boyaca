/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  redirects() {
    return [{ source: '/projets', destination: '/#projets', permanent: true }];
  },
};

export default nextConfig;
