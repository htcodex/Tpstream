// Loads every content module, normalizes it into one page graph and exposes
// helpers used by the renderer, the build script and the checker.

import { SITE } from '../config.mjs';
import { CLUSTERS, CLUSTER_BY_ID } from './clusters.mjs';
import { posts as blogPosts } from './blog.mjs';
import { pages as infoPages } from './pages.mjs';
import * as subscription from './clusters/subscription.mjs';
import * as setup from './clusters/setup.mjs';
import * as players from './clusters/players.mjs';
import * as m3u from './clusters/m3u.mjs';
import * as channels from './clusters/channels.mjs';
import { wordCount, readTime } from '../render.mjs';

const CLUSTER_MODULES = { subscription, setup, players, m3u, channels };

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function normalizeImage(img, fallbackAlt) {
  if (!img) return null;
  return {
    slot: img.slot,
    src: img.src || null,
    alt: img.alt || fallbackAlt || '',
    caption: img.caption || '',
    width: img.width || 1200,
    height: img.height || 800,
  };
}

function buildPage(raw, meta) {
  const { type, path, clusterId = null, pillarPath = null } = meta;
  const cluster = clusterId ? CLUSTER_BY_ID[clusterId] : null;
  const sections = asArray(raw.sections).map((block, i) => ({
    id: block.id || `section-${i + 1}`,
    heading: block.heading,
    html: block.html,
  }));
  const faqs = asArray(raw.faqs).map((item) => ({ q: item.q, a: item.a }));
  const keywords = [...new Set([raw.primaryKeyword, ...asArray(raw.keywords)].filter(Boolean))];
  const bodyHtml = [raw.intro, ...sections.map((s) => s.html), ...faqs.map((f) => f.a)].join(' ');
  const words = wordCount(bodyHtml);

  return {
    ...raw,
    type,
    path,
    cluster: clusterId,
    clusterSlug: cluster?.slug || null,
    clusterLabel: cluster?.label || raw.clusterLabel || 'IPTV guides',
    pillarPath,
    navTitle: raw.navTitle || raw.title,
    seoTitle: raw.seoTitle || raw.title,
    fullTitle: raw.seoTitle ? `${raw.seoTitle} | ${SITE.name}` : `${raw.title} | ${SITE.name}`,
    metaDescription: raw.metaDescription || raw.excerpt || '',
    lede: raw.lede || raw.excerpt || '',
    excerpt: raw.excerpt || raw.metaDescription || '',
    intro: raw.intro || '',
    sections,
    faqs,
    keywords,
    primaryKeyword: raw.primaryKeyword || keywords[0] || '',
    images: asArray(raw.images).map((img) => normalizeImage(img)).filter(Boolean),
    heroImage: normalizeImage(raw.heroImage),
    keyPoints: asArray(raw.keyPoints),
    relatedPaths: asArray(raw.related),
    related: [],
    children: [],
    words,
    readTime: readTime(bodyHtml),
    updated: raw.updated || SITE.updated,
    published: raw.published || raw.updated || SITE.updated,
    badge: raw.badge || (type === 'blog' ? 'Blog' : cluster ? cluster.label : 'Guide'),
    postCategory: raw.postCategory || 'buying',
    noindex: Boolean(raw.noindex),
    railCta: raw.railCta || null,
    eyebrow: raw.eyebrow || (cluster ? cluster.eyebrow : ''),
    breadcrumbs: [],
  };
}


/* ------------------------------------------------------------- assemble */

const pages = [];
const byPath = new Map();

function push(page) {
  if (byPath.has(page.path)) throw new Error(`Duplicate path: ${page.path}`);
  pages.push(page);
  byPath.set(page.path, page);
}

for (const cluster of CLUSTERS) {
  const mod = CLUSTER_MODULES[cluster.id];
  if (!mod) throw new Error(`Missing content module for cluster "${cluster.id}"`);

  const pillar = buildPage(mod.pillar, {
    type: 'pillar',
    path: `/${cluster.slug}/`,
    clusterId: cluster.id,
  });
  pillar.heroImage = normalizeImage(mod.pillar.heroImage, cluster.label);
  push(pillar);

  const children = asArray(mod.children).map((raw) =>
    buildPage(raw, {
      type: 'child',
      path: `/${cluster.slug}/${raw.slug}/`,
      clusterId: cluster.id,
      pillarPath: pillar.path,
    }),
  );
  children.forEach(push);
  pillar.children = children;
}

for (const raw of blogPosts) {
  push(
    buildPage(raw, {
      type: 'blog',
      path: `/blog/${raw.slug}/`,
      clusterId: raw.clusterId || null,
      pillarPath: raw.clusterId ? `/${CLUSTER_BY_ID[raw.clusterId].slug}/` : null,
    }),
  );
}

for (const raw of infoPages) {
  push(
    buildPage(raw, {
      type: raw.type || 'page',
      path: raw.path,
      clusterId: null,
    }),
  );
}

/* ------------------------------------------------ links & breadcrumbs */

for (const page of pages) {
  if (page.type === 'child') {
    const pillar = byPath.get(page.pillarPath);
    const siblingLinks = (pillar?.children || [])
      .filter((s) => s.path !== page.path)
      .map((s) => s.path);
    page.relatedPaths = [...new Set([...page.relatedPaths, page.pillarPath, ...siblingLinks])];
  }

  page.related = page.relatedPaths
    .map((target) => byPath.get(target))
    .filter(Boolean)
    .filter((item) => item.path !== page.path)
    .slice(0, 3);

  const home = { label: 'Home', path: '/' };
  if (page.type === 'pillar') {
    page.breadcrumbs = [home, { label: page.clusterLabel, path: page.path }];
  } else if (page.type === 'child') {
    page.breadcrumbs = [
      home,
      { label: page.clusterLabel, path: page.pillarPath },
      { label: page.navTitle, path: page.path },
    ];
  } else if (page.type === 'blog') {
    page.breadcrumbs = [home, { label: 'Blog', path: '/blog/' }, { label: page.navTitle, path: page.path }];
  } else if (page.type === 'home') {
    page.breadcrumbs = [home];
  } else {
    page.breadcrumbs = [home, { label: page.navTitle, path: page.path }];
  }
}

const childrenByCluster = new Map();
for (const cluster of CLUSTERS) {
  const pillar = pages.find((p) => p.type === 'pillar' && p.cluster === cluster.id);
  childrenByCluster.set(cluster.id, pillar.children || []);
}

const posts = pages.filter((p) => p.type === 'blog').sort((a, b) => (a.published < b.published ? 1 : -1));

export const CONTEXT = {
  pages,
  byPath,
  posts,
  clusters: CLUSTERS,
  childrenByCluster,
  home: byPath.get('/'),
  images: new Map(),
};

export { pages, byPath, posts, childrenByCluster };
