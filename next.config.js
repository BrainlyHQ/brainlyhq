/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/products.html',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/careers.html',
        destination: '/careers',
        permanent: true,
      },
      {
        source: '/benefits.html',
        destination: '/benefits',
        permanent: true,
      },
      {
        source: '/tools.html',
        destination: '/tools',
        permanent: true,
      },
      {
        source: '/verify.html',
        destination: '/verify',
        permanent: true,
      },
      {
        source: '/markdown.html',
        destination: '/markdown',
        permanent: true,
      },
      {
        source: '/palette.html',
        destination: '/palette',
        permanent: true,
      },
      {
        source: '/speech.html',
        destination: '/speech',
        permanent: true,
      },
      {
        source: '/status.html',
        destination: '/status',
        permanent: true,
      },
      {
        source: '/support.html',
        destination: '/support',
        permanent: true,
      },
      {
        source: '/docs.html',
        destination: '/docs',
        permanent: true,
      },
      {
        source: '/brainlyhub.html',
        destination: '/brainlyhub',
        permanent: true,
      },
      {
        source: '/hub-package.html',
        destination: '/hub-package',
        permanent: true,
      },
      {
        source: '/instal.html',
        destination: '/instal',
        permanent: true,
      },
      {
        source: '/maintenance.html',
        destination: '/maintenance',
        permanent: true,
      },
      {
        source: '/exclusive.html',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
