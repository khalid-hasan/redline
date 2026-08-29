import { DOCS } from './documents';
import {
  acceptClause,
  askClause,
  currentClauses,
  currentTemplate,
  getState,
  loadDoc,
  rejectClause,
  restoreClause,
  selectClause,
  subscribe,
  undo,
} from './state';
import type { WorkingClause } from './types';
import {
  getRegisteredToolDefs,
  invokeTool,
  listToolsForUnderstudy,
  onToolsChanged,
  webmcpAvailable,
} from './webmcp';

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtTime(ts: number): string {
  const d = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function renderBanner(el: HTMLElement) {
  if (webmcpAvailable()) {
    el.hidden = true;
    el.innerHTML = '';
    return;
  }
  el.hidden = false;
  el.innerHTML = `
    <p class="pin-kicker">HOUSE NOTE</p>
    <p>No WebMCP on this page. You can still redline from the pad and the understudy.</p>
    <p>To work with ChatGPT on this paper, open this URL in <strong>ChatGPT’s in-app browser</strong>.</p>
    <p class="pin-sub">Secondary: Chrome <code>chrome://flags/#enable-webmcp-testing</code></p>
  `;
}

function riskMark(risk: WorkingClause['risk']): string {
  if (risk === 'bad') return '<span class="rmark bad" title="costs you if you forget">BAD</span>';
  if (risk === 'warn') return '<span class="rmark warn" title="read twice">WARN</span>';
  return '<span class="rmark ok" title="ordinary">OK</span>';
}

function clauseBodyHtml(c: WorkingClause): string {
  if (c.status === 'proposed' && c.replacement) {
    return `<p class="body"><del>${esc(c.body)}</del></p>
      <p class="body add"><ins>${esc(c.replacement)}</ins></p>
      ${c.reason ? `<p class="why">pencil: ${esc(c.reason)}</p>` : ''}`;
  }
  if (c.status === 'accepted' && c.replacement) {
    return `<p class="body add"><ins class="kept">${esc(c.replacement)}</ins></p>
      <p class="body ghost"><del>${esc(c.body)}</del></p>`;
  }
  if (c.status === 'rejected' && c.replacement) {
    return `<p class="body">${esc(c.body)}</p>
      <p class="why dead">rejected: ${esc(c.replacement.slice(0, 160))}${c.replacement.length > 160 ? '…' : ''}</p>`;
  }
  return `<p class="body">${esc(c.body)}</p>`;
}

function railHtml(c: WorkingClause): string {
  if (c.status === 'proposed') {
    return `<div class="rail" role="group" aria-label="Decision">
      <button type="button" class="stamp accept" data-act="accept" data-id="${esc(c.id)}">ACCEPT</button>
      <button type="button" class="stamp reject" data-act="reject" data-id="${esc(c.id)}">REJECT</button>
      <button type="button" class="stamp ask" data-act="ask" data-id="${esc(c.id)}">ASK</button>
    </div>`;
  }
  if (c.status === 'accepted') {
    return `<div class="rail">
      <button type="button" class="stamp restore" data-act="restore" data-id="${esc(c.id)}">RESTORE</button>
      <button type="button" class="stamp ask" data-act="ask" data-id="${esc(c.id)}">ASK</button>
    </div>`;
  }
  return `<div class="rail">
    <button type="button" class="stamp ask" data-act="ask" data-id="${esc(c.id)}">ASK</button>
  </div>`;
}

function renderDoc(root: HTMLElement) {
  const tmpl = currentTemplate();
  const st = getState();
  const clauses = currentClauses();
  const pending = clauses.filter((c) => c.status === 'proposed').length;

  root.innerHTML = `
    <div class="legal-pad">
      <div class="holes" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="margin-rule" aria-hidden="true"></div>
      <header class="paper-mast">
        <p class="file-no">FILE ${esc(tmpl.fileNo)} · ${tmpl.kind === 'lease' ? 'LEASE' : 'SOW'}</p>
        <h1>${esc(tmpl.title)}</h1>
        <p class="parties">${esc(tmpl.parties)}</p>
        <p class="preamble">${esc(tmpl.preamble)}</p>
        <p class="tally">${pending ? `${pending} redline${pending === 1 ? '' : 's'} waiting on you.` : 'No pending redlines. The agent proposes; you decide.'}</p>
      </header>
      <ol class="clauses" role="list">
        ${clauses
          .map((c) => {
            const cls = [
              'clause',
              `st-${c.status}`,
              `rk-${c.risk}`,
              st.selectedId === c.id ? 'sel' : '',
              c.asked ? 'asked' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return `<li class="${cls}" data-id="${esc(c.id)}" tabindex="0">
              <div class="gutter">
                ${riskMark(c.risk)}
                <span class="status-tick">${esc(c.status)}</span>
              </div>
              <div class="block">
                <h2>${esc(c.heading)}</h2>
                ${clauseBodyHtml(c)}
                ${c.explanation ? `<p class="explain">${esc(c.explanation)}</p>` : ''}
                ${c.note ? `<p class="pencil-note">${esc(c.note)}</p>` : ''}
                ${c.asked && !c.explanation ? '<p class="asked-flag">asked — waiting on a plain-language read</p>' : ''}
              </div>
              ${railHtml(c)}
            </li>`;
          })
          .join('')}
      </ol>
      <p class="disclaimer">You are not a lawyer. Red pencil is not legal advice. Shared paper with decisions is the product — a chat that “summarizes the lease” is how people get auto-renewed.</p>
    </div>
  `;

  root.querySelectorAll<HTMLElement>('.clause').forEach((row) => {
    row.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      if (t.closest('button')) return;
      const id = row.dataset.id;
      if (id) selectClause(id);
    });
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const id = row.dataset.id;
        if (id) selectClause(id);
      }
    });
  });
  root.querySelectorAll<HTMLButtonElement>('[data-act]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = b.dataset.id ?? '';
      const act = b.dataset.act;
      if (act === 'accept') acceptClause(id);
      else if (act === 'reject') rejectClause(id);
      else if (act === 'restore') restoreClause(id);
      else if (act === 'ask') askClause(id);
    });
  });
}

