// For more information about this file, see https://nextjs.org/docs/api-reference/next.config.js/introduction
module.exports = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: [],
  },
  env: {
    // Environment variables declared in 'next.config.js' are only available in the Node.js environment,
    // not in the browser.
    // To make them available in the browser also, you need to add them to 'next.config.js' under 'publicRuntimeConfig'.
  },
  async rewrites() {
    return [
      {
        source: '/:path*\u003f:query*\u0027,
        destination: '/:path*\u003f:query*',
      },
    ];
  },
}