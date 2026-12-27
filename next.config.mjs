/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      { source: '/approach', destination: '/about#method', permanent: true },
      { source: '/:legacyCareer(career|jobs|join-us|vacancies|open-roles|open-positions|job-openings)/:path*', destination: '/careers', permanent: true },
      { source: '/pages/:legacyCareer(careers|career|jobs|join-us|vacancies|open-roles|open-positions|job-openings)/:path*', destination: '/careers', permanent: true },
      { source: '/company/:legacyCareer(careers|jobs)/:path*', destination: '/careers', permanent: true },
      { source: '/careers/customer-success-manager', destination: '/careers', permanent: false },
      { source: '/work/scalable-saas-platform', destination: '/work/fashion-logistics-crm', permanent: true },
      { source: '/industries/ecommerce', destination: '/d2c', permanent: true },
    ]
  },
}

export default nextConfig
