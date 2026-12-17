/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true
  },
  async redirects() {
    return [
      {
        source: '/pitch',
        destination: '/',
        permanent: true
      },
      {
        source: '/08_Design_System',
        destination: '/design-system',
        permanent: true
      }
    ];
  }
};

export default nextConfig;
