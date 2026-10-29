// Rendering engine: turns normalized page objects into static HTML.
// No framework, no dependencies - just template strings and a CSS file.

import { SITE, absolute } from './config.mjs';
import { CLUSTERS } from './content/clusters.mjs';

/* ------------------------------------------------------------------ utils */

export function esc(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .replace(/&amp;/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function stripTags(html = '') {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export function wordCount(html = '') {
  const text = stripTags(html);
  return text ? text.split(/\s+/).length : 0;
}

export function readTime(html = '') {
  return Math.max(3, Math.round(wordCount(html) / 220));
}

export function formatDate(iso) {
  const date = new Date(`${iso}T12:00:00Z`);
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

const ICONS = {
  card: '<path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-11Z"/><path d="M3 9.5h18M7 15h4"/>',
  device: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5 16 12l-6 3.5v-7Z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  tv: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="m8 2 4 4 4-4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  shield: '<path d="m12 3 7 3v6c0 4-3 7.5-7 9-4-1.5-7-5-7-9V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18-2.5-3-2.5-15 0-18Z"/>',
};

export function icon(name, className = 'icon') {
  return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.spark}</svg>`;
}

/* ----------------------------------------------------------------- images */

export function figure(ctx, img, variant = 'rail') {
  const resolved = ctx.images.get(img.slot);
  const src = img.src || resolved?.src || `/assets/img/${img.slot}.svg`;
  const isSvg = src.endsWith('.svg');
  const width = img.width || resolved?.width || 1200;
  const height = img.height || resolved?.height || 800;
  const loading = variant === 'hero' ? 'eager' : 'lazy';
  const fetchPriority = variant === 'hero' ? ' fetchpriority="high"' : '';
  return `<figure class="media media--${variant}">
  <img src="${esc(src)}" alt="${esc(img.alt || '')}" width="${width}" height="${height}" loading="${loading}" decoding="async"${fetchPriority}${isSvg ? ' data-placeholder="true"' : ''}>
  ${img.caption ? `<figcaption>${img.caption}</figcaption>` : ''}
</figure>`;
}


/* ------------------------------------------------------------- chrome */

function navLink(href, label, currentPath) {
  const isActive = currentPath === href || (href !== '/' && currentPath.startsWith(href));
  return `<li><a href="${href}"${isActive ? ' class="is-active" aria-current="page"' : ''}>${label}</a></li>`;
}

function brandMark() {
  return `<span class="brand__mark" aria-hidden="true">
  <svg viewBox="0 0 32 32" fill="none"><rect x="1.5" y="6.5" width="29" height="19" rx="5" stroke="currentColor" stroke-width="2"/><path d="M13.5 12.5 21 16l-7.5 3.5v-7Z" fill="currentColor"/><path d="M9 29h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
</span>`;
}

export function header(page) {
  const nav = [
    ...CLUSTERS.map((c) => [`/${c.slug}/`, c.nav]),
    ['/blog/', 'Blog'],
    ['/about/', 'About'],
  ];
  return `<header class="site-header">
  <div class="wrap site-header__inner">
    <a class="brand" href="/" aria-label="${SITE.name} home">
      ${brandMark()}
      <span class="brand__text">TP<span>Stream</span></span>
    </a>
    <nav class="nav" id="primary-nav" aria-label="Primary navigation">
      <ul class="nav__list">
        ${nav.map(([href, label]) => navLink(href, label, page.path)).join('\n        ')}
      </ul>
      <div class="nav__actions">
        <a class="btn btn--ghost btn--sm" href="${SITE.ctas.trial}">Free trial</a>
        <a class="btn btn--primary btn--sm" href="${SITE.ctas.pricing}">See plans</a>
      </div>
    </nav>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>`;
}

export function footer(ctx) {
  const clusterColumns = CLUSTERS.map((cluster) => {
    const children = (ctx.childrenByCluster.get(cluster.id) || []).slice(0, 6);
    return `<div class="footer__col">
      <p class="footer__heading"><a href="/${cluster.slug}/">${cluster.label}</a></p>
      <ul class="footer__list">
        ${children.map((child) => `<li><a href="${child.path}">${child.navTitle || child.title}</a></li>`).join('\n        ')}
      </ul>
    </div>`;
  }).join('\n    ');

  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer__top">
      <div class="footer__brand">
        <a class="brand brand--footer" href="/" aria-label="${SITE.name} home">
          ${brandMark()}
          <span class="brand__text">TP<span>Stream</span></span>
        </a>
        <p>${SITE.tagline}. Independent guides, honest comparisons and zero lock-in.</p>
        <p class="footer__contact"><a href="mailto:${SITE.email}">${SITE.email}</a></p>
      </div>
      ${clusterColumns}
      <div class="footer__col">
        <p class="footer__heading">Company</p>
        <ul class="footer__list">
          <li><a href="/blog/">Blog</a></li>
          <li><a href="/about/">About us</a></li>
          <li><a href="/contact/">Contact</a></li>
          <li><a href="/legal/terms/">Terms of use</a></li>
          <li><a href="/legal/privacy/">Privacy policy</a></li>
          <li><a href="/legal/disclaimer/">Legal notice</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <p>&copy; ${new Date().getFullYear()} ${SITE.legalName}. All rights reserved.</p>
      <p class="footer__note">${SITE.disclaimer}</p>
    </div>
  </div>
</footer>`;
}

/* ---------------------------------------------------------- components */

export function breadcrumbs(items) {
  return `<nav class="crumbs" aria-label="Breadcrumb">
  <ol>
    ${items
      .map((item, i) =>
        i === items.length - 1
          ? `<li><span aria-current="page">${item.label}</span></li>`
          : `<li><a href="${item.path}">${item.label}</a></li>`,
      )
      .join('\n    ')}
  </ol>
</nav>`;
}

export function toc(sections) {
  if (!sections?.length) return '';
  return `<nav class="toc" aria-labelledby="toc-title">
  <p class="toc__title" id="toc-title">On this page</p>
  <ol>
    ${sections.map((s) => `<li><a href="#${s.id}">${s.heading}</a></li>`).join('\n    ')}
  </ol>
</nav>`;
}

export function faqBlock(faqs) {
  if (!faqs?.length) return '';
  return `<section class="faq" id="faq" aria-labelledby="faq-title">
  <h2 id="faq-title">Frequently asked questions</h2>
  ${faqs
    .map(
      (item) => `<details class="faq__item">
    <summary>${item.q}</summary>
    <div class="faq__answer"><p>${item.a}</p></div>
  </details>`,
    )
    .join('\n  ')}
</section>`;
}

export function inlineCta(next = {}) {
  const href = next.href || SITE.ctas.pricing;
  return `<aside class="inline-cta">
  <div>
    <p class="inline-cta__kicker">Next step</p>
    <p class="inline-cta__title">${next.title || 'Pick a plan that matches how you watch'}</p>
    <p class="inline-cta__copy">${next.copy || 'Compare monthly, quarterly and annual tiers side by side, then start with a trial before you commit.'}</p>
  </div>
  <a class="btn btn--primary" href="${href}">${next.label || 'Compare plans'} ${icon('arrow', 'icon icon--sm')}</a>
</aside>`;
}

export function relatedCards(ctx, _page, extraLinks = []) {
  const links = extraLinks
    .map((p) => (typeof p === 'string' ? ctx.byPath.get(p) : p))
    .filter(Boolean);
  if (!links.length) return '';
  return `<section class="related" aria-labelledby="related-title">
  <h2 id="related-title">Keep reading</h2>
  <div class="card-grid card-grid--2">
    ${links
      .slice(0, 6)
      .map(
        (item) => `<a class="card card--link" href="${item.path}">
      <span class="card__eyebrow">${item.badge || item.clusterLabel || 'Guide'}</span>
      <span class="card__title">${item.navTitle || item.title}</span>
      <span class="card__copy">${item.excerpt}</span>
      <span class="card__more">Read guide ${icon('arrow', 'icon icon--sm')}</span>
    </a>`,
      )
      .join('\n    ')}
  </div>

</section>`;
}


/* ---------------------------------------------------------------- head */

function head(ctx, page, heroSrc) {
  const canonical = absolute(page.path);
  const ogImage = absolute(heroSrc || SITE.defaultOgImage);
  const title = page.fullTitle;
  const schema = pageSchema(ctx, page, ogImage);
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.metaDescription)}">
<meta name="keywords" content="${esc((page.keywords || []).join(', '))}">
<meta name="author" content="${esc(SITE.author.name)}">
<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="${page.type === 'blog' ? 'article' : 'website'}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:locale" content="${SITE.locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(page.metaDescription)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:alt" content="${esc(page.heroImage?.alt || SITE.tagline)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@tpstream">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(page.metaDescription)}">
<meta name="twitter:image" content="${ogImage}">
<meta name="theme-color" content="${SITE.themeColor}">
${page.type === 'blog' ? `<meta property="article:published_time" content="${page.published}">\n<meta property="article:modified_time" content="${page.updated}">\n<meta property="article:section" content="${esc(page.clusterLabel || 'IPTV guides')}">` : ''}
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="${esc(SITE.name)} blog" href="/rss.xml">
<link rel="stylesheet" href="/assets/css/main.css">
<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}


