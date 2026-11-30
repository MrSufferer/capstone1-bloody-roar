import { afterEach, expect, it, vi } from "vitest";
import { uploadFile } from "../lib/upload";

afterEach(() => vi.unstubAllGlobals());

it.each([
  ["fix.patch", "application/octet-stream", "text/x-diff"],
  ["fix.diff", "", "text/x-diff"],
  ["src.zip", "application/x-zip-compressed", "application/zip"],
  ["photo.png", "image/png", "image/png"],
])("announces %s (%s) as %s", async (name, type, expected) => {
  const fetchMock = vi.fn(async (_url: string, init: RequestInit) => Response.json(
    init.method === "PUT" ? {} : { attachmentId: "a", uploadUrl: "/put", sha256: "s" },
  ));
  vi.stubGlobal("fetch", fetchMock);
  await uploadFile(new File(["x"], name, { type }), "DELIVERY", "issue");
  expect(JSON.parse(String(fetchMock.mock.calls[0]![1].body)).fileType).toBe(expected);
  expect(fetchMock.mock.calls[1]![1].headers).toEqual({ "content-type": expected });
});
