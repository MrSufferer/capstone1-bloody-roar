import { describe, expect, it } from "vitest";
import { BugBrief, briefHash, checkBrief } from "@bloody-roar/shared/testgen";

const draft = {
  kind: "BUG",
  actual: "The fee returned is too low.",
  expected: "The fee should be two and a half.",
  steps: ["Call fee(100)"],
  examples: [{ id: "EX-1", input: "fee(100)", expected: "2.5", actual: "2" }],
  focusFiles: ["src/fee.ts"],
} as const;

describe("bug brief", () => {
  it("normalizes strings and rejects invalid and duplicate examples", () => {
    const parsed = BugBrief.parse({ ...draft, actual: ` ${draft.actual} ` });
    expect(parsed.actual).toBe(draft.actual);
    expect(BugBrief.safeParse({ ...draft, examples: [] }).success).toBe(false);
    expect(BugBrief.safeParse({ ...draft, examples: [draft.examples[0], draft.examples[0]] }).success).toBe(false);
    expect(BugBrief.safeParse({ ...draft, extra: true }).success).toBe(false);
    expect(briefHash(parsed)).toBe(briefHash(BugBrief.parse({ ...draft, focusFiles: [...draft.focusFiles] })));
    expect(briefHash(parsed)).not.toBe(briefHash(BugBrief.parse({ ...draft, logs: "new log" })));
  });

  it("rejects missing focus paths and warns about missing names when a skeleton exists", () => {
    const parsed = BugBrief.parse({ ...draft, focusFiles: ["src/missing.ts"] });
    const fileTree = [{ path: "src/math.ts", size: 30 }];
    expect(checkBrief(parsed, { fileTree, skeleton: {} })).toEqual({
      errors: [expect.stringContaining("src/missing.ts")],
      warnings: ["Could not find `fee` in the source. Check the name?"],
    });
    expect(checkBrief(parsed, { fileTree, skeleton: null }).warnings).toEqual([]);
    expect(checkBrief(parsed, { fileTree, skeleton: { "src/math.ts": "function fee(a)" } }).warnings).toEqual([]);
  });
});
