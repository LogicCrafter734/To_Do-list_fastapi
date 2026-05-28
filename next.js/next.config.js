/** @type {import('next').NextConfig} */
const nextConfig = {
  /* correct: allowedDevOrigins goes here at the root level */
  allowedDevOrigins: [
    "10.198.249.74", 
    "localhost:3000"
  ],
  
  experimental: {
    /* other experimental features would go here */
  }
};

module.exports = nextConfig;