function pageSchema(ctx, page, ogImage) {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      logo: absolute('/assets/img/logo.png'),
      email: SITE.email,
      sameAs: Object.values(SITE.social),
      description: SITE.tagline,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: 'en',
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${absolute(page.path)}#breadcrumb`,
      itemListElement: page.breadcrumbs.map((crumb, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: crumb.label,
        item: absolute(crumb.path),
      })),
    },
  ];

  if (page.type === 'blog' || page.type === 'child') {
    graph.push({
      '@type': 'Article',
      '@id': `${absolute(page.path)}#article`,
      headline: page.title,
      description: page.metaDescription,
      image: ogImage,
      datePublished: page.published || page.updated,
      dateModified: page.updated,
      inLanguage: 'en',
      articleSection: page.clusterLabel || 'IPTV guides',
      keywords: page.keywords.join(', '),
      author: { '@type': 'Organization', name: SITE.author.name, url: absolute('/about/') },
      publisher: { '@id': `${SITE.url}/#organization` },
      mainEntityOfPage: { '@id': `${absolute(page.path)}#webpage` },
      ...(page.pillarPath ? { isPartOf: { '@id': `${absolute(page.pillarPath)}#webpage` } } : {}),
    });
  }

  if (page.type === 'pillar') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${absolute(page.path)}#webpage`,
      url: absolute(page.path),
      name: page.title,
      description: page.metaDescription,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE.url}/#website` },
      hasPart: page.children.map((child) => ({
        '@type': 'Article',
        headline: child.title,
        url: absolute(child.path),
        description: child.metaDescription,
      })),
    });
  }

  if (page.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${absolute(page.path)}#faq`,
      mainEntity: page.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: stripTags(item.a) },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function layout(ctx, page, main) {
  const heroSrc = page.heroImage ? ctx.images.get(page.heroImage.slot)?.src : null;
  return `<!doctype html>
<html lang="${SITE.lang}">
<head>
${head(ctx, page, heroSrc)}
</head>
<body class="page page--${page.type}">
<a class="skip-link" href="#main">Skip to content</a>
${header(page)}
<main id="main">${main}</main>
${footer(ctx)}
<script src="/assets/js/main.js" defer></script>
</body>
</html>
`;
}


