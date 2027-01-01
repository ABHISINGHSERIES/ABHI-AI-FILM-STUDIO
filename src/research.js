const REPORT_URL = 'https://raw.githubusercontent.com/ABHISINGHSERIES/YouTube-Idea-Agent/main/docs/data/latest.json';
const DASHBOARD_URL = 'https://youtube-idea-agent.onrender.com';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function safeUrl(value) {
  try {
    const url = new URL(String(value));
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

export function researchDeskView() {
  return `
    <div class="panel research-panel">
      <div class="research-toolbar">
        <div><h3>Latest research report</h3><p>Read-only feed from YouTube Idea Agent</p></div>
        <a class="research-link" href="${DASHBOARD_URL}" target="_blank" rel="noopener noreferrer">Open full dashboard ↗</a>
      </div>
      <div id="research-feed" aria-live="polite"><p>Loading the latest research report…</p></div>
    </div>
    <div class="notice">Research scores are editorial estimates, not predictions of views or revenue. Verify facts and source links before scripting or publishing.</div>
  `;
}

export async function loadResearchDesk(onUseIdea) {
  const target = document.querySelector('#research-feed');
  if (!target) return;
  try {
    const response = await fetch(REPORT_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Report request failed (${response.status})`);
    const report = await response.json();
    if (!document.body.contains(target)) return;

    const reach = report.agent_reach || {};
    const reachLabel = reach.installed
      ? `Installed · ${Number(reach.results_count || 0)} extra sources`
      : 'Not available in latest run';
    const generated = report.generated_at
      ? new Date(report.generated_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
      : 'Date unavailable';
    const ideas = Array.isArray(report.ideas) ? report.ideas : [];

    target.innerHTML = `
      <div class="research-meta">
        <span>Generated: ${esc(generated)}</span>
        <span>Research items: ${esc(report.research_sources_count ?? 0)}</span>
        <span>Agent Reach: ${esc(reachLabel)}</span>
      </div>
      ${ideas.length ? ideas.map((idea, index) => {
        const sources = Array.isArray(idea.sources) ? idea.sources : [];
        const sourceLinks = sources.slice(0, 3).map(source => {
          const href = safeUrl(source.url);
          return href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(source.source || source.title || 'Source')} ↗</a>` : '';
        }).filter(Boolean).join('');
        return `
          <article class="research-idea">
            <div class="research-idea-top"><span>IDEA ${index + 1}</span><b>${esc(idea.score ?? '—')}/100</b></div>
            <h3>${esc(idea.title || 'Untitled idea')}</h3>
            <p>${esc(idea.hook || '')}</p>
            <div class="research-sources">${sourceLinks || '<span>No source links in this report</span>'}</div>
            <button class="use-idea" type="button" data-use-idea="${index}">Use this idea in Script Room →</button>
          </article>
        `;
      }).join('') : '<p>No ideas were included in the latest report.</p>'}
    `;
    target.querySelectorAll('[data-use-idea]').forEach(button => {
      button.addEventListener('click', () => {
        const index = Number(button.dataset.useIdea);
        if (Number.isInteger(index) && ideas[index] && typeof onUseIdea === 'function') {
          onUseIdea(ideas[index]);
        }
      });
    });
  } catch (error) {
    if (!document.body.contains(target)) return;
    target.innerHTML = `
      <p>Could not load the live report in this browser.</p>
      <p class="research-error">${esc(error.message || 'Network or cross-origin request failed')}</p>
      <a class="research-link" href="${DASHBOARD_URL}" target="_blank" rel="noopener noreferrer">Open YouTube Idea Agent dashboard ↗</a>
    `;
  }
}
