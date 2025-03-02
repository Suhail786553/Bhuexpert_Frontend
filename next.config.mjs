/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      domains: ["www.codealpha.tech"],
      remotePatterns: [
        {
          protocol: "https",
          hostname: "picsum.photos",
        },
      ],
    },
  };
  
  export default nextConfig;
  