/* --------------------------------------------------------------- shell */

function heroBlock(ctx, page, opts = {}) {
  const hero = page.heroImage ? `<div class="hero__media">${figure(ctx, page.heroImage, 'hero')}</div>` : '';
  const chips = [
    `Updated ${formatDate(page.updated)}`,
    `${page.readTime} min read`,
    page.type === 'pillar' ? `${page.children.length} in-depth guides` : page.badge,
  ].filter(Boolean);
  return `<section class="hero${hero ? ' hero--split' : ''}">
  <div class="wrap hero__inner">
    <div class="hero__copy">
      ${breadcrumbs(page.breadcrumbs)}
      ${page.eyebrow ? `<p class="eyebrow">${page.eyebrow}</p>` : ''}
      <h1>${page.title}</h1>
      <p class="hero__lede">${page.lede}</p>
      ${
        opts.hideActions
          ? ''
          : `<div class="hero__actions">
        <a class="btn btn--primary" href="${opts.primaryHref || SITE.ctas.trial}">${opts.primaryLabel || 'Start a free trial'}</a>
        <a class="btn btn--ghost" href="${opts.secondaryHref || SITE.ctas.pricing}">${opts.secondaryLabel || 'Compare plans'}</a>
      </div>`
      }
      <ul class="chips">
        ${chips.map((chip) => `<li>${chip}</li>`).join('\n        ')}
      </ul>
    </div>
    ${hero}
  </div>
</section>`;
}

