// Zero-dependency static site builder.
//   node scripts/build.mjs            -> writes /dist
//   SITE_URL=https://x.com npm run build
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, absolute } from '../site/config.mjs';
import { CONTEXT } from '../site/content/index.mjs';
import {
  renderHome,
  renderClusterPage,
  renderBlogPost,
  renderBlogIndex,
  renderInfoPage,
  render404,
} from '../site/render.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const ASSETS = path.join(ROOT, 'site', 'assets');
const IMG_DIR = path.join(ASSETS, 'img');
const IMAGE_EXTS = ['.webp', '.avif', '.jpg', '.jpeg', '.png', '.svg'];

/* ------------------------------------------------------------ filesystem */

function rmrf(target) {
  fs.rmSync(target, { recursive: true, force: true });
}

function mkdirp(target) {
  fs.mkdirSync(target, { recursive: true });
}

function copyDir(from, to) {
  mkdirp(to);
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dest);
    else fs.copyFileSync(src, dest);
  }
}

function outputPathFor(route) {
  if (/\.(html|xml|txt|json|webmanifest|csv)$/.test(route)) return path.join(DIST, route.replace(/^\//, ''));
  return path.join(DIST, route.replace(/^\//, ''), 'index.html');
}

function write(route, contents) {
  const file = outputPathFor(route);
  mkdirp(path.dirname(file));
  fs.writeFileSync(file, contents);
  return file;
}

/* --------------------------------------------------------------- images */

function scanImages() {
  const files = fs.existsSync(IMG_DIR) ? fs.readdirSync(IMG_DIR) : [];
  const map = new Map();
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!IMAGE_EXTS.includes(ext)) continue;
    const slot = path.basename(file, ext);
    const current = map.get(slot);
    const priority = IMAGE_EXTS.indexOf(ext);
    if (!current || priority < current.priority) {
      map.set(slot, { src: `/assets/img/${file}`, ext, priority, file });
    }
  }
  return map;
}

function collectSlots() {
  const slots = new Map();
  for (const page of CONTEXT.pages) {
    const add = (img, role) => {
      if (!img?.slot || slots.has(img.slot)) return;
      slots.set(img.slot, {
        slot: img.slot,
        role,
        width: img.width,
        height: img.height,
        alt: img.alt,
        page: page.path,
        pageTitle: page.title,
      });
    };
    add(page.heroImage, 'hero');
    for (const img of page.images) add(img, 'rail');
  }
  return slots;
}



function placeholderSvg(slot, label, width = 1200, height = 800) {
  const safeLabel = String(label || slot).replace(/[<>&"]/g, ' ');
  const words = safeLabel.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    if (`${line} ${word}`.trim().length > 46) {
      lines.push(line.trim());
      line = word;
    } else {
      line = `${line} ${word}`.trim();
    }
  }
  if (line) lines.push(line.trim());
  const text = lines
    .slice(0, 4)
    .map(
      (l, i) =>
        `<text x="50%" y="${height / 2 + i * 40 - 10}" text-anchor="middle" fill="#dbeafe" font-family="system-ui, sans-serif" font-size="34" font-weight="600">${l}</text>`,
    )
    .join('\n  ');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${safeLabel}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b1224"/>
      <stop offset="1" stop-color="#132a4a"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#g)"/>
  <rect x="16" y="16" width="${width - 32}" height="${height - 32}" rx="18" fill="none" stroke="#22d3ee" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="10 12"/>
  <circle cx="${width / 2}" cy="${height / 2 - 120}" r="44" fill="none" stroke="#22d3ee" stroke-opacity="0.7" stroke-width="3"/>
  <path d="M ${width / 2 - 14} ${height / 2 - 142} L ${width / 2 + 22} ${height / 2 - 120} L ${width / 2 - 14} ${height / 2 - 98} Z" fill="#22d3ee" fill-opacity="0.85"/>
  ${text}
  <text x="50%" y="${height - 54}" text-anchor="middle" fill="#7dd3fc" font-family="ui-monospace, monospace" font-size="20">${slot} &#183; ${width}x${height}</text>
</svg>
`;
}

/* ------------------------------------------------------------- SEO files */

function escapeXml(value = '') {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function sitemap(pages) {
  const priority = { home: '1.0', pillar: '0.9', child: '0.8', blog: '0.7', page: '0.5' };
  const urls = pages
    .filter((page) => !page.noindex)
    .map((page) => {
      return `  <url>
    <loc>${absolute(page.path)}</loc>
    <lastmod>${page.updated}</lastmod>
    <changefreq>${page.type === 'blog' ? 'monthly' : 'weekly'}</changefreq>
    <priority>${priority[page.type] || '0.5'}</priority>
  </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function rss(posts) {
  const items = posts
    .slice(0, 20)
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${absolute(post.path)}</link>
      <guid isPermaLink="true">${absolute(post.path)}</guid>
      <pubDate>${new Date(`${post.published}T08:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXml(post.clusterLabel)}</category>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.name)} - IPTV guides and troubleshooting</title>
    <link>${SITE.url}/blog/</link>
    <description>${escapeXml(SITE.description)}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}

/* ------------------------------------------------------------ build run */

function renderPage(page) {
  switch (page.type) {
    case 'home':
      return renderHome(CONTEXT, page);
    case 'pillar':
    case 'child':
      return renderClusterPage(CONTEXT, page);
    case 'blog':
      return renderBlogPost(CONTEXT, page);
    case 'blog-index':
      return renderBlogIndex(CONTEXT, page);
    case 'page':
      return renderInfoPage(CONTEXT, page);
    default:
      throw new Error(`No renderer for page type "${page.type}" (${page.path})`);
  }
}

function build() {
  const started = Date.now();
  console.log(`\nBuilding ${SITE.name} -> ${path.relative(ROOT, DIST)}`);

  rmrf(DIST);
  mkdirp(DIST);

  // 1. Image slots: generate a placeholder for any slot without real artwork.
  const declared = collectSlots();
  let generated = 0;
  for (const info of declared.values()) {
    const exists = IMAGE_EXTS.some((ext) => fs.existsSync(path.join(IMG_DIR, `${info.slot}${ext}`)));
    if (!exists) {
      fs.writeFileSync(
        path.join(IMG_DIR, `${info.slot}.svg`),
        placeholderSvg(info.slot, info.alt, info.width, info.height),
      );
      generated += 1;
    }
  }
  CONTEXT.images = scanImages();

  // 2. Pages.
  for (const page of CONTEXT.pages) {
    write(page.path, renderPage(page));
  }

  // 3. 404.
  const fallback = CONTEXT.byPath.get('/blog/') || CONTEXT.home;
  write(
    '/404.html',
    render404(CONTEXT, {
      ...fallback,
      path: '/404.html',
      type: 'page',
      title: 'Page not found',
      fullTitle: `Page not found | ${SITE.name}`,
      metaDescription:
        'The page you requested does not exist. Browse the IPTV guides or head back to the homepage.',
      keywords: [],
      noindex: true,
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Page not found', path: '/404.html' },
      ],
      faqs: [],
      sections: [],
      images: [],
      heroImage: null,
      related: [],
    }),
  );

  // 4. Assets.
  copyDir(path.join(ASSETS, 'css'), path.join(DIST, 'assets', 'css'));
  copyDir(path.join(ASSETS, 'js'), path.join(DIST, 'assets', 'js'));
  copyDir(IMG_DIR, path.join(DIST, 'assets', 'img'));

  // 5. SEO files.
  write('/sitemap.xml', sitemap(CONTEXT.pages));
  write('/rss.xml', rss(CONTEXT.posts));
  write(
    '/robots.txt',
    `# ${SITE.name}\nUser-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
  );
  write(
    '/site.webmanifest',
    JSON.stringify(
      {
        name: SITE.name,
        short_name: SITE.name,
        description: SITE.tagline,
        start_url: '/',
        display: 'standalone',
        background_color: '#070b17',
        theme_color: SITE.themeColor,
        icons: [{ src: '/assets/img/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
      },
      null,
      2,
    ),
  );

  // 6. Image manifest for the content/design team.
  const csv = ['slot,role,page,width,height,file,alt'];
  for (const info of declared.values()) {
    const resolved = CONTEXT.images.get(info.slot);
    csv.push(
      [
        info.slot,
        info.role,
        info.page,
        info.width,
        info.height,
        resolved?.src || `/assets/img/${info.slot}.webp`,
        `"${(info.alt || '').replace(/"/g, "'")}"`,
      ].join(','),
    );
  }
  fs.writeFileSync(path.join(ROOT, 'IMAGE-SLOTS.csv'), `${csv.join('\n')}\n`);
  fs.writeFileSync(path.join(DIST, 'image-slots.csv'), `${csv.join('\n')}\n`);

  const stats = {
    pages: CONTEXT.pages.length,
    pillars: CONTEXT.pages.filter((p) => p.type === 'pillar').length,
    children: CONTEXT.pages.filter((p) => p.type === 'child').length,
    posts: CONTEXT.pages.filter((p) => p.type === 'blog').length,
    slots: declared.size,
    generated,
  };
  console.log(
    `\nDone in ${Date.now() - started}ms: ${stats.pages} pages (${stats.pillars} pillars, ${stats.children} children, ${stats.posts} posts), ${stats.slots} image slots (${generated} placeholders).`,
  );
  return stats;
}

build();
