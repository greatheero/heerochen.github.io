// Renders content/projects.md into #projects-root. Format spec: content/PROJECTS_FORMAT.md
(function () {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const lead = (html) => html.replace(/<strong>/g, '<span class="lead-label">').replace(/<\/strong>/g, '</span>');

  function parse(md) {
    const projects = [];
    let cur = null;
    for (const t of marked.lexer(md)) {
      if (t.type === 'heading' && t.depth === 2) { cur = { title: t.text, icon: null, body: [] }; projects.push(cur); }
      else if (!cur || t.type === 'space' || t.type === 'hr' || t.type === 'heading') continue;
      else if (t.type === 'paragraph' && t.tokens.length === 1 && t.tokens[0].type === 'image') {
        if (!cur.icon) cur.icon = t.tokens[0];
      } else cur.body.push(t);
    }
    return projects;
  }

  function renderBody(t) {
    if (t.type === 'paragraph') return `<p>${lead(marked.parseInline(t.text))}</p>`;
    return marked.parser([t]);
  }

  function render(projects) {
    return projects.map((p) => `
      <article class="project-row">
        <div>
          <h2 class="project-title">${marked.parseInline(p.title)}</h2>
          <div class="project-body">${p.body.map(renderBody).join('')}</div>
        </div>
        ${p.icon ? `<div class="project-media"><img src="${esc(p.icon.href)}" alt="${esc(p.icon.text)}" class="project-icon"></div>` : ''}
      </article>`).join('');
  }

  fetch('content/projects.md', { cache: 'no-cache' })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then((md) => { document.getElementById('projects-root').innerHTML = `<div class="project-list">${render(parse(md))}</div>`; })
    .catch((err) => {
      document.getElementById('projects-root').innerHTML =
        `<p class="text-sm" style="color: var(--status-risk)">Could not load content/projects.md (${err.message}). If you opened the file directly, run <code>python3 -m http.server</code> and visit http://localhost:8000.</p>`;
    });
})();
