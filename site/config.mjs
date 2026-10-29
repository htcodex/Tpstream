// Global site configuration. Everything brand-related lives here so the whole
// site can be re-skinned or re-pointed at a new domain in one edit.
// Override the production domain at build time: SITE_URL=https://example.com npm run build

const rawUrl = process.env.SITE_URL || 'https://www.tpstream.tv';

export const SITE = {
  name: 'TPStream',
  legalName: 'TPStream Media',
  url: rawUrl.replace(/\/+$/, ''),
  lang: 'en',
  locale: 'en_US',
  tagline: 'IPTV subscriptions, players and setup guides that actually work',
  description:
    'TPStream is an independent IPTV knowledge hub: compare subscription plans, set up any device in minutes, fix buffering and build a channel lineup you will actually watch.',
  email: 'support@tpstream.tv',
  editorialEmail: 'hello@tpstream.tv',
  themeColor: '#0b1020',
  defaultOgImage: '/assets/img/og-default.jpg',
  updated: '2026-10-29',
  founded: '2019',
  author: {
    name: 'TPStream Editorial Team',
    role: 'IPTV, streaming and home-network specialists',
  },
  social: {
    x: 'https://x.com/tpstream',
    youtube: 'https://www.youtube.com/@tpstream',
    telegram: 'https://t.me/tpstream',
  },
  // Primary conversion paths used by every CTA component.
  ctas: {
    trial: '/iptv-subscription/free-trial/',
    pricing: '/iptv-subscription/plans-and-pricing/',
    contact: '/contact/',
  },
  disclaimer:
    'TPStream publishes setup guides, buyer education and technical troubleshooting. We do not host, restream or distribute copyrighted channels, and we are not affiliated with any channel, league or broadcaster. Only use IPTV services and playlists you are licensed to access in your country.',
};

export function absolute(pathname = '/') {
  return SITE.url + (pathname.startsWith('/') ? pathname : `/${pathname}`);
}
