import React from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatRoom } from "../components/chat/chat-room";
import { useToastStore } from "../lib/toast";

const { request, session, listeners, emit } = vi.hoisted(() => ({
  request: vi.fn(),
  session: { user: { id: "dev", role: "DEVELOPER" }, status: "authenticated" },
  listeners: {} as Record<string, (...args: unknown[]) => void>,
  emit: vi.fn(),
}));
vi.mock("../lib/graphql-client", async (original) => ({ ...await original<object>(), graphqlRequest: request }));
vi.mock("../lib/store/use-auth-store", () => ({ useAuthStore: (selector: (state: typeof session) => unknown) => selector(session) }));
vi.mock("socket.io-client", () => ({
  io: () => ({
    connected: true,
    emit,
    on: (event: string, handler: (...args: unknown[]) => void) => { listeners[event] = handler; },
    disconnect: vi.fn(),
  }),
}));

const node = (id: string, content: string, pinnedById: string | null = null) => ({
  id, content, type: "TEXT", wasModified: false, conversationId: "conv", issueId: "issue", senderId: "client", replyToId: null, createdAt: `2026-12-05T10:0${id.slice(-1)}:00Z`,
  sender: { name: "Client", avatar: null }, attachments: [], pinnedById,
});

afterEach(() => { cleanup(); request.mockReset(); emit.mockReset(); });

type RoomOptions = { pinned?: unknown[]; canPin?: boolean; older?: unknown[]; failCanPin?: boolean; noCursor?: boolean };
const page = (nodes: unknown[], hasNextPage = false, cursor: string | null = "older") => ({ messages: { edges: nodes.map((n, index) => ({ cursor: String(index), node: n })), pageInfo: { hasNextPage, startCursor: hasNextPage ? cursor : null } } });

async function renderRoom(nodes: unknown[], props: { readOnly?: boolean } = {}, options: RoomOptions = {}) {
  request.mockImplementation(async (query: string, variables?: { after?: string | null }) => {
    if (options.failCanPin && query.includes("canPinMessages")) throw new Error("canPinMessages failed");
    if (query.includes("TaskMessages")) return variables?.after === "older" ? page(options.older ?? []) : page(nodes, Boolean(options.older), options.noCursor ? null : "older");
    if (query.includes("CanPinMessages")) return { canPinMessages: options.canPin ?? true };
    if (query.includes("PinnedMessages")) return { canPinMessages: options.canPin ?? true, pinnedMessages: options.pinned ?? nodes.filter((n) => (n as { pinnedById: string | null }).pinnedById) };
    if (query.includes("unpinMessage")) return { unpinMessage: { pinnedById: null } };
    if (query.includes("pinMessage")) return { pinMessage: { pinnedById: "dev" } };
    return {};
  });
  emit.mockImplementation((event: string, ...args: unknown[]) => {
    const callback = args.at(-1);
    if (event === "conversation:join" && typeof callback === "function") callback();
  });
  await act(async () => { render(<ChatRoom issueId="issue" conversationId="conv" kind="ISSUE_WORK" {...props} />); });
  await act(async () => { listeners.connect?.(); });
}

const article = async (text: string) => (await screen.findByText(text)).closest("article") as HTMLElement;
const live = (id: string, content: string, extra: Record<string, unknown> = {}) => act(() => listeners["message:modified"]!({
  id, content, type: "TEXT", senderId: "client", senderName: "Client", issueId: "issue", conversationId: "conv", wasModified: false, createdAt: `2026-12-05T10:0${id.slice(-1)}:00Z`, ...extra,
}));

