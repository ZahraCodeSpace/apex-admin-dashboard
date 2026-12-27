/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
    allowedDevOrigins: ["172.28.38.144"],
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
