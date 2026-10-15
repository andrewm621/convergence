# Convergence: demo video script

**Status:** recording draft, aligned to Notifications and the selected Scranton Paper Supply replay. The words below are a narration proposal in the owner's voice. The selected scenarios and evidence boundaries are established project direction; the final take must match the integrated console and actual execution evidence.

**Planned runtime: 8:30**, including transitions, reading holds, Compare alternatives and the protocol beat. This is an editing allocation, not a timed recording. Rehearse and measure the full exported cut. The contest requires 5–10 minutes; aim below 9:00 after rehearsal and keep below 10:00. Agent waits can be edited or sped up with a visible speed label; never invent execution or a passing check.

**Format:** screen recording and voiceover. Use the existing dark deck and console styles. Face cam is optional. Convergence is the product; Delta is its internal engine. No other product taxonomy is needed in this cut.

## Labels and evidence

| On-screen label | What it means |
|---|---|
| **GRAPHIC** | Illustration, including every story-deck slide and its interactive O4 model. O4 uses synthetic data and a small illustrative rule, not the actual engine. |
| **Real run · recorded earlier** | Real agents ran concurrently in Sandbox containers on the deployed Worker and separate Artifacts forks before this shot. Show their actual model chips and overlapping timestamps. A connected console is not proof an agent is running now. |
| **Live human action · earlier agent run** | The person changes a decision, resolves or merges on camera in a staged cell containing the earlier real work. Only call a rerun live if it actually starts during this take. |
| **Scripted replay · no model running** | The console's fixture sequence runs through the actual reconciliation engine. Its agents, git operations, clock and check results are scripted. This is the Scranton act. It is not an event log recorded from a real execution. |
| **Recorded earlier · real execution** | Footage of a previously verified real step substituted for a slow or failed live step. Identify it when the substitution begins. |

Keep the relevant label on screen. Match the narration to the source of the shot. Preserve the console's **Mock · replay**, fictional-company and demo-identity labels. No seeded fan-out or shelter act is scheduled in this cut.

## Run of show

| Time | Segment | Mode | Included screen time |
|---|---|---|---|
| 0:00–0:50 | Human purpose and reminder observation | GRAPHIC, H1 | Readable opening; no fast tour |
| 0:50–1:15 | Kubernetes controller connection | GRAPHIC, K8 | Hold the accepted-state / observed-work relationship |
| 1:15–2:15 | Two real agents and their supplied versions | Earlier real run + live human action | Model/timestamps, receipt reading hold, any required dependency ruling |
| 2:15–3:30 | Change a decision; one blocked, one unaffected | Live human action | Preview, version change, both outcomes, Why blocked? |
| 3:30–5:15 | Clean merge comparison, revalidate and merge | Real execution; rerun may be sped up | Terminal comparison, human resolution, new receipt/output, current-head check |
| 5:15–5:45 | Actual Cloudflare architecture | GRAPHIC, R1 | Artifacts, Workers, Durable Objects, Sandbox |
| 5:45–7:00 | Scranton replay, including alternatives | Scripted replay | Two options, 2 blocked / 1 unaffected, exception, revalidation and final state |
| 7:00–8:00 | Independent context, draft protocol and limits | GRAPHIC, M1 → C4 → C5 | Conformance result only if actually run; readable boundaries and replay link |
| 8:00–8:30 | Close | GRAPHIC, Z1 → Q1 | Human purpose and a clear way to try it |

**Recording graphics:** `/story/index.html?mode=recording` gives the short sequence H1 → K8 → O5 → R1 → M1 → C4 → C5 → Z1 → Q1. O5 is the mode legend before switching to the console; show it briefly within the 1:15–2:15 allocation, not as extra time. Deep links remain available. Existing `?mode=live` bookmarks still work as the longer exploration. C2 (future semantic conflicts) is outside the main sequence; `?slide=C2` or `?extended=1` still opens it. The longer deck and its O4 model are supporting material, not extra scheduled footage.

Keep the main proof in **Work**. Use **Map**, **Process** or expanded activity only when they make a recorded relationship or run event easier to see. Prefer the existing work cards and outcome overview; do not narrate a model as stopped merely because its contribution cannot merge.

## 0. Human purpose · 0:00–0:50

