export type Risk = 'ok' | 'warn' | 'bad';
export type ClauseStatus = 'original' | 'proposed' | 'accepted' | 'rejected';
export type DocKind = 'lease' | 'sow';

export const RISKS: Risk[] = ['ok', 'warn', 'bad'];
export const STATUSES: ClauseStatus[] = ['original', 'proposed', 'accepted', 'rejected'];

export const EMPTY_SCHEMA = {
  type: 'object',
  properties: {} as Record<string, unknown>,
  additionalProperties: false,
} as const;

export interface Clause {
  id: string;
  heading: string;
  body: string;
  risk: Risk;
}

export interface PaperDoc {
  id: string;
  title: string;
  kind: DocKind;
  parties: string;
  fileNo: string;
  preamble: string;
  clauses: Clause[];
}

export interface WorkingClause {
  id: string;
  heading: string;
  body: string;
  risk: Risk;
  status: ClauseStatus;
  replacement: string | null;
  reason: string | null;
  note: string;
  explanation: string;
  asked: boolean;
}

export interface ToolLogEntry {
  id: string;
  ts: number;
  name: string;
  argsSummary: string;
  result: string;
  ok: boolean;
}

export interface AppState {
  docId: string;
  selectedId: string | null;
  papers: Record<string, WorkingClause[]>;
  log: ToolLogEntry[];
}

export interface ActionResult {
  ok: boolean;
  summary: string;
  [key: string]: unknown;
}