function renderBoard(root: HTMLElement) {
  const tmpl = currentTemplate();
  const st = getState();
  const tools = getRegisteredToolDefs();
  const clauses = currentClauses();
  const pending = clauses.filter((c) => c.status === 'proposed');

  root.innerHTML = `
    <div class="folder">
      <p class="folder-tab">CALL BOARD</p>

      <section>
        <h3>PAPER</h3>
        <div class="switcher">
          ${DOCS.map(
            (d) =>
              `<button type="button" class="doc-btn ${d.id === tmpl.id ? 'on' : ''}" data-load="${esc(d.id)}">${esc(d.kind === 'lease' ? 'LEASE 4B' : 'SOW WEB')}</button>`,
          ).join('')}
        </div>
        <p class="now-title">${esc(tmpl.title)}</p>
        <p class="now-meta">${clauses.length} clauses · ${clauses.filter((c) => c.risk === 'bad').length} bad · ${pending.length} pending</p>
        <div class="go-row">
          <button type="button" data-act="undo">UNDO</button>
        </div>
      </section>

      <section>
        <h3>DECISIONS <em>human</em></h3>
        <ul class="decisions">
          ${
            pending.length === 0
              ? '<li class="empty">No live diffs. Agent proposes; you stamp.</li>'
              : pending
                  .map(
                    (c) => `<li>
                      <span class="dh">${esc(c.heading)}</span>
                      <span class="dr">${esc(c.reason ?? '')}</span>
                    </li>`,
                  )
                  .join('')
          }
        </ul>
      </section>

      <section>
        <h3>TOOL SHEET <em>${tools.length} live</em></h3>
        <ul class="tool-pills" aria-label="Currently registered tools">
          ${tools
            .map((t) => {
              const hot = t.name === 'propose_redline' || t.name === 'accept_clause' || t.name === 'reject_clause';
              return `<li class="${hot ? 'hot' : ''} ${t.annotations.readOnlyHint ? 'ro' : ''}">${esc(t.name)}</li>`;
            })
            .join('')}
        </ul>
        <p class="hint">propose_redline is always on. accept/reject only while diffs wait. restore_clause after an accept.</p>
      </section>

      <section class="log-sec">
        <h3>TOOL LOG</h3>
        <ol class="tool-log" reversed>
          ${
            st.log.length === 0
              ? '<li class="empty">Waiting for a call.</li>'
              : st.log
                  .map(
                    (e) => `<li class="${e.ok ? 'ok' : 'fail'}">
                      <span class="t">${fmtTime(e.ts)}</span>
                      <span class="n">${esc(e.name)}</span>
                      <span class="a">${esc(e.argsSummary)}</span>
                      <span class="r">${esc(e.result)}</span>
                    </li>`,
                  )
                  .join('')
          }
        </ol>
      </section>

      <section class="understudy">
        <h3>CALL THE UNDERSTUDY</h3>
        <p class="hint">Stand-in for ChatGPT. Picks from the live tool sheet and fires the same execute path.</p>
        <label>Tool
          <select id="us-tool"></select>
        </label>
        <label>Args (JSON)
          <textarea id="us-args" rows="5" spellcheck="false">{}</textarea>
        </label>
        <button type="button" id="us-fire">FIRE</button>
        <pre id="us-out" class="us-out" hidden></pre>
      </section>
    </div>
  `;

  root.querySelectorAll<HTMLButtonElement>('[data-load]').forEach((b) => {
    b.addEventListener('click', () => loadDoc(b.dataset.load ?? ''));
  });
  root.querySelector('[data-act="undo"]')?.addEventListener('click', () => undo());

  const select = root.querySelector<HTMLSelectElement>('#us-tool');
  const argsEl = root.querySelector<HTMLTextAreaElement>('#us-args');
  const outEl = root.querySelector<HTMLPreElement>('#us-out');
  void listToolsForUnderstudy().then((list) => {
    if (!select) return;
    select.innerHTML = list
      .map((t) => `<option value="${esc(t.name)}">${esc(t.name)}</option>`)
      .join('');
    const prefer = getRegisteredToolDefs().find((t) => t.name === 'propose_redline');
    if (prefer) select.value = prefer.name;
    fillDefaultArgs(select, argsEl);
    select.addEventListener('change', () => fillDefaultArgs(select, argsEl));
  });
  root.querySelector('#us-fire')?.addEventListener('click', async () => {
    if (!select || !argsEl || !outEl) return;
    let parsed: Record<string, unknown> = {};
    try {
      parsed = argsEl.value.trim() ? JSON.parse(argsEl.value) : {};
    } catch {
      outEl.hidden = false;
      outEl.textContent = 'Args are not valid JSON.';
      return;
    }
    try {
      const result = await invokeTool(select.value, parsed);
      outEl.hidden = false;
      outEl.textContent = JSON.stringify(result, null, 2);
    } catch (err) {
      outEl.hidden = false;
      outEl.textContent = err instanceof Error ? err.message : String(err);
    }
  });
}

