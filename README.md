# REDLINE

A lease, an SOW, or an offer letter just landed. You are not a lawyer. ChatGPT proposes clause swaps as **live diffs on the page**. You stamp Accept or Reject in the document.

This is not a chatbot that "summarizes the lease." Shared paper with decisions is the product.

Visual: a yellow legal pad, a red pencil, typewriter body text. Not a BigLaw marketing site. Not Notion AI. No purple.

## Why summary-chat fails

Renters and freelancers paste a contract into ChatGPT and get a bullet list: watch the auto-renew, the deposit is vague, net-90 is slow. Then they close the tab. The paper they sign is unchanged. Auto-renew still fires if they forget a 90-day paper letter. The deposit is still an amount Landlord deems reasonable. The SOW still assigns IP on signature and has no kill fee.

A summary is a vibe. It cannot be shown to a landlord, a client, or a roommate. It has no Accept. It has no Reject. Two weeks later nobody remembers which sentence was the trap.

## Why shared diffs

WebMCP puts the agent on the same pad you are looking at.

- propose_redline strikes the old sentence and underlines the new one in red, immediately.
- The human — not the model — clicks Accept / Reject / Ask on that clause.
- accept_clause and reject_clause only exist on the tool sheet while a proposal is waiting. After an accept, restore_clause appears.
- export_redline dumps the decisions (accepted, pending, rejected, untouched), not a chat log.

The wait is the point. Demo prompt:

This is my lease. Flag anything that costs me money if I forget. Propose a redline on auto-renew. Then wait — do not accept it.

## Why WebMCP

MCP-over-HTTP would keep the paper on a server and the pad in a tab. The agent would narrate a rewrite; you would refresh. document.modelContext || navigator.modelContext registers tools in the page ChatGPT's in-app browser is already looking at. The diff is the return value.

What was hard or impossible before:

- A chat summary cannot be stamped onto a clause.
- DOM-clicking rewrite cannot rotate the tool list when a proposal appears.
- A static MCP server cannot paint strikethrough and red underline on the paper the human is holding, in the same 200ms.
- Screenshot-and-guess loops will accept for you. The product forbids that.

## How WebMCP is implemented

Canonical API, W3C CG draft plus Chrome imperative API:

    const modelContext = document.modelContext || navigator.modelContext;
    await modelContext.registerTool({
      name, title, description, inputSchema, execute, annotations
    }, { signal });

- Feature-detected. If the API is missing the app still runs as a human-only redline desk. A house note tells you to open the URL in ChatGPT's in-app browser. Chrome flag enable-webmcp-testing is secondary. Nothing throws.
- Tools are unregistered with AbortController before re-register (duplicate names throw InvalidStateError).
- Tool names match [A-Za-z0-9_.-] 1 to 128 chars. inputSchema is always a JSON Schema object. No-arg tools use type object, empty properties, additionalProperties false.
- execute(input, { signal }) honors abort. Returns a JSON-serializable object with a summary field.
- annotations.readOnlyHint is true on reads, false on writes.
- untrustedContentHint true on get_doc and get_clause (document text is untrusted).
- Rotation: propose_redline is always registered. accept_clause / reject_clause only while proposals exist. restore_clause only after an accept.
- In-page Call the understudy lists tools via getTools() when present, else the local registry, and invokes the same execute path. Labeled as a stand-in for ChatGPT.

### Tool sheet (rotates, 12-15)

READ: list_docs, get_doc, list_clauses, get_clause, list_risks, export_redline

WRITE always: load_doc, flag_risk, propose_redline, explain_clause, add_note, undo

WRITE conditional: accept_clause, reject_clause only while a redline is pending. restore_clause only after an accept.

propose_redline(clause_id, replacement, reason) paints the diff and tells the model to wait.

## Papers on the desk

1. harbor-4b — Residential lease, Unit 4B, 218 Harbor Street. Slightly predatory: 90-day paper-only auto-renew at +8%, vague deposit, landlord-friendly entry, junk fees treated as rent.
2. northline-sow — Freelance web-design SOW. Unbounded revisions, IP assignment on signature, net-90, cancellation with no kill fee.

Each clause has id, heading, body, risk (ok / warn / bad), optional replacement + reason, and status: original | proposed | accepted | rejected.

## Run

No backend, no accounts, no API keys. State is memory plus localStorage.
Exact scripts are listed in package.json: install, dev, build, preview, test.

## How to test

1. ChatGPT in-app browser (primary). Open the URL there. Paste the demo prompt. Auto-renew is struck, replacement in red. The model waits. You click Accept or Reject.
2. Chrome flag (secondary). Enable WebMCP testing, restart, watch the tool sheet rotate when a proposal appears.
3. Call the understudy. propose_redline is pre-filled for auto-renew. Fire it. The pad paints a diff. Accept is a stamp on the paper.
4. Human-only. Reload without the flag. House note appears. Stamps and undo still work.

Keyboard: a accept selected, r reject selected, u undo.

## Demo prompts

This is my lease. Flag anything that costs me money if I forget. Propose a redline on auto-renew. Then wait — do not accept it.

Load the Northline SOW. Flag unbounded revisions, IP-on-signature, net-90, and the missing kill fee. Propose a redline on revisions that caps two rounds. Then wait.

Do not ask it to rewrite every clause. The wait is the product.

## License

MIT. Sample lease and SOW are original fiction for demonstration, not legal forms.
