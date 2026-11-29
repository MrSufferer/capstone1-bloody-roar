// @vitest-environment node
import { randomBytes } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma, type User } from "@bloody-roar/database";
import { assertTestDatabase } from "@bloody-roar/database/test-guard";
import { execute, loadSchema } from "./graphql-execute";

const submit = `mutation($url: String!) {
  submitCredential(kind: CERTIFICATION, title: "Cloud Developer", issuer: "Example Academy", evidenceUrl: $url) { id status }
}`;
const review = `mutation($id: ID!, $decision: CredentialStatus!) {
  reviewCredential(id: $id, decision: $decision) { id status }
}`;
const profile = `query($id: ID!, $private: Boolean!) {
  user(id: $id) { reputationScore credentials(includeUnverified: $private) { title evidenceUrl status } }
}`;

describe.skipIf(!process.env.TEST_DATABASE_URL)("verified credentials and reputation", () => {
  const users: User[] = [];
  let owner: User, admin: User, client: User;
  let issueId: string | undefined, tokenId: string | undefined;
  const hex = () => `0x${randomBytes(20).toString("hex")}`;
  const as = (user: User | null, query: string, vars: Record<string, unknown>) => execute(query, { user, db: prisma }, vars);
  const createUser = async (role: User["role"]) => {
    const user = await prisma.user.create({ data: { walletAddress: hex(), role } });
    users.push(user);
    return user;
  };

  beforeAll(async () => {
    assertTestDatabase(process.env.TEST_DATABASE_URL);
    await loadSchema();
    owner = await createUser("DEVELOPER");
    admin = await createUser("ADMIN");
    client = await createUser("CLIENT");
    tokenId = (await prisma.token.create({ data: { name: "Credential Test", symbol: "CRED", address: hex(), decimals: 6, chainId: 31337 } })).id;
    issueId = (await prisma.issue.create({ data: {
      title: "Credential test", description: "Completed bounty", category: "BUG_FIX", status: "COMPLETED",
      outcome: "RELEASE", clientId: client.id, developerId: owner.id, tokenId, bountyAmount: "100",
    } })).id;
  }, 60_000);

  afterAll(async () => {
    if (issueId) await prisma.issue.delete({ where: { id: issueId } });
    if (tokenId) await prisma.token.delete({ where: { id: tokenId } });
    await prisma.user.deleteMany({ where: { id: { in: users.map(({ id }) => id) } } });
    await prisma.$disconnect();
  }, 60_000);

  it("applies a capped bonus only to approved credentials and removes it on revocation", async () => {
    const publicProfile = async () => (await as(null, profile, { id: owner.id, private: true })).data?.user;
    const evidenceUrl = (n: number) => `https://issuer.example/verify/${n}`;
    expect((await as(owner, submit, { url: "javascript:alert(1)" })).errors?.[0]?.extensions?.code).toBe("BAD_USER_INPUT");
    expect((await as(owner, "query { adminCredentials { id } }", {})).errors?.[0]?.extensions?.code).toBe("FORBIDDEN");

    const ids = [];
    for (let n = 0; n < 8; n++) {
      const result = await as(owner, submit, { url: evidenceUrl(n) });
      expect(result.errors).toBeUndefined();
      ids.push((result.data?.submitCredential as { id: string }).id);
    }
    expect((await as(owner, submit, { url: evidenceUrl(0) + "#details" })).errors?.[0]?.extensions?.code).toBe("CONFLICT");
    expect(await publicProfile()).toMatchObject({ reputationScore: 0, credentials: [] });
    expect((await as(owner, profile, { id: owner.id, private: true })).data?.user).toMatchObject({
      credentials: expect.arrayContaining([expect.objectContaining({ evidenceUrl: evidenceUrl(0), status: "PENDING" })]),
    });
    expect((await as(owner, review, { id: ids[0], decision: "VERIFIED" })).errors?.[0]?.extensions?.code).toBe("FORBIDDEN");
    expect((await as(admin, review, { id: ids[7], decision: "REJECTED" })).errors).toBeUndefined();
    expect((await as(admin, review, { id: ids[0], decision: "VERIFIED" })).errors).toBeUndefined();
    expect(await publicProfile()).toMatchObject({
      reputationScore: 0.2, credentials: [{ title: "Cloud Developer", evidenceUrl: null, status: "VERIFIED" }],
    });

    const rating = await as(client, "mutation($id: ID!) { submitReview(issueId: $id, rating: 5) { id } }", { id: issueId });
    expect(rating.errors).toBeUndefined();
    expect(await publicProfile()).toMatchObject({ reputationScore: 5.2 });
    const approvals = await Promise.all(ids.slice(1, 7).map((id) => as(admin, review, { id, decision: "VERIFIED" })));
    for (const approval of approvals) expect(approval.errors).toBeUndefined();
    expect(await publicProfile()).toMatchObject({ reputationScore: 6 });
    for (const id of ids.slice(0, 3)) {
      expect((await as(admin, review, { id, decision: "REVOKED" })).errors).toBeUndefined();
    }
    const updated = await publicProfile() as { reputationScore: number; credentials: unknown[] };
    expect(updated.reputationScore).toBe(5.8);
    expect(updated.credentials).toHaveLength(4);
    expect((await prisma.user.findUniqueOrThrow({ where: { id: owner.id } })).completedTaskCount).toBe(1);
  });
});