describe("pinned chat messages (US-173)", () => {
  it("pins a message and lists it in the pinned bar", async () => {
    await renderRoom([node("m1", "Deadline moves to Friday")]);
    expect(screen.queryByRole("button", { name: /Pinned/ })).toBeNull();
    await act(async () => { fireEvent.click(within(await article("Deadline moves to Friday")).getByRole("button", { name: "Pin" })); });
    expect(request.mock.calls.some(([query]) => String(query).includes("pinMessage"))).toBe(true);
    live("m1", "Deadline moves to Friday", { pinnedById: "dev" });
    expect(screen.getByRole("button", { name: /Pinned \(1\)/ })).toBeInTheDocument();
  });

  it("unpins a pinned message", async () => {
    await renderRoom([node("m1", "Deadline moves to Friday", "client")]);
    await act(async () => { fireEvent.click(within(await article("Deadline moves to Friday")).getByRole("button", { name: "Unpin" })); });
    live("m1", "Deadline moves to Friday");
    expect(screen.queryByRole("button", { name: /Pinned/ })).toBeNull();
  });

  it("scrolls to a pinned message from the bar", async () => {
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    await renderRoom([node("m1", "Accept with screenshots only", "client")]);
    fireEvent.click(screen.getByRole("button", { name: /Pinned \(1\)/ }));
    fireEvent.click(screen.getByRole("button", { name: /Accept with screenshots only/ }));
    expect(scroll).toHaveBeenCalled();
  });

  it("updates the bar when the other side pins live", async () => {
    await renderRoom([node("m1", "Two more days")]);
    act(() => listeners["message:modified"]!({ id: "m1", content: "Two more days", type: "TEXT", senderId: "client", senderName: "Client", issueId: "issue", conversationId: "conv", wasModified: false, pinnedById: "client", createdAt: "2026-12-05T10:01:00Z" }));
    expect(screen.getByRole("button", { name: /Pinned \(1\)/ })).toBeInTheDocument();
  });

  it("shows pins but no pin buttons in a read-only room", async () => {
    await renderRoom([node("m1", "Deadline moves to Friday", "client")], { readOnly: true });
    expect(within(await article("Deadline moves to Friday")).queryByRole("button", { name: /Pin|Unpin/ })).toBeNull();
    expect(screen.getByRole("button", { name: /Pinned \(1\)/ })).toBeInTheDocument();
  });

  it("lists pins older than the loaded history page", async () => {
    await renderRoom([node("m9", "Latest note")], {}, { pinned: [node("m1", "Old agreement", "client")] });
    fireEvent.click(await screen.findByRole("button", { name: /Pinned \(1\)/ }));
    expect(screen.getByRole("button", { name: /Old agreement/ })).toBeInTheDocument();
    live("m1", "Old agreement");
    expect(screen.queryByRole("button", { name: /Pinned/ })).toBeNull();
  });

  it("keeps the later live state when a pin response arrives late", async () => {
    await renderRoom([node("m1", "Two more days")]);
    let respond: (value: unknown) => void = () => undefined;
    request.mockImplementationOnce(() => new Promise((resolve) => { respond = resolve; }));
    fireEvent.click(within(await article("Two more days")).getByRole("button", { name: "Pin" }));
    live("m1", "Two more days", { pinnedById: "dev" });
    live("m1", "Two more days");
    await act(async () => { respond({ pinMessage: { pinnedById: "dev" } }); });
    expect(screen.queryByRole("button", { name: /Pinned/ })).toBeNull();
  });

  it("hides the pin button on a deleted message", async () => {
    await renderRoom([node("m1", "Wrong file")]);
    live("m1", "", { isDeleted: true });
    expect(within(document.getElementById("message-m1")!).queryByRole("button", { name: /Pin/ })).toBeNull();
  });

  it("reloads messages after a reconnect so pins missed offline are dropped", async () => {
    await renderRoom([node("m1", "Old deal", "client")], {}, { pinned: [node("m1", "Old deal", "client")] });
    expect(screen.getByRole("button", { name: /Pinned \(1\)/ })).toBeInTheDocument();
    request.mockImplementation(async (query: string) => query.includes("TaskMessages") ? page([node("m1", "Old deal")]) : query.includes("PinnedMessages") ? { canPinMessages: true, pinnedMessages: [] } : {});
    await act(async () => { listeners.disconnect?.(); listeners.connect?.(); });
    expect(screen.queryByRole("button", { name: /Pinned/ })).toBeNull();
  });

  it("loads older history to reach an old pinned message", async () => {
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    await renderRoom([node("m9", "Latest note")], {}, { pinned: [node("m1", "Old agreement", "client")], older: [node("m1", "Old agreement", "client")] });
    fireEvent.click(await screen.findByRole("button", { name: /Pinned \(1\)/ }));
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: /Old agreement/ })); });
    expect(request.mock.calls.some(([query, variables]) => String(query).includes("TaskMessages") && (variables as { after?: string })?.after === "older")).toBe(true);
    expect(document.getElementById("message-m1")).not.toBeNull();
    expect(scroll).toHaveBeenCalled();
  });

  it("hides pin buttons when the server says pins are closed", async () => {
    await renderRoom([node("m1", "Evidence for the dispute", "client")], {}, { canPin: false, pinned: [node("m1", "Evidence for the dispute", "client")] });
    expect(within(await article("Evidence for the dispute")).queryByRole("button", { name: /Pin|Unpin/ })).toBeNull();
    expect(screen.getByRole("button", { name: /Pinned \(1\)/ })).toBeInTheDocument();
  });

  it("names a pinned attachment-only message by its file", async () => {
    const file = { ...node("m1", "", "client"), type: "FILE", attachments: [{ id: "a1", fileName: "invoice.pdf", fileUrl: "/files/a1", fileSize: 10, fileMime: "application/pdf" }] };
    await renderRoom([file], {}, { pinned: [file] });
    fireEvent.click(await screen.findByRole("button", { name: /Pinned \(1\)/ }));
    expect(screen.getByRole("button", { name: "invoice.pdf" })).toBeInTheDocument();
  });

  it("names a pinned secret without revealing it", async () => {
    const secret = { ...node("m1", "", "client"), type: "SECRET" };
    await renderRoom([secret], {}, { pinned: [secret] });
    fireEvent.click(await screen.findByRole("button", { name: /Pinned \(1\)/ }));
    expect(screen.getByRole("button", { name: "Secret" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Attachment" })).toBeNull();
  });
});

describe("pin follow-ups (US-193)", () => {
  const old = () => node("m1", "Old agreement", "client");
  const olderCalls = () => request.mock.calls.filter(([, variables]) => (variables as { after?: string } | undefined)?.after === "older").length;
  const openPin = async (name: RegExp) => {
    if (!screen.queryByRole("button", { name })) fireEvent.click(await screen.findByRole("button", { name: /Pinned \(1\)/ }));
    await act(async () => { fireEvent.click(screen.getByRole("button", { name })); });
  };
  const reconnect = () => act(async () => { listeners.disconnect?.(); listeners.connect?.(); });

  it("keeps loaded older history after a reconnect", async () => {
    Element.prototype.scrollIntoView = vi.fn();
    await renderRoom([node("m9", "Latest note")], {}, { pinned: [old()], older: [old()] });
    await openPin(/Old agreement/);
    expect(document.getElementById("message-m1")).not.toBeNull();
    await reconnect();
    expect(document.getElementById("message-m1")).not.toBeNull();
  });

  it("still jumps to an old pin when a reconnect lands mid-load", async () => {
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    await renderRoom([node("m9", "Latest note")], {}, { pinned: [old()], older: [old()] });
    const base = request.getMockImplementation()!;
    let respond: (value: unknown) => void = () => undefined;
    request.mockImplementation((query: string, variables?: { after?: string | null }) => variables?.after === "older" ? new Promise((resolve) => { respond = resolve; }) : base(query, variables));
    await openPin(/Old agreement/);
    await reconnect();
    await act(async () => { respond(page([old()])); });
    expect(scroll).toHaveBeenCalled();
  });

  it("keeps a live unpin that lands while messages and pins reload", async () => {
    await renderRoom([node("m1", "Old deal", "client")], {}, { pinned: [node("m1", "Old deal", "client")] });
    const base = request.getMockImplementation()!;
    const pending: Array<() => void> = [];
    request.mockImplementation((query: string, variables?: unknown) => new Promise((resolve) => { pending.push(() => resolve(base(query, variables))); }));
    await reconnect();
    live("m1", "Old deal");
    await act(async () => { pending.splice(0).forEach((release) => release()); });
    expect(screen.queryByRole("button", { name: /Pinned/ })).toBeNull();
  });

  it("applies the pin result when the live broadcast never comes", async () => {
    await renderRoom([node("m1", "Two more days")]);
    await act(async () => { fireEvent.click(within(await article("Two more days")).getByRole("button", { name: "Pin" })); });
    expect(within(await article("Two more days")).getByRole("button", { name: "Unpin" })).toBeInTheDocument();
  });

  it("stops jumping when older history fails and retries on the next click", async () => {
    await renderRoom([node("m9", "Latest note")], {}, { pinned: [old()], older: [old()] });
    const base = request.getMockImplementation()!;
    request.mockImplementation(async (query: string, variables?: { after?: string | null }) => {
      if (variables?.after === "older") throw new Error("Network down");
      return base(query, variables);
    });
    await openPin(/Old agreement/);
    expect(olderCalls()).toBe(1);
    await openPin(/Old agreement/);
    expect(olderCalls()).toBe(2);
  });

  it("gives up on a jump when there is no cursor for older history", async () => {
    useToastStore.setState({ items: [] });
    await renderRoom([node("m9", "Latest note")], {}, { pinned: [old()], older: [old()], noCursor: true });
    await openPin(/Old agreement/);
    expect(useToastStore.getState().items.map((item) => item.message)).toContain("Could not find that pinned message in the history.");
  });

  it("still lists pins when the pin permission check fails", async () => {
    await renderRoom([node("m9", "Latest note")], {}, { pinned: [old()], failCanPin: true });
    expect(await screen.findByRole("button", { name: /Pinned \(1\)/ })).toBeInTheDocument();
  });

  const hold = () => {
    const base = request.getMockImplementation()!;
    const pending: Array<() => void> = [];
    request.mockImplementation((query: string, variables?: unknown) => query.includes("mutation") ? base(query, variables) : new Promise((resolve) => { pending.push(() => resolve(base(query, variables))); }));
    return () => act(async () => { pending.splice(0).forEach((release) => release()); });
  };
  const serve = (latest: unknown[], pinned: unknown[], older: unknown[]) => request.mockImplementation(async (query: string, variables?: { after?: string | null }) => {
    if (query.includes("TaskMessages")) return variables?.after === "older" ? page(older) : page(latest, true);
    if (query.includes("CanPinMessages")) return { canPinMessages: true };
    if (query.includes("PinnedMessages")) return { pinnedMessages: pinned };
    return {};
  });

  it("drops an old pin that was unpinned while offline", async () => {
    Element.prototype.scrollIntoView = vi.fn();
    await renderRoom([node("m9", "Latest note")], {}, { pinned: [old()], older: [old()] });
    await openPin(/Old agreement/);
    serve([node("m9", "Latest note")], [], [node("m1", "Old agreement")]);
    await reconnect();
    expect(screen.queryByRole("button", { name: /Pinned/ })).toBeNull();
    expect(within(await article("Old agreement")).getByRole("button", { name: "Pin" })).toBeInTheDocument();
  });

  it("shows an old message pinned while offline", async () => {
    await renderRoom([node("m9", "Latest note")], {}, { older: [node("m1", "Old agreement")] });
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: /Load earlier messages/ })); });
    expect(screen.queryByRole("button", { name: /Pinned/ })).toBeNull();
    serve([node("m9", "Latest note")], [old()], [old()]);
    await reconnect();
    expect(screen.getByRole("button", { name: /Pinned \(1\)/ })).toBeInTheDocument();
    expect(within(await article("Old agreement")).getByRole("button", { name: "Unpin" })).toBeInTheDocument();
  });

  it("keeps a pin made while a reload is in flight and the broadcast never comes", async () => {
    await renderRoom([node("m1", "Two more days")]);
    const release = hold();
    await reconnect();
    await act(async () => { fireEvent.click(within(await article("Two more days")).getByRole("button", { name: "Pin" })); });
    await release();
    expect(screen.getByRole("button", { name: /Pinned \(1\)/ })).toBeInTheDocument();
    expect(within(await article("Two more days")).getByRole("button", { name: "Unpin" })).toBeInTheDocument();
  });

  it("keeps an unpin made while a reload is in flight and the broadcast never comes", async () => {
    await renderRoom([node("m1", "Two more days", "client")]);
    const release = hold();
    await reconnect();
    await act(async () => { fireEvent.click(within(await article("Two more days")).getByRole("button", { name: "Unpin" })); });
    await release();
    expect(screen.queryByRole("button", { name: /Pinned/ })).toBeNull();
    expect(within(await article("Two more days")).getByRole("button", { name: "Pin" })).toBeInTheDocument();
  });

  it("fills every message missed offline when more than a page arrived", async () => {
    const seq = (index: number) => ({ ...node("x", `Line ${index}`), id: `n${String(index).padStart(3, "0")}`, createdAt: new Date(Date.UTC(2026, 11, 5, 10, index)).toISOString() });
    const serveRange = (count: number) => request.mockImplementation(async (query: string, variables?: { after?: string | null }) => {
      if (!query.includes("TaskMessages")) return query.includes("CanPinMessages") ? { canPinMessages: true } : query.includes("PinnedMessages") ? { pinnedMessages: [] } : {};
      const end = variables?.after ? Number(variables.after) : count, start = Math.max(0, end - 50);
      const nodes = Array.from({ length: end - start }, (_, offset) => seq(start + offset + 1));
      return { messages: { edges: nodes.map((n) => ({ cursor: n.id, node: n })), pageInfo: { hasNextPage: start > 0, startCursor: start > 0 ? String(start) : null } } };
    });
    await renderRoom([]);
    serveRange(30);
    await act(async () => { listeners.disconnect?.(); });
    cleanup();
    await act(async () => { render(<ChatRoom issueId="issue" conversationId="conv" kind="ISSUE_WORK" />); });
    await act(async () => { listeners.connect?.(); });
    expect(document.querySelectorAll("[id^='message-n']")).toHaveLength(30);
    serveRange(110);
    await reconnect();
    const ids = [...document.querySelectorAll("[id^='message-n']")].map((element) => element.id);
    expect(ids).toHaveLength(110);
    expect(new Set(ids).size).toBe(110);
  });
});
