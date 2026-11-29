import type { Prisma } from "@prisma/client";

// Rebuilds a developer's off-chain reputation from reviews and completed work, inside the caller's transaction.
export async function recalcReputation(tx: Prisma.TransactionClient, userId: string): Promise<void> {
  await tx.$queryRaw`SELECT id FROM users WHERE id = ${userId} FOR NO KEY UPDATE`;
  const ratings = await tx.review.aggregate({ where: { developerId: userId }, _avg: { rating: true } });
  const verifiedCredentials = await tx.credential.count({ where: { developerId: userId, status: "VERIFIED" } });
  const completedTaskCount = await tx.issue.count({
    where: {
      developerId: userId,
      status: "COMPLETED",
      OR: [{ outcome: null }, { outcome: { not: "MISSED_DELIVERY_REFUND" } }],
    },
  });
  const disputesLost = await tx.dispute.count({
    where: {
      raisedById: userId,
      issue: { status: "COMPLETED", outcome: "RULING" },
      OR: [
        { finalClientBps: 0, issue: { clientId: userId } },
        { finalClientBps: 10_000, issue: { developerId: userId } },
      ],
    },
  });
  const averageHundredths = Math.round((ratings._avg.rating ?? 0) * 100);
  const bonusHundredths = Math.min(verifiedCredentials, 5) * 20;
  await tx.user.update({
    where: { id: userId },
    data: { reputationScore: (averageHundredths + bonusHundredths) / 100, completedTaskCount, disputesLost },
  });
}
