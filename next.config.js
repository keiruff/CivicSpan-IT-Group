/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [{ source: '/year-in-review', destination: '/year-in-review/index.html' }]
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/capabilities.html', destination: '/capabilities', permanent: true },
      { source: '/internship', destination: '/internships', permanent: true },
      { source: '/resources', destination: '/topics', permanent: true },
      { source: '/workforce', destination: '/workforce-development', permanent: true },
    ]
  },
}

module.exports = nextConfig