**On screen:** H1, “Make working together more reliable.” Give the full lines time to appear. This is a graphic, not agent execution.

**Narration:**

> What I'm ultimately interested in is making it easier for people to work together, especially as more of the work gets done by AI.
>
> We can make individual people and agents more productive, but that doesn't automatically mean everybody's working toward the same outcome. Somebody still has to coordinate all of it.
>
> I've noticed this in my own work: I keep reminding agents what matters, what we decided, and why. That made me wonder how much of the coordination I was carrying myself.
>
> How much can we make more reliable, without taking the important decisions away from people? That's what we're exploring with Convergence.

The reminder statement is personal experience, not a measured causal result.

## 1. Controller connection · 0:50–1:15

**On screen:** K8. The Kubernetes controller analogy appears before the detailed demo. This is an analogy, not Kubernetes integration.

**Narration:**

> One inspiration was Kubernetes: you declare a desired state, and controllers keep checking what is actually happening.
>
> Here, people accept decisions while agents work. Convergence records which version each contribution relied on. When that changes, fixed rules identify the affected work and hold it for human review before it merges. The checking makes no model calls.

## 2. Two real agents and their context · 1:15–2:15

**On screen:** Brief O5 mode legend, then the Notifications recording cell. Keep the demo identity visible. Show two real Artifacts forks, actual model labels and overlapping `AgentRunStarted`/`AgentRunFinished` timestamps or interleaved real output. Use **Show agent output** for the observed stream and **Show audit details** for run events. Expand only for this evidence, then restore the compact main work area. Open WI-2's **What it was given** and hold at least four seconds on `notifications@1`, `status-model@1` and the setting hashes. The staged cells previously documented `anthropic/claude-sonnet-5.5`; verify the actual chips before recording. Do not silently borrow a model name from another run.

**Narration:**

> These are real agent runs from earlier, on separate Artifacts forks. One agent built status badges. The other built notification delivery. Their model labels and overlapping timestamps are here.
>
> The accepted decision was notifications on by default, delivered immediately. Before dispatch, Convergence recorded which decisions and versions each agent received, including hashes of the relevant settings.
>
> This proves what was delivered, not that the agent understood it. The activity shows what was observed, not the model's private reasoning.

**If WI-1 is Held in this staged cell:** include the following inside the same minute. Show its proposed notifications dependency and choose **Reject this dependency** only after confirming the badge work does not depend on notifications. Then show Ready. Never hide the hold or click Accept merely to clear it.

> The badge agent also claimed a dependency it wasn't given. That is held for a person to review. It doesn't use notification settings, so I reject that dependency.

If WI-1 is not Held, omit that paragraph and use the time to read the receipt. Agent claims alone are not trusted evidence.

## 3. Accept the new decision · 2:15–3:30

**On screen:** Notifications **Change this decision**. Set `default: opt-in`, `cadence: weekly-digest`. Hold the impact preview for four seconds, then **Make v2 the decision**. Show the outcome overview with both contributions: **1 blocked · 1 left alone**. Open affected WI-2 and its version/setting difference; show WI-1 remains eligible. Keep run activity separate from the merge verdict. Show **Claims vs decision** and the fixed Convergence contract check; a check result is tied to the pushed head.

**Narration:**

> Now I change the decision to opt-in, weekly digest. Before saving, the editor previews the impact on recorded dependents: one blocked, one left alone.
>
> I accept version two. Delivery needs review because it relied on the settings that changed. The badges did not, so that contribution stays available.
>
> Here is the basis: notifications version one, now version two. The default and cadence changed. The status model is still current. A changed decision isn't a verdict that the work is wrong, but it does mean the old approval basis needs another look.
>
> These claims are the agent's own assertions. This other row is Convergence's check of the pushed files. It checks fixed declarations against the accepted settings. It doesn't execute the application's behavior or run the project's test suite. Merge remains blocked.

**Holds:** leave at least four seconds on the outcome and four on the provenance labels. Show settings in plain language first; exact keys/hashes remain available in details. A prose-only typo demonstration is omitted to preserve time.

## 4. Compare, resolve, rerun, merge · 3:30–5:15

