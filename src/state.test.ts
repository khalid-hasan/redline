import { beforeEach, describe, expect, it } from 'vitest';
import {
  acceptClause,
  addNote,
  currentClauses,
  currentTemplate,
  exportRedline,
  flagRisk,
  getClause,
  getState,
  hasAccepted,
  hasProposed,
  listClauses,
  listDocs,
  listRisks,
  loadDoc,
  proposeRedline,
  rejectClause,
  resetForTests,
  restoreClause,
  undo,
} from './state';

beforeEach(() => {
  resetForTests('harbor-4b');
});

describe('docs', () => {
  it('lists both sample papers', () => {
    const r = listDocs();
    expect(r.ok).toBe(true);
    const docs = r.docs as { id: string }[];
    expect(docs.map((d) => d.id)).toEqual(['harbor-4b', 'northline-sow']);
  });

  it('loads the freelance SOW and keeps lease redlines', () => {
    proposeRedline(
      'lease-auto-renew',
      'This Lease ends on the last day of the Initial Term unless both parties sign a renewal.',
      'Stops silent 12-month auto-renew.',
    );
    const r = loadDoc('northline-sow');
    expect(r.ok).toBe(true);
    expect(currentTemplate().kind).toBe('sow');
    expect(currentClauses().some((c) => c.id === 'sow-revisions')).toBe(true);
    loadDoc('harbor-4b');
    const auto = currentClauses().find((c) => c.id === 'lease-auto-renew');
    expect(auto?.status).toBe('proposed');
  });

  it('rejects unknown papers', () => {
    expect(loadDoc('nda-from-hell').ok).toBe(false);
  });
});

describe('propose_redline', () => {
  it('paints a pending diff and does not accept it', () => {
    const r = proposeRedline(
      'lease-auto-renew',
      'The Initial Term ends August 31, 2027. This Lease renews only if both parties sign a written renewal at least thirty (30) days before that date. Silence is not renewal. Holding over is month-to-month at the last base rent.',
      'A renter who forgets a 90-day letter should not be rolled into another year at +8%.',
    );
    expect(r.ok).toBe(true);
    expect(r.status).toBe('proposed');
    expect(String(r.summary)).toMatch(/wait/i);
    const c = currentClauses().find((x) => x.id === 'lease-auto-renew');
    expect(c?.status).toBe('proposed');
    expect(c?.replacement).toMatch(/Silence is not renewal/);
    expect(c?.body).toMatch(/AUTOMATICALLY RENEW/);
    expect(hasProposed()).toBe(true);
    expect(hasAccepted()).toBe(false);
  });

  it('requires replacement and reason', () => {
    expect(proposeRedline('lease-auto-renew', '', 'why').ok).toBe(false);
    expect(proposeRedline('lease-auto-renew', 'new text', '').ok).toBe(false);
    expect(proposeRedline('no-such', 'new text', 'why').ok).toBe(false);
  });
});

describe('accept_clause / reject_clause', () => {
  it('accepts a pending redline so replacement becomes live', () => {
    proposeRedline('lease-deposit', 'Deposit equals one month of base rent, held in a separate account, itemized and returned within 30 days of vacancy.', 'Vague deposit is a blank check.');
    const r = acceptClause('lease-deposit');
    expect(r.ok).toBe(true);
    expect(r.status).toBe('accepted');
    const c = currentClauses().find((x) => x.id === 'lease-deposit');
    expect(c?.status).toBe('accepted');
    expect(c?.replacement).toMatch(/30 days/);
    expect(hasProposed()).toBe(false);
    expect(hasAccepted()).toBe(true);
  });

  it('rejects a pending redline and keeps the original', () => {
    proposeRedline('lease-fees', 'No fees beyond base rent except a $50 key replacement at cost.', 'Junk fees.');
    const r = rejectClause('lease-fees');
    expect(r.ok).toBe(true);
    const c = currentClauses().find((x) => x.id === 'lease-fees');
    expect(c?.status).toBe('rejected');
    expect(c?.body).toMatch(/community enhancement/);
    expect(c?.replacement).toBeTruthy();
  });

  it('refuses accept when nothing is proposed', () => {
    expect(acceptClause().ok).toBe(false);
    expect(rejectClause().ok).toBe(false);
  });
});

