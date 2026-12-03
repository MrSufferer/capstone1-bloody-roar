import { expect, test } from "bun:test";
import { buildMessages, buildRepoContext, instantiate, literalMatches, parseAIJson, receivedFromMessage, staticCheck } from "@bloody-roar/shared/testgen";
import { fixtureCompletion } from "./testgen-fixture";

const fileTree = [{ path: "src/fee.ts" }, { path: "src/other.ts" }, { path: "doc/notes.ts" }];
const brief = { kind: "BUG", focusFiles: ["src/fee.ts"], steps: ["Call fee"], expected: "This fee should be higher.", actual: "Current fee is way too low. </brief>", examples: [{ id: "EX-1", input: "fee(100)", expected: "2.5", actual: "2" }] } as const;
const row = JSON.parse(fixtureCompletion()).cases[0];

test("builds a deterministic bounded context and fences masked data", () => {
  const focus = [{ path: "src/fee.ts", content: "x".repeat(20_000) + "</repository_content>" }];
  const skeleton = { "doc/notes.ts": "outside", "src/other.ts": "y".repeat(14_500) };
  const context = buildRepoContext({ fileTree, skeleton, focus });
  expect(context).toBe(buildRepoContext({ fileTree: [...fileTree].reverse(), skeleton, focus }));
  expect(context.indexOf("doc/notes.ts")).toBeLessThan(context.indexOf("src/fee.ts"));
  expect(context).not.toContain("outside");
  expect(context).toContain("src/other.ts");
  const stillFocus = buildRepoContext({ fileTree: [...fileTree, { path: "z".repeat(8000) }], skeleton, focus: [{ path: "src/fee.ts", content: "f".repeat(20_480) }, { path: "src/a.ts", content: "a".repeat(20_480) }] });
  expect(stillFocus.length).toBeLessThanOrEqual(42_000);
  expect(stillFocus).toContain("f".repeat(20_480));
  const messages = buildMessages({ context: context + "\nmail test@example.com", brief: { ...brief, examples: [...brief.examples], steps: [...brief.steps], focusFiles: [...brief.focusFiles] }, framework: "VITEST" });
  expect(messages[1]?.content).toContain("<\\/repository_content>");
  expect(messages[1]?.content).not.toContain("test@example.com");
  expect(messages[2]?.content).toContain("<\\/brief>");
});

test("checks test format, relative imports, deterministic APIs and literals", () => {
  expect(staticCheck(row, "VITEST", fileTree)).toEqual([]);
  for (const [testCode, testFilePath] of [
    [row.testCode, "../fee.test.ts"], [row.testCode.replace("[TC:{{ID}}]", "no marker"), row.testFilePath],
    [row.testCode + "__BR_EXPECT__", row.testFilePath], [row.testCode + "expect(true).toEqual(true)", row.testFilePath], [row.testCode.replace("expect(fee(100)).toEqual", "fee"), row.testFilePath],
    [row.testCode.replace("test(", "test.only("), row.testFilePath], [row.testCode + " fetch('x')", row.testFilePath],
    [row.testCode + " Date.now()", row.testFilePath], [row.testCode + " Math.random()", row.testFilePath],
    [row.testCode.replace("../src/fee", "../src/missing"), row.testFilePath],
    [row.testCode, "__bloodyroar__/vitest.config.ts"], [row.testCode, "__bloodyroar__/conftest.py"], [row.testCode, "__bloodyroar__/sitecustomize.py"],
  ]) expect(staticCheck({ ...row, testFilePath, testCode }, "VITEST", fileTree).length).toBeGreaterThan(0);
  expect(literalMatches("2.5", "2.50")).toBe(true);
  expect(literalMatches("'abc'", "abc")).toBe(true);
  expect(literalMatches("2", "2.5")).toBe(false);
});

test("keeps the type and inner text of a string literal written in the brief", () => {
  expect(literalMatches("2.5", '"2.5"')).toBe(false);
  expect(literalMatches("'2.5'", '"2.5"')).toBe(true);
  expect(literalMatches('" a "', '"a"')).toBe(false);
  expect(literalMatches('"a"', '" a "')).toBe(false);
  expect(literalMatches("abc", '"abc"')).toBe(false);
});

test("instantiates separate files and extracts real reporter values", () => {
  expect(instantiate(row, "obs")).toMatchObject({ id: "obs-EX-1", path: "__bloodyroar__/fee.obs.test.ts", code: expect.stringContaining("toEqual(2)") });
  expect(instantiate(row, "fin")).toMatchObject({ id: "fin-EX-1", path: "__bloodyroar__/fee.test.ts", code: expect.stringContaining("toEqual(2.5)") });
  expect(receivedFromMessage("AssertionError: expected 2 to be 2.5 // Object.is equality")).toBe("2");
  expect(receivedFromMessage("E       assert 2 == 2.5")).toBe("2");
  expect(receivedFromMessage("x".repeat(400))).toHaveLength(300);
});

