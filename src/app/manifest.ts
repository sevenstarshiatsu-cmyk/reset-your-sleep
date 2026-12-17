import type { MetadataRoute } from 'next';

// Lets a reader add the companion to their home screen like an app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Reset Your Sleep',
    short_name: 'Sleep reset',
    description: 'A free five-day sleep reset from Steven Booth, built around light and dark.',
    start_url: '/wind-down',
    display: 'standalone',
    background_color: '#17120D',
    theme_color: '#17120D',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
