import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { BugBriefForm } from "../components/issues/bug-brief-form";
import { graphqlRequest } from "../lib/graphql-client";

vi.mock("../lib/graphql-client", () => ({ graphqlRequest: vi.fn() }));

it("requires examples and displays warnings returned by the server", async () => {
  vi.mocked(graphqlRequest).mockResolvedValueOnce({ issueBrief: null }).mockResolvedValueOnce({
    saveIssueBrief: { errors: [], warnings: ["Check the name?"], briefHash: "hash" },
  });
  render(<BugBriefForm issueId="issue" fileTree={[{ path: "src/cart.ts" }]} />);
  const save = await screen.findByRole("button", { name: "Save brief" });
  expect(save).toBeDisabled();
  fireEvent.change(screen.getByLabelText("Current behavior"), { target: { value: "The current fee is too low." } });
  fireEvent.change(screen.getByLabelText("Expected behavior"), { target: { value: "The fee should be two and a half." } });
  fireEvent.change(screen.getByLabelText("Step 1"), { target: { value: "Call fee(100)" } });
  fireEvent.click(screen.getByRole("button", { name: "Add example" }));
  fireEvent.change(screen.getByLabelText("EX-1 Input"), { target: { value: "fee(100)" } });
  fireEvent.change(screen.getByLabelText("EX-1 Expected result"), { target: { value: "2.5" } });
  fireEvent.change(screen.getByLabelText("EX-1 Actual result"), { target: { value: "2" } });
  fireEvent.change(screen.getByLabelText("Add a source file"), { target: { value: "src/cart.ts" } });
  expect(save).toBeEnabled();
  fireEvent.click(save);
  expect(await screen.findByText("Check the name?")).toBeVisible();
});
