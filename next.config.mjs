/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  // The custom domain serves from the domain root, not the GitHub project subpath.
  images: { unoptimized: true }
};
export default nextConfig;
