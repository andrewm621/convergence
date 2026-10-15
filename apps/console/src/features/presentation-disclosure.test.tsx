import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import type { MockClient } from "@/mock/client";
import { useConsole } from "@/state/console-context";
import { renderWithMock } from "@/test/render";
import { BottomStrip } from "./bottom-strip";
import { MockControls } from "./mock-controls";

function ReplayHarness() {
	const { client } = useConsole();
	return <><input aria-label="Draft setting" /><MockControls mock={client as MockClient} initiallyVisible={false} /></>;
}

describe("supporting evidence disclosure", () => {
	it("keeps the summaries visible while letting each evidence panel expand independently by keyboard", async () => {
		const user = userEvent.setup();
		await renderWithMock(<BottomStrip />, { beats: 4 });
		expect(screen.getByRole("region", { name: "Agents at work" })).toBeVisible();
		expect(screen.getByRole("region", { name: "Audit log" })).toBeVisible();
		expect(screen.queryByRole("log")).toBeNull();
		expect(screen.queryByRole("list", { name: "Audit log lines" })).toBeNull();
		await waitFor(() => expect(screen.getByTestId("chain-verified")).toBeVisible());

		const output = screen.getByRole("button", { name: "Show agent output" });
		output.focus();
		await user.keyboard("{Enter}");
		expect(output).toHaveAttribute("aria-expanded", "true");
		expect(screen.getByRole("log")).toBeVisible();
		expect(screen.queryByRole("list", { name: "Audit log lines" })).toBeNull();
		await user.click(screen.getByRole("button", { name: "Show audit details" }));
		expect(screen.getByRole("list", { name: "Audit log lines" })).toBeVisible();
		await user.click(screen.getByRole("button", { name: "Hide agent output" }));
		expect(screen.queryByRole("log")).toBeNull();
		expect(screen.getByRole("list", { name: "Audit log lines" })).toBeVisible();
	});

	it("shows an honest waiting message before any output arrives", async () => {
		const user = userEvent.setup();
		await renderWithMock(<BottomStrip />);
		await user.click(screen.getByRole("button", { name: "Show agent output" }));
		expect(screen.getByRole("log")).toHaveTextContent("No agent output yet. Run state remains visible on the work cards.");
	});

	it("offers a visible way to restore hidden replay controls without capturing typing shortcuts", async () => {
		const user = userEvent.setup();
		await renderWithMock(<ReplayHarness />);
		expect(screen.queryByTestId("mock-controls")).toBeNull();
		await user.type(screen.getByRole("textbox", { name: "Draft setting" }), "h");
		expect(screen.queryByTestId("mock-controls")).toBeNull();
		await user.click(screen.getByRole("button", { name: "Show replay controls" }));
		expect(screen.getByTestId("mock-controls")).toBeVisible();
		await user.click(screen.getByRole("button", { name: "Hide controls (h)" }));
		expect(screen.queryByTestId("mock-controls")).toBeNull();
		expect(screen.getByRole("button", { name: "Show replay controls" })).toBeVisible();
	});
});
