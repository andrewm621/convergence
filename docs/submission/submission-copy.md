# Convergence: Cloudflare submission copy

**Status:** draft aligned to the 8:30 recording guide. Notifications supplies the real concurrent coding proof. Scranton Paper Supply is the selected knowledge-work act, a scripted replay through the same engine with no model running. Final copy must match the completed footage, shipped build and actual repository access. Local validation is not deployment or submission evidence.

## Project name

Convergence

## One-line pitch

A draft protocol for decisions people and agents rely on. When one changes, recorded dependent work is found and blocked from merging until a human resolves it.

## Short description

Convergence records which accepted decision revision each contribution relied on. When a decision changes mid-flight, it holds affected code or documents for human resolution while leaving unrelated work alone. This repository is the first implementation of a draft protocol, with a deterministic controller and a controlled merge path.

## Vision

Making individual people and agents more productive doesn't automatically mean everybody is working toward the same outcome. Somebody still has to coordinate it.

Convergence explores how to make part of that coordination more reliable while keeping consequential decisions with people. A decision changes mid-flight, but a contribution can still merge cleanly while relying on the old version.

The draft protocol connects accepted decisions, delivered context, recorded dependencies and human resolutions. Independent agents can have different context while the commitments governing their work remain inspectable. Readable records preserve what changed and why beneath interfaces that can evolve.

This build demonstrates selective reconciliation on Cloudflare Workers and Artifacts. It controls merges routed through it and knows only recorded dependencies. The protocol is v0.1, with one implementation and evidence from synthetic scenarios. A conformance kit checks its specified rules. Whether it reduces total coordination effort in ordinary work remains to be tested.

## How we used Cloudflare

- **Artifacts:** one baseline repository per scenario holds code and versioned decisions. Each work item gets its own fork; agents push to separate forks over Git. The Worker reads history and objects through the Artifacts binding and writes over HTTPS Git using isomorphic-git.
- **Workers:** a Hono API accepts decision changes and human resolutions, coordinates the promotion check and merge, and serves the React console as static assets.
- **Durable Objects:** a SQLite-backed `WorkspaceCell` serializes workspace changes, holds reconciliation state and the append-only hash-chained ledger, and pushes updates over hibernating WebSockets. An alarm polls repository history; push observations are deduplicated by repository and commit.
- **Sandbox:** real agents use the Claude Code harness in separate Sandbox containers, each owned by an `AgentSandbox` Durable Object. Outbound handlers inject Artifacts and model credentials outside the container.
- **Models:** real agents access models through OpenRouter. The previously documented staged Notifications cells used `anthropic/claude-sonnet-5.5`. Name that model in the final form only if the actual recording's model chips and run evidence match. Scranton runs no model. The reconciliation loop itself makes no model calls.

Queues, Cloudflare AI Gateway, D1, KV, R2, Workflows, Workers AI and a local runner are not claims of this build. Its outbound handlers are not the Cloudflare AI Gateway product.

## What's demonstrated

### Real Notifications execution

Two agents run concurrently on separate Artifacts forks: status badges and notification delivery. The video shows actual model labels, overlapping run timestamps and supplied decision versions. Earlier agent activity is labelled **Real run · recorded earlier**. Human actions recorded against that staged cell are labelled accordingly; no claim is made that a completed agent is currently running.

Notifications moves from on-by-default/immediate to opt-in/weekly-digest. One recorded dependent contribution is blocked from merging; the unrelated badges are left alone. A human chooses revalidation, which supplies a new version on the same fork. Current-head checks are repeated at merge.

The clean-merge comparison uses the actual forks. Say only what the terminal establishes: a clean Git merge, and the fixed declaration check on the merged files. Mention passing project tests only if a real runnable command was actually executed against that tree. Local tests are not a hosted CI run; no categorical claim about what Git, CI or reviewers could never detect is needed.

### Scripted Scranton Paper Supply replay

The replay is the console's sales-ops sequence, at `/?mock=1&scenario=sales-ops`, through the same reconciliation engine. The header remains **Mock · replay**. Its agents, Git, clock and evidence are scripted; it has not been run live and has no Worker contract-check implementation. Do not call it a recorded event log or executed document validation.

