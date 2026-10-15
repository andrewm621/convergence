# Convergence: shared project direction notes

Date: 2026-10-14

Status: discussion handoff for agents. This note captures the project owner's recent framing and observations, followed by proposed presentation and research directions. It is context, not a replacement for the [PRD](PRD.md), the [protocol](PROTOCOL.md), or task acceptance criteria. Proposals below have not been implemented or adopted as new requirements by this note.

## Purpose, in the owner's words

> What I'm ultimately interested in is making it easier for people to work together, especially as more of the work gets done by AI.
>
> Because we can make individual people and agents more productive, but that doesn't automatically mean everybody's working toward the same outcome.
>
> Somebody still has to coordinate all of it.
>
> And I wonder how much of that coordination we can make more reliable, without taking the important decisions away from people.
>
> That's what we're exploring with Convergence.

This is the motivation for the project. The current implementation tests a bounded mechanism within that larger question: when an accepted decision changes, identify recorded dependent work, block affected work from merging pending an authorized resolution, and leave unrelated work alone.

## Owner observations and priorities

### Memory, independence and accountability

Memory is useful, but giving every participant all available information is not the objective. An independent or adversarial reviewer may benefit from different context and a different framing. Participants can retain different interpretations while remaining accountable to the commitments applicable to their work.

Preserve the distinction between what an agent received and what governs the action. A receipt does not prove understanding, compliance or complete dependency coverage. Deliberately withholding context is not, by itself, an enforceable access boundary.

The owner has noticed that agent work can drift when they have not recently supplied input or reminded agents of important context. This is a personal observation and a useful research question, not an established causal finding. Investigate which reminders carry decisions, constraints, rationale or corrections, and whether explicit records and change routing reduce the need for repeated reminders.

### The basis for action

Preserve the reasons behind requirements, not just their current wording. A requirement such as "phone number required" might serve identity verification, notifications or another purpose; its presence alone does not establish the historical reason.

Useful context includes goals, constraints, evidence, uncertainty, authority, rejected alternatives and the work that relies on them. Separate observations, claims, inferences, proposals, accepted decisions and authorization. Preserve historical rationale so it can support intelligent reconsideration; do not turn it into a permanent prohibition on change or invent missing history.

### Durable substrate and evolving interfaces

The owner is exploring a durable, portable substrate beneath individual chats, workspaces and interfaces. Local files, readable records, stable identities and versioned history are important starting points. The meaning and basis of work should survive changes in model, execution environment or interface.

The concept is still developing. Neither the breadth of the substrate nor a universal data model is settled. A portable contract, a small controller, or an extension to existing tools may be sufficient for a useful application.

## Working architectural responsibilities

These summarize the broader conceptual discussion; they do not describe four completed products or authorize new services.

| Concept | Working responsibility |
|---|---|
| Strata | Durable context: knowledge, claims, evidence, decisions, rationale and provenance |
| Delta | Coordination and reconciliation of work against applicable commitments as they change |
| Runtime / Strata Computer | Execution, scoped capabilities, trusted observations and enforceable permissions |
| Convergence | The experience and shared contracts for exploring alternatives, comparing contributions and reaching authorized outcomes |

In this repository the product remains **Convergence** and `packages/delta-core` is its deterministic reconciliation engine. The broader Delta concept includes responsibilities beyond that package. Do not present the whole conceptual architecture as implemented here.

Exploring branches of ideas, decisions or implementations can preserve alternatives and disagreement. A shared outcome may be a scoped commitment or exception; it need not mean everyone adopts one belief. Whole-project branching and automatic reconciliation of arbitrary meaning are not capabilities of the current implementation.

## Kubernetes connection and alignment boundaries

