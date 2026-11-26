import { expect, test } from "bun:test";
import { prisma } from "@bloody-roar/database";
import { completeAI, type AIMessage } from "@bloody-roar/shared/ai/model-router";
import { runTestGeneration } from "../src/jobs/testgen";
import { fixtureCompletion, testgenFixture } from "./testgen-fixture";

for (const mode of ["done", "needs info", "repair", "cancel"] as const) {
  test.skipIf(!process.env.TEST_DATABASE_URL || !process.env.DOCKER_TESTS)(`verifies test generation with PostgreSQL, Docker and fake fetch (${mode})`, async () => {
    const fixture = await testgenFixture(mode === "needs info" ? "1.8" : "2");
    const calls: AIMessage[][] = [];
    const key = process.env.DEEPSEEK_API_KEY;
    const custom = process.env.AI_BASE_URL;
    process.env.DEEPSEEK_API_KEY = "test-provider-key";
    delete process.env.AI_BASE_URL;
    try {
      await runTestGeneration(fixture.ctx, (input, deps) => completeAI(input, { ...deps, fetcher: async (_url, init) => {
        calls.push(JSON.parse(String(init?.body)).messages);
        if (mode === "cancel") {
          await prisma.issue.update({ where: { id: fixture.issue.id }, data: { briefHash: "changed during generation" } });
        }
        return Response.json({ choices: [{ message: { content: fixtureCompletion(mode === "needs info" ? "1.8" : "2", mode === "repair" && calls.length === 1 ? "../src/missing" : "../src/fee") } }], usage: { prompt_tokens: 44, prompt_cache_hit_tokens: calls.length > 1 ? 32 : 0, completion_tokens: 32 } });
      } }));
      const result = await prisma.testGenRun.findUniqueOrThrow({ where: { id: fixture.run.id } });
      const cases = await prisma.testCase.findMany({ where: { issueId: fixture.issue.id } });
      const status = mode === "cancel" ? "CANCELLED" : mode === "needs info" ? "NEEDS_INFO" : "DONE";
      expect(result.status, result.error ?? "").toBe(status);
      if (status === "DONE") {
        expect(cases).toHaveLength(1);
        expect(cases[0]).toMatchObject({ baseFailureKind: "ASSERTION", criterionRef: "EX-1", validation: { evidence: "2", rerun: "stable" } });
        expect(cases[0]?.testCode).toContain(`[TC:${cases[0]?.id}]`);
      } else {
        expect(cases).toHaveLength(0);
      }
      if (mode === "needs info") expect(result.needsInfo).toEqual([{ exampleId: "EX-1", received: "2", clientActual: "1.8" }]);
      if (mode === "repair") {
        expect(result.calls).toBe(2);
        expect(result.cacheHitTokens).toBe(32);
        expect(calls[1]?.slice(0, 3)).toEqual(calls[0]?.slice(0, 3));
      }
    } finally {
      if (key === undefined) delete process.env.DEEPSEEK_API_KEY;
      else process.env.DEEPSEEK_API_KEY = key;
      if (custom !== undefined) process.env.AI_BASE_URL = custom;
      await fixture.cleanup();
    }
  }, 300_000);
}