function fillDefaultArgs(select: HTMLSelectElement, argsEl: HTMLTextAreaElement | null) {
  if (!argsEl) return;
  const name = select.value;
  const auto = currentClauses().find((c) => c.id === 'lease-auto-renew') ?? currentClauses()[0];
  const proposed = currentClauses().find((c) => c.status === 'proposed');
  const accepted = currentClauses().find((c) => c.status === 'accepted');
  const samples: Record<string, unknown> = {
    load_doc: { doc_id: 'harbor-4b' },
    get_clause: { clause_id: auto?.id ?? '' },
    flag_risk: { clause_id: auto?.id ?? '', risk: 'bad' },
    propose_redline: {
      clause_id: auto?.id ?? '',
      replacement:
        'The Initial Term ends on its last day. This Lease renews only if both parties sign a written renewal at least thirty (30) days before that date. Silence is not consent to another year. Holding over is month-to-month at the last base rent, cancellable on thirty (30) days’ notice.',
      reason: 'A renter who forgets a 90-day letter should not be rolled into another year at +8%.',
    },
    accept_clause: { clause_id: proposed?.id ?? '' },
    reject_clause: { clause_id: proposed?.id ?? '' },
    restore_clause: { clause_id: accepted?.id ?? '' },
    explain_clause: {
      clause_id: auto?.id ?? '',
      explanation:
        'If you forget to send a 90-day paper letter, this clause quietly signs you up for another full year, and they can raise rent 8%. Email does not count.',
    },
    add_note: { clause_id: auto?.id ?? '', note: 'Ask for 30-day notice, month-to-month holdover.' },
  };
  const sample = samples[name];
  argsEl.value = sample ? JSON.stringify(sample, null, 2) : '{}';
}

