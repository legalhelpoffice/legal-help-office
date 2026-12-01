/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath: "/legal-help-office",
  assetPrefix: "/legal-help-office/",
  images: { unoptimized: true }
};
export default nextConfig;