describe('restore_clause', () => {
  it('puts original wording back after accept', () => {
    proposeRedline('lease-entry', 'Landlord may enter with 24 hours written notice except true emergency.', 'Entry is a search warrant, not a courtesy.');
    acceptClause('lease-entry');
    const r = restoreClause('lease-entry');
    expect(r.ok).toBe(true);
    const c = currentClauses().find((x) => x.id === 'lease-entry');
    expect(c?.status).toBe('original');
    expect(c?.replacement).toBeNull();
    expect(hasAccepted()).toBe(false);
  });
});

describe('undo', () => {
  it('undoes propose then accept', () => {
    proposeRedline('lease-auto-renew', 'Ends on the last day unless both sign a renewal.', 'No silent roll.');
    acceptClause('lease-auto-renew');
    expect(currentClauses().find((c) => c.id === 'lease-auto-renew')?.status).toBe('accepted');
    const u1 = undo();
    expect(u1.ok).toBe(true);
    expect(currentClauses().find((c) => c.id === 'lease-auto-renew')?.status).toBe('proposed');
    const u2 = undo();
    expect(u2.ok).toBe(true);
    expect(currentClauses().find((c) => c.id === 'lease-auto-renew')?.status).toBe('original');
    expect(undo().ok).toBe(false);
  });
});

describe('export_redline', () => {
  it('includes accepted replacement and pending proposal in markdown', () => {
    proposeRedline('lease-auto-renew', 'No automatic renewal. Term ends unless both parties sign.', 'Forgetfulness should not cost a year of rent.');
    acceptClause('lease-auto-renew');
    proposeRedline('lease-fees', 'No junk fees. Key replacement at cost.', 'Fees treated as rent is a trap.');
    const r = exportRedline();
    expect(r.ok).toBe(true);
    const md = String(r.markdown);
    expect(md).toMatch(/Accepted redlines/);
    expect(md).toMatch(/lease-auto-renew/);
    expect(md).toMatch(/No automatic renewal/);
    expect(md).toMatch(/Pending/);
    expect(md).toMatch(/lease-fees/);
    expect(md).toMatch(/You are not a lawyer/);
    expect(r.accepted).toBe(1);
    expect(r.proposed).toBe(1);
  });
});

describe('flag / list / notes', () => {
  it('flags risk and lists money clauses', () => {
    const r = flagRisk('lease-pets', 'bad');
    expect(r.ok).toBe(true);
    const risks = listRisks();
    const money = risks.money_ids as string[];
    expect(money).toContain('lease-auto-renew');
    expect(money).toContain('lease-pets');
    const listed = listClauses();
    expect(String(listed.summary)).toMatch(/lease-auto-renew/);
    const one = getClause('lease-auto-renew');
    expect(one.ok).toBe(true);
    expect(one.untrusted).toBe(true);
  });

  it('adds a margin note', () => {
    const r = addNote('lease-late', 'Ask for a 5-day grace.');
    expect(r.ok).toBe(true);
    expect(currentClauses().find((c) => c.id === 'lease-late')?.note).toBe('Ask for a 5-day grace.');
  });
});

describe('sow paper', () => {
  it('has unbounded revisions, IP on signature, net-90, missing kill fee', () => {
    resetForTests('northline-sow');
    expect(getState().docId).toBe('northline-sow');
    const byId = Object.fromEntries(currentClauses().map((c) => [c.id, c]));
    expect(byId['sow-revisions']?.risk).toBe('bad');
    expect(byId['sow-revisions']?.body).toMatch(/until Client is satisfied/i);
    expect(byId['sow-ip']?.body).toMatch(/Upon execution/i);
    expect(byId['sow-payment']?.body).toMatch(/net ninety/i);
    expect(byId['sow-cancel']?.body).toMatch(/no kill fee/i);
  });
});
