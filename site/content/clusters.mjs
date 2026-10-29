// ---------------------------------------------------------------------------
// TOPIC CLUSTER REGISTRY (a.k.a. pillar / cluster architecture)
// ---------------------------------------------------------------------------
// Each object below is one pillar page. `slug` doubles as the pillar URL and
// as the folder that holds its child pages, so every child inherits topical
// relevance from the pillar it links back to.
//
// Keyword source of truth: data/keywords.csv
// Swap that file's contents for your own keyword export, then keep the
// `primaryKeyword` / `keywords` values here in sync (scripts/check.mjs warns
// when a primary keyword never appears on its target page).
// ---------------------------------------------------------------------------

export const CLUSTERS = [
  {
    id: 'subscription',
    slug: 'iptv-subscription',
    nav: 'Subscription',
    label: 'IPTV Subscription',
    index: '01',
    eyebrow: 'Pillar 01 - Buying an IPTV subscription',
    primaryKeyword: 'iptv subscription',
    keywords: [
      'iptv subscription',
      'iptv subscription plans',
      'iptv subscription price',
      'buy iptv subscription',
      'best iptv subscription',
      'iptv free trial',
      'iptv subscription multi device',
    ],
    blurb:
      'Plans, free trials, 4K tiers, device limits and billing - everything that decides whether an IPTV subscription is worth paying for.',
    short: 'Compare plans, trials, 4K tiers and billing terms before you pay for a single month.',
    accent: 'cyan',
    icon: 'card',
    // Sidebar image slot for the pillar hero. Placeholders are generated
    // automatically until real artwork is dropped into site/assets/img.
    heroSlot: 'pillar-iptv-subscription',
  },
  {
    id: 'setup',
    slug: 'iptv-setup',
    nav: 'Setup',
    label: 'IPTV Setup by Device',
    index: '02',
    eyebrow: 'Pillar 02 - Installing IPTV on your device',
    primaryKeyword: 'iptv setup',
    keywords: [
      'iptv setup',
      'how to set up iptv',
      'iptv firestick setup',
      'iptv smart tv setup',
      'iptv on android box',
      'iptv app installation',
      'iptv activation code',
    ],
    blurb:
      'Step-by-step activation on Firestick, Samsung and LG Smart TVs, Android boxes, iPhones, computers and MAG/Formuler receivers.',
    short: 'Device-by-device activation walkthroughs with the exact menus, codes and settings you need.',
    accent: 'violet',
    icon: 'device',
    heroSlot: 'pillar-iptv-setup',
  },
  {
    id: 'players',
    slug: 'iptv-players',
    nav: 'Players',
    label: 'IPTV Players & Apps',
    index: '03',
    eyebrow: 'Pillar 03 - Choosing an IPTV player',
    primaryKeyword: 'iptv player',
    keywords: [
      'iptv player',
      'best iptv player',
      'iptv smarters pro',
      'tivimate',
      'xciptv',
      'perfect player',
      'iptv player comparison',
    ],
    blurb:
      'IPTV Smarters Pro, TiviMate, XCIPTV, Perfect Player and the settings that separate a smooth player from a stuttering one.',
    short: 'The app layer matters as much as the playlist. Pick the right player and tune it properly.',
    accent: 'amber',
    icon: 'play',
    heroSlot: 'pillar-iptv-players',
  },
  {
    id: 'm3u',
    slug: 'm3u-playlist',
    nav: 'M3U & EPG',
    label: 'M3U Playlists & EPG',
    index: '04',
    eyebrow: 'Pillar 04 - Playlists, servers and EPG',
    primaryKeyword: 'm3u playlist',
    keywords: [
      'm3u playlist',
      'iptv m3u link',
      'xtream codes api',
      'iptv epg',
      'iptv buffering fix',
      'iptv reseller panel',
      'm3u url',
    ],
    blurb:
      'What an M3U file really is, how Xtream Codes works, EPG that stays in sync and fixes for buffering, 403 and timeout errors.',
    short: 'Playlist formats, EPG sources, server health checks and the fixes for 403, 401 and buffering errors.',
    accent: 'emerald',
    icon: 'list',
    heroSlot: 'pillar-m3u-playlist',
  },
  {
    id: 'channels',
    slug: 'iptv-channels',
    nav: 'Channels',
    label: 'Channels & Content',
    index: '05',
    eyebrow: 'Pillar 05 - Channels, sports and VOD',
    primaryKeyword: 'iptv channels',
    keywords: [
      'iptv channels',
      'iptv sports channels',
      'iptv movies vod',
      'arabic iptv channels',
      'uk us iptv channels',
      '4k iptv channels',
      'kids iptv channels',
    ],
    blurb:
      'Sports, movies and VOD, Arabic and UK/US lineups, 4K/UHD streams plus the kids and family channels worth pinning.',
    short: 'Build a lineup around what you actually watch: sports, VOD, regional bouquets, 4K and kids.',
    accent: 'rose',
    icon: 'tv',
    heroSlot: 'pillar-iptv-channels',
  },
];

export const CLUSTER_BY_ID = Object.fromEntries(CLUSTERS.map((c) => [c.id, c]));

export function clusterForSlug(slug) {
  const found = CLUSTERS.find((c) => c.slug === slug);
  if (!found) throw new Error(`Unknown cluster slug: ${slug}`);
  return found;
}
