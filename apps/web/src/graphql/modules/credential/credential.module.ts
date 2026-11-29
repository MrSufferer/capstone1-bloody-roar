import { CredentialKind, CredentialStatus, Prisma, recalcReputation, type Credential } from "@bloody-roar/database";
import { z } from "zod";
import { builder } from "../../builder";
import { requireAdmin, requireAuth } from "../../context";
import { gqlError, parseOrThrow } from "../../errors";

const Kind = builder.enumType(CredentialKind, { name: "CredentialKind" });
const Status = builder.enumType(CredentialStatus, { name: "CredentialStatus" });
const inputSchema = z.object({
  title: z.string().trim().min(1).max(120),
  issuer: z.string().trim().min(1).max(120),
  evidenceUrl: z.string().trim().max(1000).url(),
});

export const CredentialRef = builder.objectRef<Credential>("Credential").implement({
  fields: (t) => ({
    id: t.exposeID("id"),
    developerId: t.exposeID("developerId"),
    kind: t.field({ type: Kind, resolve: (credential) => credential.kind }),
    status: t.field({ type: Status, resolve: (credential) => credential.status }),
    title: t.exposeString("title"),
    issuer: t.exposeString("issuer"),
    evidenceUrl: t.string({
      nullable: true,
      resolve: (credential, _args, ctx) =>
        ctx.user?.id === credential.developerId || ctx.user?.role === "ADMIN" ? credential.evidenceUrl : null,
    }),
  }),
});

builder.mutationField("submitCredential", (t) => t.field({
  type: CredentialRef,
  args: {
    kind: t.arg({ type: Kind, required: true }),
    title: t.arg.string({ required: true }),
    issuer: t.arg.string({ required: true }),
    evidenceUrl: t.arg.string({ required: true }),
  },
  resolve: async (_root, args, ctx) => {
    const user = requireAuth(ctx);
    if (user.role === "ADMIN") throw gqlError("Administrator accounts cannot submit credentials", "FORBIDDEN");
    const input = parseOrThrow(inputSchema, args);
    const url = new URL(input.evidenceUrl);
    url.hash = "";
    if (url.protocol !== "https:" || url.username || url.password || url.href.length > 1000) {
      throw gqlError("Provide a valid HTTPS evidence link", "BAD_USER_INPUT");
    }
    try {
      return await ctx.db.credential.create({
        data: { ...input, evidenceUrl: url.href, kind: args.kind, developerId: user.id },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        throw gqlError("This evidence link has already been submitted", "CONFLICT");
      }
      throw error;
    }
  },
}));

builder.queryField("adminCredentials", (t) => t.field({
  type: [CredentialRef],
  args: {
    status: t.arg({ type: Status, defaultValue: "PENDING" }),
    after: t.arg.id(),
  },
  resolve: (_root, args, ctx) => {
    requireAdmin(ctx);
    return ctx.db.credential.findMany({
      where: { status: args.status ?? "PENDING" },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      ...(args.after ? { cursor: { id: String(args.after) }, skip: 1 } : {}),
      take: 25,
    });
  },
}));

builder.mutationField("reviewCredential", (t) => t.field({
  type: CredentialRef,
  args: {
    id: t.arg.id({ required: true }),
    decision: t.arg({ type: Status, required: true }),
  },
  resolve: (_root, { id, decision }, ctx) => {
    const admin = requireAdmin(ctx);
    if (decision === "PENDING") throw gqlError("Choose a review decision", "BAD_USER_INPUT");
    const credentialId = String(id);
    const expectedStatus = decision === "REVOKED" ? "VERIFIED" : "PENDING";
    return ctx.db.$transaction(async (tx) => {
      const result = await tx.credential.updateMany({
        where: { id: credentialId, status: expectedStatus, developerId: { not: admin.id } },
        data: { status: decision, reviewedById: admin.id, reviewedAt: new Date() },
      });
      if (!result.count) throw gqlError("Credential is no longer available for this decision", "CONFLICT");
      const credential = await tx.credential.findUniqueOrThrow({ where: { id: credentialId } });
      if (decision !== "REJECTED") await recalcReputation(tx, credential.developerId);
      return credential;
    });
  },
}));