Keep the fictional-company banner visible: “Synthetic scenario. Scranton Paper Supply Co. is a fictional paper distributor; its leads and pipeline numbers are invented.”

The qualified-lead definition adds a verified budget signal. Q4 pipeline forecast and SDR weekly priorities depend on the changed definition; Activity glossary does not. The outcome is **2 blocked · 1 left alone**. The forecast receives a human exception whose recorded scope is `reports/q4-forecast.md`; the sales priorities are revalidated on v2. All three merge in the scripted final step. The scope describes the exception and is not an arbitrary file-permission boundary. This replay does not demonstrate an exception lapsing.

Compare alternatives is included within the recording's 5:45–7:00 allocation. Option A, the drafted v2 with a required verified budget signal, blocks 2. Option B restores the v1 criteria and makes the budget signal optional; it blocks 0. Those results count known recorded dependents of one decision. They do not predict correctness or compare whole-project futures. Option C exists in the fixture checks but is omitted from the timed cut.

The shelter scenario and 40-item seeded fan-out remain supporting material, outside this recording guide. They are not substituted for real concurrent Notifications execution. The future semantic-conflict graphic is outside the main deck sequence and is labelled designed, not built.

## Evidence and limits

A receipt proves which context was supplied, not understanding, compliance or complete dependency coverage. Agent claims are self-reported. An undeclared claimed dependency requires human review; the model cannot authorize it.

The Notifications contract check is a fixed declaration check committed with the scenario. Convergence reads files at the pushed head and checks plain-text declarations against accepted settings. It does not execute application behavior or run the project's test suite. No model generates or judges the check at runtime. Sales ops uses fixture evidence only.

The gate controls promotions that pass through Convergence, using recorded dependencies. An exception is bound to record and Git revisions and cannot waive unrelated checks or unknown conditions. Real per-user identity is not established by the console's **Decision owner (demo identity)** label.

The ledger is append-only and hash-chained. The browser's verification badge covers only lines held by that browser. Full stored-chain verification is a separate server operation; do not imply that the UI verified the entire stored log.

Convergence Protocol v0.1 is a draft. The language-neutral conformance vectors compare specified state and effects; passing is not security certification. The substrate, broader authority model and practical coordination-cost benefit remain research questions. Arbitrary semantic understanding, whole-project branching and a solution to AI alignment are not claims of the prototype.

## Run instructions

1. Install Node 26+ and pnpm 10+, then run `pnpm install`.
2. Run `pnpm typecheck` and `pnpm test`. These checks need no network or model key. Run `pnpm conformance` for the draft protocol vectors; report actual output rather than a frozen total from an earlier revision.
3. For a no-credentials replay, run `pnpm --filter console dev` and open `http://localhost:5173/?mock=1`. For local deck graphics use `/story/index.html?mode=recording`.
4. To serve assets through the Worker, run `pnpm build:console`, then `pnpm --filter worker exec wrangler dev`. Artifacts has no local emulator, so that route contacts the real service and needs Cloudflare login.
5. Live execution needs Workers Paid with Artifacts and Containers access, Docker for the container image, an OpenRouter API key and configured Worker secrets. Follow the README; do not expose credentials in commands captured on video. `scripts/check-live.mjs` uses stub agents, while the real-agent shelter check is separate. Neither establishes the final Notifications footage by itself.

- **Demo:** [Convergence replay](https://delta-convergence.andrew-8c6.workers.dev/?mock=1).
- **Source:** [Convergence repository](https://github.com/andrewm621/convergence), MIT licensed. Verify public access independently; a URL alone is not proof it is public.
- **Recording guide:** [video-script.md](video-script.md), with all planned narration, holds, alternatives and protocol content inside 8:30. Actual export duration is still to be measured.

The official video range is 5–10 minutes. This draft does not establish final upload, eligibility, public repository access, deployment of local edits or submission completion. Field lengths must be checked in the actual form; no 150-word official vision limit is asserted here.
