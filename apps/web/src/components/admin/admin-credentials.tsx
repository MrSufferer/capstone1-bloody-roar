"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import type { ProfileCredential } from "@/components/profile/profile-credentials";
import { graphqlRequest } from "@/lib/graphql-client";
import { useToastState } from "@/lib/toast";

const QUERY = `query AdminCredentials($status: CredentialStatus!, $after: ID) {
  adminCredentials(status: $status, after: $after) { id developerId kind title issuer evidenceUrl status }
}`;
const REVIEW = `mutation ReviewCredential($id: ID!, $decision: CredentialStatus!) {
  reviewCredential(id: $id, decision: $decision) { id }
}`;

export function AdminCredentials() {
  const [status, setStatus] = useState("SELF_REPORTED");
  const [cursors, setCursors] = useState<string[]>([]);
  const [working, setWorking] = useState<string | null>(null);
  const [, setError] = useToastState("error");
  const [, setNotice] = useToastState("success");
  const queryClient = useQueryClient();
  const after = cursors.at(-1);
  const { data, isPending, isError } = useQuery({
    queryKey: ["admin-credentials", status, after],
    queryFn: ({ signal }) => graphqlRequest<{ adminCredentials: Array<ProfileCredential & { developerId: string }> }>(QUERY, { status, after }, signal),
  });

  const review = async (id: string, decision: "VERIFIED" | "REJECTED" | "REVOKED") => {
    setWorking(id);
    try {
      await graphqlRequest(REVIEW, { id, decision });
      await queryClient.invalidateQueries({ queryKey: ["admin-credentials"] });
      setNotice(`Credential ${decision.toLowerCase()}.`);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not update credential.");
    } finally {
      setWorking(null);
    }
  };

  const rows = data?.adminCredentials ?? [];
  const nextCursor = rows.length === 25 ? rows.at(-1)?.id : undefined;
  return (
    <section className="card mt-6">
      <div className="card-h">
        <h2>Credential verification</h2>
        <select aria-label="Credential status" className="inp" value={status} disabled={!!working} onChange={(event) => { setStatus(event.target.value); setCursors([]); }}>
          <option value="SELF_REPORTED">Pending review</option>
          <option value="VERIFIED">Verified</option>
          <option value="REJECTED">Rejected</option>
          <option value="REVOKED">Revoked</option>
        </select>
      </div>
      <div className="card-b">
        {status === "SELF_REPORTED" && <p className="mb-3 text-sm text-[var(--ink-3)]">Verify the issuer’s source and match the recipient and achievement to the applicant’s profile. Reject duplicate or unverifiable claims.</p>}
        {isPending ? <p role="status">Loading credentials…</p> : isError ? <p role="alert">Could not load credentials.</p> : rows.length === 0 ? (
          <p className="text-sm text-[var(--ink-3)]">No credentials on this page.</p>
        ) : (
          <ul className="divide-y divide-[var(--line)]">
            {rows.map((row) => <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div className="min-w-0 break-words">
                <p className="font-medium">{row.title}</p>
                <p className="text-sm text-[var(--ink-3)]"><span className="capitalize">{row.kind.toLowerCase()}</span> · {row.issuer}</p>
                <div className="flex flex-wrap gap-3 text-sm">
                  <Link href={`/profile/${row.developerId}`} className="text-[var(--link)]">Applicant profile</Link>
                  {row.evidenceUrl && <a className="text-[var(--link)] break-all" href={row.evidenceUrl} target="_blank" rel="noopener noreferrer">Evidence ({new URL(row.evidenceUrl).hostname})</a>}
                </div>
              </div>
              {status === "SELF_REPORTED" && <div className="flex gap-2">
                <Button size="sm" disabled={!!working} onClick={() => void review(row.id, "VERIFIED")}>Verify</Button>
                <Button size="sm" variant="outline" disabled={!!working} onClick={() => void review(row.id, "REJECTED")}>Reject</Button>
              </div>}
              {status === "VERIFIED" && <Button size="sm" variant="outline" disabled={!!working} onClick={() => void review(row.id, "REVOKED")}>Revoke</Button>}
            </li>)}
          </ul>
        )}
        {(after || nextCursor) && <div className="mt-3 flex gap-2">
          <Button size="sm" variant="outline" disabled={!after || !!working} onClick={() => setCursors(cursors.slice(0, -1))}>Previous</Button>
          <Button size="sm" variant="outline" disabled={!nextCursor || !!working} onClick={() => nextCursor && setCursors([...cursors, nextCursor])}>Next</Button>
        </div>}
      </div>
    </section>
  );
}