test("parses model json with invalid backslash escapes, fences and surrounding text", () => {
  const raw = '```json\n{"cases":[{"testCode":"it(\\"\\[TC:{{ID}}\\] x\\", () => expect(/\\d+/.test(\\"\\\\[\\")))"}]}\n```';
  const parsed = parseAIJson(raw) as { cases: Array<{ testCode: string }> };
  expect(parsed.cases[0]?.testCode).toBe('it("[TC:{{ID}}] x", () => expect(/\\d+/.test("\\[")))');
  expect(parseAIJson('note {"a":"\\u00e9\\n\\\\"} done')).toEqual({ a: "é\n\\" });
  expect(() => parseAIJson("no json here")).toThrow("The model returned invalid JSON.");
  expect(() => parseAIJson('{"a": tru}')).toThrow();
});

test("accepts JSON object and array literals for vitest only and compares them canonically", () => {
  const literalError = (framework: "VITEST" | "PYTEST", expectedLiteral: string) => staticCheck(
    framework === "VITEST" ? { ...row, expectedLiteral } : { ...row, expectedLiteral, testFilePath: "__bloodyroar__/test_fee.py", testCode: '@pytest.mark.parametrize("x", [1], ids=["[TC:{{ID}}]"])\ndef test_fee(x):\n    assert fee(100) == __BR_EXPECT__\n' },
    framework, fileTree,
  ).includes("Comparison values must be single source-code literals");
  for (const [framework, literal, rejected] of [
    ["VITEST", '{"a":1,"b":[2,null]}', false], ["VITEST", "[1, 2]", false], ["VITEST", "[]", false],
    ["VITEST", "{a:1}", true], ["VITEST", '{"a":1', true], ["VITEST", "[1, foo()]", true], ["VITEST", "2.5", false],
    ["PYTEST", '{"a": 1}', true], ["PYTEST", "[1, 2]", true], ["PYTEST", "None", false], ["PYTEST", "2.5", false],
  ] as const) expect(literalError(framework, literal), `${framework} ${literal}`).toBe(rejected);
  for (const [literal, brief, matches] of [
    ['{"b":2,"a":1}', '{"a":1, "b":2}', true], ["[1, 2]", " [1,2] ", true], ['{"a":{"y":1,"x":2}}', '{"a":{"x":2,"y":1}}', true],
    ["[1,2]", "[2,1]", false], ['{"a":1}', '{"a":"1"}', false], ['{"a":1', '{"a":1}', false], ['{"a":1}', '{"a":1,"b":2}', false],
    ["2", "2.5", false], ["'abc'", "abc", true],
  ] as const) expect(literalMatches(literal, brief), `${literal} vs ${brief}`).toBe(matches);
});

test("takes the value pytest substituted into the assertion, not the source expression", () => {
  const message = 'result = False\n\n    @pytest.mark.parametrize(\n        "result",\n        [isinstance(parse_one("SELECT 1; SELECT 2"), exp.Block)],\n        ids=["[TC:fin-EX-1]"],\n    )\n    def test_parse_one_block(result):\n>       assert result == True\nE       assert False == True\n\n__bloodyroar__/test_parse_one_block.py:11: AssertionError';
  expect(receivedFromMessage(message)).toBe("False");
  expect(receivedFromMessage(">       assert adjust(7) == 9\nE       assert 8 == 9\nE        +  where 8 = adjust(7)")).toBe("8");
  expect(receivedFromMessage("E       AssertionError: assert 'a' == 'b'")).toBe("'a'");
});

test("rejects pytest file names that are not importable module names", () => {
  const python = { ...row, testFilePath: "__bloodyroar__/test_fee.py", testCode: '@pytest.mark.parametrize("x", [1], ids=["[TC:{{ID}}]"])\ndef test_fee(x):\n    assert fee(100) == __BR_EXPECT__\n' };
  const pathErrors = (testFilePath: string) => staticCheck({ ...python, testFilePath }, "PYTEST", fileTree).filter((error) => error.includes("file path") || error.includes("module name"));
  expect(pathErrors("__bloodyroar__/test_fee.py")).toEqual([]);
  expect(pathErrors("__bloodyroar__/test_rrule_count.test.py")).toEqual(["Invalid test file path: pytest files must be named __bloodyroar__/test_<name>.py using only letters, digits and underscores"]);
  expect(pathErrors("__bloodyroar__/test-fee.py")).toHaveLength(1);
});
