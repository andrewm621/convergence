import type { AgentActivity } from "contracts";
import { verifyChain } from "delta-core";
import { Activity, AlertTriangle, ChevronDown, ChevronUp, Info, MessageSquareText, ShieldCheck, ShieldX, Terminal } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ReasonChip } from "@/components/status";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatTime, shortHash } from "@/lib/format";
import { primaryReason } from "@/lib/reasons";
import { cn } from "@/lib/utils";
import { useConsole } from "@/state/console-context";
import { agentModelFor, summarizeLedgerLine } from "@/state/derive";

const KIND_META: Record<AgentActivity["kind"], { icon: typeof Terminal; label: string; className: string }> = {
	tool: { icon: Terminal, label: "tool", className: "text-muted-foreground" },
	text: { icon: MessageSquareText, label: "says", className: "text-foreground" },
	status: { icon: Info, label: "status", className: "text-info" },
	error: { icon: AlertTriangle, label: "error", className: "text-danger" },
};

export function BottomStrip() {
	const [activityOpen, setActivityOpen] = useState(false);
	const [auditOpen, setAuditOpen] = useState(false);
	return (
		<div className={cn("grid shrink-0 grid-cols-2 divide-x border-t bg-card", (activityOpen || auditOpen) && "h-[176px]")}>
			<ActivityStream open={activityOpen} onToggle={() => setActivityOpen((value) => !value)} />
			<LedgerTail open={auditOpen} onToggle={() => setAuditOpen((value) => !value)} />
		</div>
	);
}

function StripHeader({ icon: Icon, title, children }: { icon: typeof Activity; title: string; children?: React.ReactNode }) {
	return (
		<div className="flex h-9 shrink-0 items-center gap-2 border-b px-4">
			<Icon className="size-3.5 text-muted-foreground" aria-hidden />
			<h2 className="text-xs font-semibold tracking-wide uppercase">{title}</h2>
			<div className="ml-auto flex items-center gap-2">{children}</div>
		</div>
	);
}

/** Live agent output, newest at the bottom. It sticks to the bottom unless you scroll up to read. */
function ActivityStream({ open, onToggle }: { open: boolean; onToggle(): void }) {
	const panelId = useId();
	const { view, select } = useConsole();
	const scroller = useRef<HTMLDivElement>(null);
	const pinned = useRef(true);

	useEffect(() => {
		const el = scroller.current;
		if (el && pinned.current) el.scrollTop = el.scrollHeight;
	}, [view.activity.length, open]);

	return (
		<section aria-label="Agents at work" className="flex min-h-0 min-w-0 flex-col">
			<StripHeader icon={Activity} title="Agents at work">
				<span className="text-xs text-muted-foreground">{view.activity.length} lines</span>
				<Button variant="ghost" size="icon-sm" aria-label={open ? "Hide agent output" : "Show agent output"} aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
					{open ? <ChevronDown /> : <ChevronUp />}
				</Button>
			</StripHeader>
			<div
				id={panelId}
				hidden={!open}
				ref={scroller}
				role="log"
				aria-live="off"
				className="min-h-0 flex-1 overflow-y-auto px-4 py-2 font-mono text-[13px]"
				onScroll={(e) => {
					const el = e.currentTarget;
					pinned.current = el.scrollHeight - el.scrollTop - el.clientHeight < 24;
				}}
			>
				{view.activity.length === 0 ? (
					<p className="font-sans text-[13px] text-muted-foreground">No agent output yet. Run state remains visible on the work cards.</p>
				) : (
					view.activity.map((line, index) => {
						const meta = KIND_META[line.kind];
						const Icon = meta.icon;
						const wi = view.workItems[line.workItemId];
						return (
							<div key={`${index}:${line.ts}:${line.text}`} className="row-in flex items-baseline gap-2 py-0.5 leading-5">
								<span className="shrink-0 text-muted-foreground tabular-nums">{formatTime(line.ts)}</span>
								<button type="button" onClick={() => select(line.workItemId)} className="shrink-0 rounded px-1 font-semibold outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50">
									{line.workItemId}
								</button>
								{wi && <span className="max-w-[16rem] shrink-0 truncate text-muted-foreground">{agentModelFor(view, wi.item.id) ?? wi.item.title}</span>}
								<Icon className={cn("size-3 shrink-0 translate-y-0.5", meta.className)} aria-hidden />
								<span className="sr-only">{meta.label}: </span>
								<span className={cn("min-w-0 break-words", meta.className)}>{line.text}</span>
							</div>
						);
					})
				)}
			</div>
		</section>
	);
}