**On screen, first 35 seconds:** A scratch copy of the real Notifications baseline and both actual forks. Large terminal font; crop private paths and tokens. Show both Git merges completing without conflict. Only show project test results if a real runnable test command exists and was executed against this merged tree. Run the same fixed declaration check against the merged tree and show its failure. Do not fabricate a hosted CI pipeline or a green check. If those results are unavailable, show only the actual clean merge and fixed-check result and omit the optional sentence below.

**Narration:**

> In a scratch copy, these branches merge cleanly. That tells me the text can be combined. It doesn't establish that the delivery work follows the new decision.
>
> Now the same fixed declaration check runs against the merged files. It fails: the old notification settings are still there.

**Optional sentence, only with actual project test output, within the same 35 seconds:**

> The project's tests also pass here; those tests were written against the old requirement.

**On screen, next 45 seconds:** Return to Work. Merge unaffected WI-1 through its existing confirmation. Open affected WI-2, **Revalidate**, confirm **Re-run**. Show actual dispatch, updated `notifications@2` receipt, actual new push/output and passing fixed check. Tag sped-up footage with its actual playback speed. An earlier recording of this real rerun may substitute if clearly labelled; a scripted replay must be labelled as replay.

**Narration:**

> The badges can merge. For delivery, I choose Revalidate and confirm the rerun. The agent receives version two and an explanation of what changed, on the same fork.
>
> This rerun is sped up. Here is the new supplied version, the new output, matching claims and the passing declaration check.

Replace “This rerun is sped up” with “This rerun was recorded earlier” if that is the actual footage; keep any speed overlay too. If no real rerun footage exists, label the substituted segment **Scripted replay · no model running** and say “This part is a scripted replay of the revalidation flow.” That substitution does not establish real rerun execution.

**On screen, final 25 seconds:** WI-2 moves to Ready. Open **Merge**, read the confirmation, then complete it. Show Merged and the audit event. The badge “verified in this browser” covers only ledger lines held by the browser; do not claim it verifies the full stored log.

**Narration:**

> At merge, Convergence checks the current heads again. The confirmation says what was checked, and what wasn't: whether the work is right. That judgment stays with me. I merge, and the resolution and result are recorded.

## 5. Cloudflare on the critical path · 5:15–5:45

**On screen:** R1 architecture graphic. These are components of the actual implementation; the graphic itself is not a live measurement. Test counts are intentionally not frozen onto the slide.

**Narration:**

> Artifacts holds the baseline and a Git fork per contribution. A Worker serves the console and API. A Durable Object serializes workspace changes, stores the reconciliation state and ledger, and checks promotion at the current heads.
>
> Real agents use the Claude Code harness in Sandbox containers. Outbound handlers supply credentials outside the container. Push detection uses polling. The controller itself is deterministic.

Do not claim Queues, Cloudflare AI Gateway, D1, a shipped local runner or model-based authorization.

## 6. Scranton Paper Supply · 5:45–7:00

**Persistent on screen:** **Mock · replay**, **Scripted replay · no model running**, and the console's fictional-company note: “Synthetic scenario. Scranton Paper Supply Co. is a fictional paper distributor; its leads and pipeline numbers are invented.”

**First 15 seconds:** Switch to `/?mock=1&scenario=sales-ops`. Use **Show replay controls** if hidden. **Start the scenario** reveals the three working contributions and advances to step 1; **Next** then advances through the wording-only step to the prefilled qualified-lead editor. WI-3 is Q4 pipeline forecast; WI-4 is SDR weekly priorities; WI-5 is Activity glossary. Do not call these real agents.

**Narration:**

> The same engine also handles document work. This is a scripted replay for a fictional paper distributor; no model is running. A forecast and sales priorities use the qualified-lead definition. The activity glossary doesn't.

**Next 25 seconds, Compare alternatives included:** Before committing, **Compare alternatives** → **Hold this edit as Option A** for the prefilled v2 requiring a verified budget signal. Option A blocks 2. For Option B restore criteria to `form-fill-and-50-plus-employees` and make `lead.qualified.verified-budget-signal` `optional`; hold B. It blocks 0. Keep exact machine values in details where possible. Return with **Edit this one** under A, then commit A once. The current budget includes A/B only; do not add Option C.

**Narration:**

