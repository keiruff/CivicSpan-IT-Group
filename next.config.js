/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/internship', destination: '/internships', permanent: true },
      { source: '/resources', destination: '/topics', permanent: true },
      { source: '/workforce', destination: '/workforce-development', permanent: true },
    ]
  },
}

module.exports = nextConfig
