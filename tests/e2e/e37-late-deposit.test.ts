import { beforeAll, expect, test } from "bun:test";
import { assertTestDatabase } from "@bloody-roar/database/test-guard";
import { fixture } from "./harness/fixture";
import { externalDeposit } from "./harness/funding";
import { gqlAs } from "./harness/gql";
import { waitFor } from "./harness/waitFor";
beforeAll(() => assertTestDatabase(process.env.TEST_DATABASE_URL));
test("E37: a deposit for a reservation whose application left PENDING is flagged, not revived", async () => {
  const f = await fixture();
  const selected = await f.select(f.applicationId);
  expect(selected.errors).toBeUndefined();
  const id = (selected.data?.selectDeveloper as { id: string }).id;
  const reservation = await f.prisma.fundingReservation.findUniqueOrThrow({ where: { id } });
  const cancelled = await gqlAs(f.client, `mutation($id: ID!) { cancelReservation(reservationId: $id) { status } }`, { id });
  expect(cancelled.errors).toBeUndefined();
  const withdrawn = await gqlAs(f.developer, `mutation($id: ID!) { withdrawApplication(id: $id) { status } }`, { id: f.applicationId });
  expect(withdrawn.errors).toBeUndefined();
  const before = (await f.prisma.application.findUniqueOrThrow({ where: { id: f.applicationId } })).status;
  expect(before).toBe("WITHDRAWN");
  await externalDeposit(f, reservation);
  await waitFor(async () => (await f.prisma.fundingReservation.findUnique({ where: { id } }))?.status === "MISMATCHED");
  expect((await f.prisma.application.findUniqueOrThrow({ where: { id: f.applicationId } })).status).toBe(before);
  expect((await f.prisma.issue.findUniqueOrThrow({ where: { id: f.issueId } })).status).not.toBe("IN_PROGRESS");
  for (const userId of [f.client.id, f.developer.id, f.admin.id])
    expect(await f.prisma.notification.count({ where: { userId, type: "DEPOSIT_MISMATCHED", data: { path: ["issueId"], equals: f.issueId } } })).toBe(1);
}, 120_000);