function rail(ctx, page, siblings) {
  const figures = (page.images || []).map((img) => figure(ctx, img, 'rail')).join('\n      ');
  const keyPoints = page.keyPoints?.length
    ? `<div class="rail__card">
        <p class="rail__card-title">Key takeaways</p>
        <ul class="rail__list">
          ${page.keyPoints.map((point) => `<li>${point}</li>`).join('\n          ')}
        </ul>
      </div>`
    : '';
  const siblingLinks = (siblings || []).filter((s) => s.path !== page.path);
  const siblingCard = siblingLinks.length
    ? `<nav class="rail__card" aria-label="More guides in this cluster">
        <p class="rail__card-title">More in ${page.clusterLabel}</p>
        <ul class="rail__list rail__list--links">
          ${siblingLinks.map((s) => `<li><a href="${s.path}">${s.navTitle || s.title}</a></li>`).join('\n          ')}
        </ul>
      </nav>`
    : '';
  return `<aside class="rail" aria-label="Images and resources">
  <div class="rail__sticky">
      ${figures}
      ${keyPoints}
      <div class="rail__cta">
        <p class="rail__cta-kicker">Ready when you are</p>
        <p class="rail__cta-title">${page.railCta?.title || 'Test the service before you subscribe'}</p>
        <p class="rail__cta-copy">${page.railCta?.copy || 'A short trial tells you more than any spec sheet: channel load times, EPG accuracy and how your own network handles it.'}</p>
        <a class="btn btn--primary btn--block" href="${page.railCta?.href || SITE.ctas.trial}">${page.railCta?.label || 'Request a free trial'}</a>
      </div>
      ${siblingCard}
  </div>
</aside>`;
}

function proseBody(page) {
  return `<article class="prose" id="article">
    ${page.intro ? `<div class="prose__intro">${page.intro}</div>` : ''}
    ${toc(page.sections)}
    ${page.sections
      .map(
        (block) => `<section class="prose__section" id="${block.id}">
      <h2>${block.heading}</h2>
      ${block.html}
    </section>`,
      )
      .join('\n    ')}
    ${faqBlock(page.faqs)}
  </article>`;
}



/* ------------------------------------------------------------ templates */

function clusterMap(page) {
  if (page.type !== 'pillar' || !page.children.length) return '';
  return `<section class="cluster-map" aria-labelledby="cluster-map-title">
  <div class="wrap">
    <div class="cluster-map__head">
      <h2 id="cluster-map-title">The complete ${page.clusterLabel} library</h2>
      <p>Every guide below goes deep on one decision. Start with the one that matches your situation, then work through the rest.</p>
    </div>
    <div class="card-grid card-grid--2">
      ${page.children
        .map(
          (child, i) => `<a class="card card--link" href="${child.path}">
        <span class="card__num">${String(i + 1).padStart(2, '0')}</span>
        <span class="card__title">${child.navTitle || child.title}</span>
        <span class="card__copy">${child.excerpt}</span>
        <span class="card__more">Read the guide ${icon('arrow', 'icon icon--sm')}</span>
      </a>`,
        )
        .join('\n      ')}
    </div>
  </div>
</section>`;
}

function relatedCardsInline(page) {
  if (!page.related?.length) return '';
  return `<div class="related-block">
    <h2>Where to go next</h2>
    <div class="card-grid card-grid--3">
      ${page.related
        .map(
          (item) => `<a class="card card--link card--compact" href="${item.path}">
        <span class="card__eyebrow">${item.badge || 'Guide'}</span>
        <span class="card__title">${item.title}</span>
        <span class="card__more">Open ${icon('arrow', 'icon icon--sm')}</span>
      </a>`,
        )
        .join('\n      ')}
    </div>
  </div>`;
}

export function renderClusterPage(ctx, page) {
  const siblings = page.type === 'child' ? ctx.childrenByCluster.get(page.cluster) || [] : [];
  const body = `<div class="wrap section">
    <div class="layout layout--rail">
      ${proseBody(page)}
      ${rail(ctx, page, siblings)}
    </div>
  </div>
  ${clusterMap(page)}
  <section class="wrap section section--tight">${relatedCardsInline(page)}</section>`;
  return layout(ctx, page, `${heroBlock(ctx, page)}${body}`);
}

