/** @type {import('next').NextConfig} */
// GitHub Pages serves this from /Peak-Roofing-Co. The preview host serves it from the root.
const basePath = process.env.CF_PAGES ? '' : process.env.NODE_ENV === 'production' ? '/Peak-Roofing-Co' : ''

const nextConfig = {
  output: 'export',
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  basePath: basePath,
  assetPrefix: basePath ? basePath + '/' : '',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

module.exports = nextConfig