type Chain = { state: "checking" } | { state: "ok"; length: number } | { state: "broken"; seq: number };

function useChainVerdict(): Chain {
	const { view } = useConsole();
	const [verdict, setVerdict] = useState<Chain>({ state: "checking" });
	const ledger = view.ledger;
	useEffect(() => {
		let cancelled = false;
		const first = ledger[0];
		if (!first) {
			setVerdict({ state: "ok", length: 0 });
			return;
		}
		verifyChain(ledger, { seq: first.seq - 1, hash: first.prevHash }).then((result) => {
			if (cancelled) return;
			setVerdict(result.ok ? { state: "ok", length: result.length } : { state: "broken", seq: result.brokenAtSeq });
		});
		return () => {
			cancelled = true;
		};
	}, [ledger]);
	return verdict;
}

/** The append-only, hash-chained audit log, newest first. The badge re-derives every hash in the browser. */
function LedgerTail({ open, onToggle }: { open: boolean; onToggle(): void }) {
	const panelId = useId();
	const { view, select } = useConsole();
	const verdict = useChainVerdict();
	const lines = useMemo(() => [...view.ledger].reverse().slice(0, 60), [view.ledger]);

	return (
		<section aria-label="Audit log" className="flex min-h-0 min-w-0 flex-col">
			<StripHeader icon={ShieldCheck} title="Audit log">
				{verdict.state === "ok" && view.ledger.length > 0 && (
					<Badge
						tone="success"
						title="Every line's hash and its link to the previous line were re-derived in this browser, for the lines this console holds. It is not a check of the whole server-side audit log."
						data-testid="chain-verified"
					>
						<ShieldCheck aria-hidden /> verified in this browser · {verdict.length} lines in view
					</Badge>
				)}
				{verdict.state === "broken" && (
					<Badge tone="danger" data-testid="chain-broken">
						<ShieldX aria-hidden /> audit log broken at #{verdict.seq}
					</Badge>
				)}
				{verdict.state === "checking" && <Badge tone="neutral">verifying</Badge>}
				<Button variant="ghost" size="icon-sm" aria-label={open ? "Hide audit details" : "Show audit details"} aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
					{open ? <ChevronDown /> : <ChevronUp />}
				</Button>
			</StripHeader>
			<ol id={panelId} hidden={!open} className="min-h-0 flex-1 overflow-y-auto px-4 py-1.5" aria-label="Audit log lines">
				{lines.length === 0 ? (
					<li className="py-1 text-[13px] text-muted-foreground">The audit log is empty. Every observation and effect will be added here, hash-chained.</li>
				) : (
					lines.map((entry) => {
						const summary = summarizeLedgerLine(entry);
						// One plain chip per line, for the most important code. The others stay in the tooltip.
						const reason = primaryReason(summary.reasonCodes) ?? (summary.noAction ? "NO_ACTION" : undefined);
						return (
							<li key={entry.seq} data-seq={entry.seq} data-type={entry.type} className="row-in flex items-center gap-2 py-[3px] text-[13px] leading-5">
								<span className="w-9 shrink-0 text-right font-mono text-muted-foreground tabular-nums">#{entry.seq}</span>
								<span className="shrink-0 text-muted-foreground tabular-nums">{formatTime(entry.ts)}</span>
								<span className="shrink-0 font-semibold" title={summary.hint}>
									{summary.label}
								</span>
								{summary.workItemId && (
									<button type="button" onClick={() => select(summary.workItemId)} className="shrink-0 rounded px-1 font-mono font-semibold outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50">
										{summary.workItemId}
									</button>
								)}
								<span className="min-w-0 truncate text-muted-foreground" title={summary.detail}>
									{summary.detail}
								</span>
								<span className="ml-auto flex shrink-0 items-center gap-2" title={[...summary.effectTypes, ...summary.reasonCodes].join(" · ")}>
									{reason && <ReasonChip plain code={reason} className="px-1.5 py-0" />}
									<span className="w-14 text-right font-mono text-[11px] text-muted-foreground" title={entry.hash}>
										{shortHash(entry.hash, 7)}
									</span>
								</span>
							</li>
						);
					})
				)}
			</ol>
		</section>
	);
}