export function renderBlogPost(ctx, page) {
  const body = `<div class="wrap section">
    <div class="layout layout--rail">
      ${proseBody(page)}
      ${rail(ctx, page, [])}
    </div>
  </div>
  <section class="wrap section section--tight">
    <div class="author-box">
      <div class="author-box__avatar" aria-hidden="true">TP</div>
      <div>
        <p class="author-box__name">${SITE.author.name}</p>
        <p class="author-box__role">${SITE.author.role}</p>
        <p class="author-box__bio">We test IPTV apps, playlists and hardware on real networks, then publish the settings that actually held up. Questions? <a href="/contact/">Tell us what you are trying to watch</a>.</p>
      </div>
    </div>
    ${relatedCardsInline(page)}
  </section>`;
  return layout(ctx, page, `${heroBlock(ctx, page, { hideActions: true })}${body}`);
}

export function renderInfoPage(ctx, page) {
  const body = `<div class="wrap section">
    <div class="layout layout--rail">
      ${proseBody(page)}
      ${rail(ctx, page, [])}
    </div>
  </div>
  <section class="wrap section section--tight">${relatedCardsInline(page)}</section>`;
  return layout(ctx, page, `${heroBlock(ctx, page, { hideActions: true })}${body}`);
}

function stepsInline() {
  const items = [
    ['Pick a plan size', 'Count the screens in your house and the hours you watch. That number decides between a single-connection tier and a multi-device family plan.'],
    ['Test on your own network', 'Run a trial during peak hours, on the device you will actually use. Speed tests on a laptop tell you nothing about Wi-Fi at the TV.'],
    ['Install a real player', 'The bundled app is rarely the best one. Choose a player with hardware decoding, a proper EPG and a clean timeshift.'],
    ['Lock the playlist down', 'Save your M3U or Xtream credentials somewhere safe, set EPG auto-refresh and keep a second connection method as backup.'],
  ];
  return `<ol class="steps steps--wide">
    ${items
      .map(
        ([title, body], i) => `<li class="steps__item">
      <span class="steps__num">${i + 1}</span>
      <p class="steps__title">${title}</p>
      <p>${body}</p>
    </li>`,
      )
      .join('\n    ')}
  </ol>`;
}

function calloutInline() {
  return `<aside class="callout callout--warn">
    <p class="callout__title">A note on legality</p>
    <p>IPTV itself is a legal technology. What matters is the licence behind the content you stream. TPStream publishes technical guides and does not sell, host or restream channels. Check what is licensed in your country before you subscribe to any provider.</p>
  </aside>`;
}

export function renderHome(ctx, page) {
  const clusterCards = CLUSTERS.map((cluster) => {
    const children = ctx.childrenByCluster.get(cluster.id) || [];
    return `<a class="cluster-card cluster-card--${cluster.accent}" href="/${cluster.slug}/">
      <span class="cluster-card__icon">${icon(cluster.icon)}</span>
      <span class="cluster-card__index">Pillar ${cluster.index}</span>
      <span class="cluster-card__title">${cluster.label}</span>
      <span class="cluster-card__copy">${cluster.short}</span>
      <span class="cluster-card__meta">${children.length} guides ${icon('arrow', 'icon icon--sm')}</span>
    </a>`;
  }).join('\n    ');

  const latest = ctx.posts.slice(0, 3);
  const main = `${heroBlock(ctx, page, {
    primaryLabel: 'Start with a trial',
    secondaryLabel: 'Browse the guides',
    secondaryHref: '#clusters',
  })}
  <section class="trust-strip">
    <div class="wrap trust-strip__inner">
      <div><p class="trust-strip__value">45+</p><p class="trust-strip__label">in-depth guides</p></div>
      <div><p class="trust-strip__value">5</p><p class="trust-strip__label">topic clusters</p></div>
      <div><p class="trust-strip__value">12</p><p class="trust-strip__label">device platforms covered</p></div>
      <div><p class="trust-strip__value">0</p><p class="trust-strip__label">lock-in contracts</p></div>
    </div>
  </section>

  <section class="wrap section" id="clusters">
    <div class="section__head">
      <p class="eyebrow">Start here</p>
      <h2>Five things to get right before you pay for IPTV</h2>
      <p class="section__lede">IPTV problems are rarely about "the server". They come from a plan that does not fit, a device that cannot decode the stream, a player configured badly, a broken playlist, or the wrong channel lineup. Pick the cluster that matches your problem.</p>
    </div>
    <div class="cluster-grid">
      ${clusterCards}
    </div>
  </section>

  <section class="wrap section section--alt">
    <div class="section__head">
      <p class="eyebrow">Most read this month</p>
      <h2>Featured guides</h2>
    </div>
    <div class="card-grid card-grid--3">
      ${latest
        .map(
          (post) => `<a class="card card--link" href="${post.path}">
        <span class="card__eyebrow">${post.badge || 'Blog'}</span>
        <span class="card__title">${post.title}</span>
        <span class="card__copy">${post.excerpt}</span>
        <span class="card__more">Read article ${icon('arrow', 'icon icon--sm')}</span>
      </a>`,
        )
        .join('\n      ')}
    </div>
    <p class="section__more"><a class="btn btn--ghost" href="/blog/">All articles ${icon('arrow', 'icon icon--sm')}</a></p>
  </section>

  <section class="wrap section">
    <div class="section__head">
      <p class="eyebrow">How TPStream works</p>
      <h2>Four steps from zero to a working setup</h2>
    </div>
    ${stepsInline()}
    ${calloutInline()}
  </section>

  <section class="wrap section section--alt">
    ${inlineCta({ title: 'Still deciding? Start with the trial', label: 'Request a trial', href: SITE.ctas.trial })}
    ${faqBlock(page.faqs)}
  </section>`;
  return layout(ctx, page, main);
}



