
/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["172.28.38.144"],

  reactCompiler: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "demos.pixinvent.com",
        pathname: "/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/**",
      },
    ],
  },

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
