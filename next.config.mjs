/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      domains: ["www.codealpha.tech", "images.unsplash.com","aoyamalifts.com.my","ele-spec.com"],
      remotePatterns: [
        {
          protocol: "https",
          hostname: "picsum.photos",
        },
        {
          protocol: "https",
          hostname: "imagedelivery.net",
        },
      ],
    },
  };
  
  export default nextConfig;
  