export function renderBlogIndex(ctx, page) {
  const filters = [
    ['all', 'All guides'],
    ['buying', 'Buying advice'],
    ['fix', 'Troubleshooting'],
    ['devices', 'Devices'],
    ['content', 'Channels & content'],
  ];
  const main = `${heroBlock(ctx, page, { hideActions: true })}
  <section class="wrap section">
    <div class="filter-bar" role="group" aria-label="Filter articles">
      ${filters
        .map(
          ([value, label], i) =>
            `<button class="filter-bar__btn${i === 0 ? ' is-active' : ''}" type="button" data-filter="${value}">${label}</button>`,
        )
        .join('\n      ')}
    </div>
    <div class="post-grid" id="post-grid">
      ${ctx.posts
        .map(
          (post) => `<a class="post-card" href="${post.path}" data-category="${post.postCategory}">
        <span class="post-card__eyebrow">${post.badge || 'Blog'}</span>
        <span class="post-card__title">${post.title}</span>
        <span class="post-card__copy">${post.excerpt}</span>
        <span class="post-card__meta">${formatDate(post.published)} &middot; ${post.readTime} min read</span>
      </a>`,
        )
        .join('\n      ')}
    </div>
  </section>
  <section class="wrap section section--alt">
    <div class="section__head">
      <p class="eyebrow">Go deeper</p>
      <h2>Topic clusters</h2>
    </div>
    <div class="cluster-grid">
      ${CLUSTERS.map(
        (c) => `<a class="cluster-card cluster-card--${c.accent}" href="/${c.slug}/">
        <span class="cluster-card__icon">${icon(c.icon)}</span>
        <span class="cluster-card__index">Pillar ${c.index}</span>
        <span class="cluster-card__title">${c.label}</span>
        <span class="cluster-card__copy">${c.short}</span>
        <span class="cluster-card__meta">${(ctx.childrenByCluster.get(c.id) || []).length} guides ${icon('arrow', 'icon icon--sm')}</span>
      </a>`,
      ).join('\n      ')}
    </div>
  </section>`;
  return layout(ctx, page, main);
}

export function render404(ctx, page) {
  const main = `<section class="hero hero--error">
    <div class="wrap hero__inner">
      <div class="hero__copy">
        <p class="eyebrow">Error 404</p>
        <h1>That page dropped its stream</h1>
        <p class="hero__lede">The URL you followed does not exist any more. The good stuff is one click away - start with a cluster or browse the archive.</p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="/">Back to home</a>
          <a class="btn btn--ghost" href="/blog/">Browse articles</a>
        </div>
      </div>
      <div class="hero__media">
        <div class="error-art" aria-hidden="true"><span>4</span><span>0</span><span>4</span></div>
      </div>
    </div>
  </section>
  <section class="wrap section">
    <div class="cluster-grid">
      ${CLUSTERS.map(
        (c) => `<a class="cluster-card cluster-card--${c.accent}" href="/${c.slug}/">
        <span class="cluster-card__icon">${icon(c.icon)}</span>
        <span class="cluster-card__title">${c.label}</span>
        <span class="cluster-card__copy">${c.short}</span>
      </a>`,
      ).join('\n      ')}
    </div>
  </section>`;
  return layout(ctx, page, main);
}
