// Small HTML authoring helpers so content files stay readable and consistent.
// Every helper returns a string and uses classes defined in assets/css/main.css.

export function callout(title, body, tone = 'info') {
  return `<aside class="callout callout--${tone}">
  <p class="callout__title">${title}</p>
  ${body}
</aside>`;
}

export function steps(items) {
  return `<ol class="steps">
${items
  .map(
    ([title, body]) => `  <li class="steps__item">
    <p class="steps__title">${title}</p>
    <p>${body}</p>
  </li>`,
  )
  .join('\n')}
</ol>`;
}

export function checklist(items, tone = 'good') {
  return `<ul class="checklist checklist--${tone}">
${items.map((item) => `  <li>${item}</li>`).join('\n')}
</ul>`;
}

export function table(head, rows, caption = '') {
  const headHtml = head.map((cell) => `<th scope="col">${cell}</th>`).join('');
  const body = rows
    .map((row) => `      <tr>${row.map((cell, i) => `<${i === 0 ? 'th scope="row"' : 'td'}>${cell}</${i === 0 ? 'th' : 'td'}>`).join('')}</tr>`)
    .join('\n');
  return `<div class="table-wrap">
  <table>
    ${caption ? `<caption>${caption}</caption>` : ''}
    <thead><tr>${headHtml}</tr></thead>
    <tbody>
${body}
    </tbody>
  </table>
</div>`;
}

export function statGrid(items) {
  return `<div class="stat-grid">
${items.map(([value, label]) => `  <div class="stat"><p class="stat__value">${value}</p><p class="stat__label">${label}</p></div>`).join('\n')}
</div>`;
}

export function quote(text, cite = '') {
  return `<blockquote>${text}${cite ? `<cite>${cite}</cite>` : ''}</blockquote>`;
}

export function faq(q, a) {
  return { q, a };
}

/** Build a section object without repeating the id twice. */
export function section(id, heading, html) {
  return { id, heading, html };
}