function bindKeys() {
  document.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
    const id = getState().selectedId;
    if (e.key === 'a' && !e.metaKey && !e.ctrlKey && id) {
      e.preventDefault();
      acceptClause(id);
    } else if (e.key === 'r' && !e.metaKey && !e.ctrlKey && id) {
      e.preventDefault();
      rejectClause(id);
    } else if (e.key === 'u' && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      undo();
    }
  });
}

function docKey(): string {
  const s = getState();
  const list = currentClauses();
  return [
    s.docId,
    s.selectedId ?? '',
    list.map((c) => `${c.id}:${c.status}:${c.risk}:${c.note}:${c.explanation}:${c.asked}:${c.replacement ?? ''}`).join('|'),
  ].join('#');
}

function boardKey(): string {
  const s = getState();
  return [
    s.docId,
    getRegisteredToolDefs()
      .map((t) => t.name)
      .join(','),
    currentClauses()
      .map((c) => c.status)
      .join(','),
  ].join('|');
}

function paintLog(board: HTMLElement) {
  const ol = board.querySelector('.tool-log');
  if (!ol) return;
  const st = getState();
  ol.innerHTML =
    st.log.length === 0
      ? '<li class="empty">Waiting for a call.</li>'
      : st.log
          .map(
            (e) => `<li class="${e.ok ? 'ok' : 'fail'}">
                      <span class="t">${fmtTime(e.ts)}</span>
                      <span class="n">${esc(e.name)}</span>
                      <span class="a">${esc(e.argsSummary)}</span>
                      <span class="r">${esc(e.result)}</span>
                    </li>`,
          )
          .join('');
}

export function mountApp() {
  const docPane = document.getElementById('doc-pane');
  const board = document.getElementById('board-pane');
  const banner = document.getElementById('webmcp-banner');
  if (!docPane || !board || !banner) throw new Error('Missing panes');

  let lastDoc = '';
  let lastBoard = '';

  const paint = () => {
    renderBanner(banner);
    const dk = docKey();
    if (dk !== lastDoc) {
      lastDoc = dk;
      renderDoc(docPane);
    }
    const bk = boardKey();
    if (bk !== lastBoard) {
      lastBoard = bk;
      renderBoard(board);
    } else {
      paintLog(board);
    }
  };

  paint();
  subscribe(paint);
  onToolsChanged(() => {
    lastBoard = '';
    paint();
  });
  bindKeys();
}

export function fillMast() {
  const el = document.getElementById('mast-line');
  if (!el) return;
  const draw = () => {
    const tmpl = currentTemplate();
    const n = currentClauses().filter((c) => c.status === 'proposed').length;
    el.textContent = `${tmpl.fileNo}  ·  ${tmpl.kind.toUpperCase()}  ·  ${n} waiting`;
  };
  draw();
  subscribe(draw);
}

