// Registers read-only tools for in-browser AI agents (WebMCP). Does nothing in other browsers.
(() => {
  const ctx = document.modelContext || navigator.modelContext;
  if (!ctx || typeof ctx.registerTool !== 'function') return;

  let index;
  const load = () => (index ??= fetch('/agent-index.json').then((r) => {
    if (!r.ok) throw new Error('Index unavailable: HTTP ' + r.status);
    return r.json();
  }).catch((e) => { index = undefined; throw e; }));
  const reply = (text, isError = false) => ({ content: [{ type: 'text', text }], isError });

  const tools = [
    {
      name: 'search_research',
      description: 'Search GeoPo Samvid research and site pages by keyword. Returns titles, URLs and summaries.',
      inputSchema: {
        type: 'object',
        properties: { query: { type: 'string', description: 'Keywords, for example "Hormuz oil"' } },
        required: ['query'],
      },
      annotations: { readOnlyHint: true },
      async execute({ query }) {
        const words = String(query ?? '').toLowerCase().split(/\s+/).filter(Boolean);
        if (!words.length) return reply('Give at least one keyword.', true);
        const hits = (await load())
          .filter((p) => words.every((w) => (p.title + ' ' + p.description + ' ' + p.text).toLowerCase().includes(w)))
          .map((p) => ({ p, score: (p.type === 'article' ? 2 : 0) + words.filter((w) => p.title.toLowerCase().includes(w)).length }))
          .sort((a, b) => b.score - a.score)
          .slice(0, 10)
          .map(({ p }) => ({ title: p.title, url: p.url, description: p.description, lastModified: p.lastModified }));
        return reply(JSON.stringify(hits));
      },
    },
    {
      name: 'read_page',
      description: 'Read one GeoPo Samvid page as Markdown.',
      inputSchema: {
        type: 'object',
        properties: { path: { type: 'string', description: 'Page path or URL from search_research, for example "/about/"' } },
        required: ['path'],
      },
      annotations: { readOnlyHint: true },
      async execute({ path }) {
        const page = (await load()).find((p) => p.path === path || p.url === path);
        if (!page) return reply('No such page. Use search_research to find one.', true);
        const r = await fetch(page.path + 'index.md');
        return r.ok ? reply(await r.text()) : reply('Could not load the page: HTTP ' + r.status, true);
      },
    },
  ];
  for (const tool of tools) {
    try { Promise.resolve(ctx.registerTool(tool)).catch(console.warn); } catch (e) { console.warn(e); }
  }
})();