> Now qualified leads need a verified budget signal. Before accepting that change, I compare two options. This one blocks two known dependents. Keeping the old criteria and making budget optional blocks none. That's dependency impact, not a forecast of which policy is better. I choose the first.

**Final 35 seconds:** Show **2 blocked · 1 left alone**. Advance the real replay controls to drafts, forecast exception, priorities revalidation, new claims, then final merges. These controls apply scripted events; do not stage a second manual resolution on top of them. Open the relevant item to inspect the exception or receipt where needed. Exception scope is `reports/q4-forecast.md` with its recorded rationale. Sales ops has no Worker declaration check; any check/evidence in this act is a fixture result, not executed validation.

**Narration:**

> Two contributions need review. The glossary is left alone. The forecast gets a human exception with its scope and reason recorded. That scope describes the exception; it isn't a file-permission boundary. The sales priorities are revalidated on version two. The replay then merges all three.

This replay does not show exception lapse. Do not import the shelter's v3, signage or lapse instructions. Keep the outcome readable rather than rapidly touring every replay step.

## 7. Protocol and boundaries · 7:00–8:00

**On screen:** M1, C4, then C5. Hold the record / receipt / dependency / resolution / ledger relationship. Optionally replace 10 seconds of the C4 hold with an actual `pnpm conformance` run; never mock a PASS line. Passing the vectors checks specified state/effect behavior, not security certification. Keep the no-credentials replay link visible on Q1 or an existing README still before closing.

**Narration:**

> More shared memory isn't always the goal. I may want an independent reviewer with different context. I still need to inspect the commitments governing each contribution and know when they change.
>
> That's the broader direction: durable records of decisions, reasons and reliance, beneath interfaces that can change. The extent of that substrate is still an open question.
>
> This build implements a bounded part of it. The protocol is a version-zero-point-one draft, with a conformance kit for its specified rules. It only controls merges that pass through Convergence and only knows recorded dependencies. A delivered context packet doesn't prove understanding. These synthetic scenarios demonstrate the mechanism; they don't establish reduced coordination cost in ordinary work.

There is no separate protocol clip to add to the runtime. Whole-project branching, arbitrary semantic-conflict detection and a solution to AI alignment are not claims of this build.

## 8. Close · 8:00–8:30

**On screen:** Z1, then Q1 with the README/replay route. Keep enough time to read the link. Show the deployed URL only if it points at the version actually demonstrated; local candidate verification does not establish deployment.

**Narration:**

> Somebody still has to coordinate all of it. Convergence makes one part explicit: what work relied on, what changed, and who decided what happened next.
>
> I'm still figuring out how far that should go. The next test is whether this helps in ordinary work after counting the setup and review effort. The replay and source are linked in the README if you'd like to try it.

## Recording and fallback guide

Before recording, match the actual console controls and model labels to this guide. Use 1920×1080 where practical; check the final export at normal viewing size. Readable smaller footage is preferable to cropped or hidden evidence. Hide bookmarks and remove private terminal titles, paths, account identifiers and tokens.

The Notifications cell must still have the v1 basis and unmerged forks. Previously documented staged runs are not a guarantee of current cell state. Do not reset or launch paid agent runs without the owner's separate authorization. Replay model chips can describe configured historical models; they are not evidence that a model is executing. Show the actual earlier run's timestamps; “earlier today” is permitted only if its date matches recording day.

A slow real operation may be edited or substituted with explicitly labelled earlier real footage. If it is replaced with replay, say so and retain the replay header. Missing output gets a truthful waiting state. Missing claims, checks or current-head evidence remain blocking; never create successful evidence for the recording. A stale-ref retry may be shown as it occurs.

Keep the real concurrency, delivered versions, selective block, human disposition and controlled merge in the final cut. If a staged dependency hold exists, explain and resolve it visibly. Trim long explanations or deck holds first; do not solve an overrun by removing provenance labels or the unaffected contribution. No extra fan-out, shelter, future-conflict or taxonomy act is included.

The 8:30 allocation is not a recorded duration. Final acceptance requires an actual timed export within 5–10 minutes, legible provenance labels, footage-matched claims, source hygiene and the human submission. Repository visibility, final upload, eligibility attestations and submission confirmation are separate release gates; this script does not establish them.
