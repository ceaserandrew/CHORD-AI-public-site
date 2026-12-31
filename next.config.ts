import type {NextConfig} from 'next';
import {PHASE_DEVELOPMENT_SERVER} from 'next/constants';

export default function createNextConfig(phase: string): NextConfig {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    reactStrictMode: true,
    eslint: {
      ignoreDuringBuilds: true,
    },
    typescript: {
      ignoreBuildErrors: false,
    },
    // Allow access to remote image placeholder.
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'picsum.photos',
          port: '',
          pathname: '/**', // This allows any path under the hostname
        },
      ],
    },
    output: 'standalone',
    productionBrowserSourceMaps: false,
    transpilePackages: ['motion'],
    experimental: {
      webpackMemoryOptimizations: true,
      webpackBuildWorker: false,
      cpus: 1,
    },
    async redirects() {
      return [
        {
          source: '/about',
          destination: '/company/about',
          permanent: true,
        },
        {
          source: '/organization',
          destination: '/company/mission',
          permanent: true,
        },
        {
          source: '/collaborate',
          destination: '/company/contact',
          permanent: true,
        },
        {
          source: '/intro',
          destination: '/narrative',
          permanent: true,
        },
        {
          source: '/journey',
          destination: '/narrative',
          permanent: true,
        },
      ];
    },
    async rewrites() {
      return [
        {
          source: '/llms.txt',
          destination: '/geo/llms',
        },
        {
          source: '/llms-full.txt',
          destination: '/geo/llms-full',
        },
      ];
    },
    webpack: (config, {dev}) => {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      if (dev && process.env.DISABLE_HMR === 'true') {
        config.watchOptions = {
          ignored: /.*/,
        };
      }
      return config;
    },
  };
}