The owner wants the Kubernetes inspiration to appear earlier in the explanation. The relevant analogy is the [controller pattern](https://kubernetes.io/docs/concepts/architecture/controller/): observe current state, compare it with desired state, and make or request changes. The [PRD thesis](PRD.md#1-thesis) already maps that pattern onto accepted context and in-flight work.

Describe the current Convergence referee as deterministic. The analogy does not mean a model decides what is true, that the software enforces agreement between people, or that it automatically repairs every mismatch. Models can propose; explicit rules and authorized people determine the disposition of work.

The owner's broader concern includes agents acting on incorrect or outdated assumptions as more work is delegated to AI. Convergence explores one operational safeguard around that problem. It does not establish semantic correctness or solve AI alignment; context alone is not an enforcement mechanism.

## Presentation proposals

The owner responded positively to an explanation that starts with the human motivation above, then introduces the reminder burden, the reconciliation pattern and the working demonstration. The precise script, timing and layouts remain proposals.

Suggested sequence:

1. Explain the goal: make coordinated work more reliable while retaining human decisions.
2. Describe the owner's experience of repeatedly supplying context and corrections.
3. Explain that independent agents can have different knowledge while their governing commitments remain inspectable.
4. Introduce the Kubernetes reconciliation analogy briefly, before the detailed demo.
5. Show the current mechanism, including both affected and unaffected work.
6. Connect the demonstrated mechanism to the larger protocol and substrate questions, clearly marking what remains exploratory.

Suggested process view: keep one diagram visible as the story develops. A person accepts decision v1; two agents receive their context and work independently; a person accepts v2; the affected contribution needs review while unrelated work continues; a person chooses revalidation, a scoped exception or rejection.

Each agent lane could show its actual model, task, delivered decision version, latest observable activity and contribution status. An agent may still be working while its contribution is blocked from merging. Keep those states distinct. Use observable events and outputs, not invented internal reasoning or decorative activity presented as a real run. Label live activity, earlier recorded activity, replay, seeded data and graphics accurately.

The current console already has model labels, run events and an activity stream; reuse that evidence when evaluating a clearer process view. This note does not request a replacement dashboard.

### Presentation checks outstanding when this note was written

- The owner reported a possible one-time interruption around the typed "Is it still accepted?" slide. Navigation worked during a spot check; the cause of the reported interruption has not been established.
- The deployed story HTML matched the local story source during that check. Recheck after subsequent edits or deployments.
- The [video script](submission/video-script.md), section 10, still describes the shelter act, while the [submission copy](submission/submission-copy.md) and README specify the Scranton Paper Supply replay as the video's knowledge-work act. Reconcile the script with that selected act before recording.
- No deck, script or runtime changes were made as part of writing this handoff.

## Research questions and confidence

The current code and tests demonstrate selective reconciliation over explicit, recorded dependencies. See the [README](../README.md) and [dated live verification](live-verification.md) for the boundaries of implemented and observed behavior. This is not evidence that every meaningful dependency is captured or that the larger platform is necessary.

Questions to test:

- Does this workflow reduce total coordination and rework cost compared with competent existing workflows?
- What does capturing and maintaining useful dependencies cost?
- How often do material but undeclared dependencies remain invisible?
- Can differently informed participants produce better reviewed outcomes without unnecessary interruption?
- Which authority and verification boundaries need enforcement outside the model?
- Which concepts repeatedly prove useful enough to become durable infrastructure?

Count setup, maintenance, review, interruptions and rework as well as prevented mistakes. Keep mechanism demonstrations, product-value hypotheses and architectural proposals distinct. Let evidence determine whether to preserve, simplify, extend or abandon an abstraction.

## How agents should use this note

Read it alongside the spec when working on relevant messaging, presentation or architecture tasks. Preserve existing task scope and ownership. This note does not authorize a protocol change, general platform build, deployment or message to another agent.

Agents sharing this checkout can read this file now. Other worktrees, clones and runtimes need to receive the file or its Git revision and explicitly read it. A shared file is a discovery surface, not proof of delivery or acknowledgement. No cross-agent notification was sent as part of this documentation change.
