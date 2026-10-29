import { section, callout, steps, checklist, table } from '../components.mjs';

const UPDATED = '2026-10-29';

export const pages = [
  {
    type: 'home',
    path: '/',
    slug: 'home',
    title: 'IPTV Without the Guesswork',
    seoTitle: 'TPStream: IPTV Guides, Setup & Subscription Advice',
    navTitle: 'Home',
    lede: 'Five topic clusters, 45+ tested guides and no channel-count hype. Learn how to buy an IPTV subscription, set it up on any device, tune your player and fix the problems that actually happen.',
    metaDescription:
      'Independent IPTV guides: compare subscription plans, set up Firestick, Smart TV and Android, choose a player, fix buffering and build your channel lineup.',
    excerpt: 'Independent IPTV guides for subscriptions, setup, players, playlists and channels.',
    primaryKeyword: 'iptv guide',
    keywords: ['iptv guide', 'iptv subscription', 'iptv setup', 'iptv player', 'm3u playlist', 'iptv channels'],
    updated: UPDATED,
    heroImage: {
      slot: 'home-hero-iptv-setup',
      alt: 'Modern living room with a large television showing an IPTV channel guide and a streaming device on the shelf',
      caption: 'The setup that works is the boring one: wired where possible, a real player and the right plan size.',
      width: 1200,
      height: 800,
    },
    sections: [],
    faqs: [
      {
        q: 'What is IPTV and how does it work?',
        a: 'IPTV delivers television over an internet connection instead of satellite or cable. Your provider gives you either an M3U playlist URL or Xtream Codes credentials, and a player app on your device turns those into a browsable channel list with a programme guide.',
      },
      {
        q: 'Do I need a smart TV to use IPTV?',
        a: 'No. Any device with a player app works: a Fire TV Stick, Android box, phone, tablet, PC, or even an older TV with an HDMI stick attached. Smart TVs are convenient but not required.',
      },
      {
        q: 'How much internet speed does IPTV need?',
        a: 'About 10 Mbps per HD stream and 30 Mbps per 4K stream, measured at the device. A 50 Mbps line comfortably handles two HD streams; a family using three screens including 4K should look at 100 Mbps or more.',
      },
      {
        q: 'Is IPTV legal?',
        a: 'The technology is legal. Legality depends on whether the provider holds distribution rights for the content it serves. TPStream publishes technical education only and does not sell or host channels; check the rules in your own country.',
      },
      {
        q: 'What is the best IPTV player?',
        a: 'TiviMate is the strongest option on Android TV and Fire TV for EPG and recording; IPTV Smarters Pro is the most widely supported across platforms. The right pick depends on your device and whether you need catch-up and recording.',
      },
    ],
    images: [],
    related: [],
  },
  {
    type: 'blog-index',
    path: '/blog/',
    slug: 'blog',
    title: 'IPTV Blog: Practical Guides, Tests and Fixes',
    seoTitle: 'IPTV Blog: Guides, Tests & Troubleshooting',
    navTitle: 'Blog',
    lede: 'Long-form articles on the parts of IPTV that trip people up: buffering that is not the provider, players worth paying for, billing traps and the honest comparison with cable.',
    metaDescription:
      'Practical IPTV articles: buffering fixes, player reviews, Firestick tips, legality explainers and honest comparisons with cable and satellite TV.',
    excerpt: 'Practical IPTV articles, tests and fixes from the TPStream editorial team.',
    primaryKeyword: 'iptv blog',
    keywords: ['iptv blog', 'iptv guides', 'iptv tips', 'iptv troubleshooting'],
    updated: UPDATED,
    sections: [],
    faqs: [],
    images: [],
    heroImage: {
      slot: 'blog-index-hero',
      alt: 'Desk with a laptop, notebook and remote control showing an IPTV article being drafted',
      caption: 'Every article starts with a test on real hardware and a real connection.',
      width: 1200,
      height: 800,
    },
    related: [],
  },
];
