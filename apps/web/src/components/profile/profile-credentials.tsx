"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { graphqlRequest } from "@/lib/graphql-client";
import { useToastState } from "@/lib/toast";

const SUBMIT = `mutation SubmitCredential($kind: CredentialKind!, $title: String!, $issuer: String!, $evidenceUrl: String!) {
  submitCredential(kind: $kind, title: $title, issuer: $issuer, evidenceUrl: $evidenceUrl) { id kind title issuer status evidenceUrl }
}`;

export type ProfileCredential = {
  id: string;
  kind: string;
  title: string;
  issuer: string;
  status: string;
  evidenceUrl: string | null;
};

export function ProfileCredentials({ initialCredentials }: { initialCredentials: ProfileCredential[] }) {
  const [credentials, setCredentials] = useState(initialCredentials);
  const [saving, setSaving] = useState(false);
  const [, setError] = useToastState("error");
  const [, setNotice] = useToastState("success");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSaving(true);
    try {
      const { submitCredential } = await graphqlRequest<{ submitCredential: ProfileCredential }>(SUBMIT, Object.fromEntries(new FormData(form)));
      setCredentials((rows) => [submitCredential, ...rows]);
      form.reset();
      setNotice("Credential submitted for verification.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not submit credential.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="card mt-6">
      <div className="card-h"><h2>Credentials</h2></div>
      <div className="card-b space-y-4">
        <p className="text-sm text-[var(--ink-3)]">Reputation combines your average rating out of 5 with 0.2 points per verified credential, up to 1 bonus point. Approved titles and issuers appear on your public profile.</p>
        {credentials.length > 0 && <ul className="divide-y divide-[var(--line)]">
          {credentials.map((row) => <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
            <div className="min-w-0 break-words">
              <p className="font-medium">{row.title}</p>
              <p className="text-[var(--ink-3)]">{row.issuer}</p>
              {row.evidenceUrl && <a className="text-[var(--link)]" href={row.evidenceUrl} target="_blank" rel="noopener noreferrer">Evidence link</a>}
            </div>
            <span className={row.status === "VERIFIED" ? "badge b-open capitalize" : "badge b-mut capitalize"}>
              {row.status === "PENDING" ? "Pending review" : row.status.toLowerCase()}
            </span>
          </li>)}
        </ul>}
        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">Type
            <select name="kind" className="inp">
              <option value="CERTIFICATE">Certificate</option>
              <option value="CERTIFICATION">Professional certification</option>
              <option value="EXPERIENCE">Work experience</option>
              <option value="AWARD">Award</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm">Title<input name="title" className="inp" required maxLength={120} /></label>
          <label className="grid gap-1 text-sm">Issuer or employer<input name="issuer" className="inp" required maxLength={120} /></label>
          <label className="grid gap-1 text-sm">Evidence link<input name="evidenceUrl" className="inp" type="url" required maxLength={1000} placeholder="https://" /></label>
          <p className="text-xs text-[var(--ink-3)] sm:col-span-2">Use an HTTPS page from the issuer, employer, or organizer that shows your name and the achievement. Only you and admins can see the link.</p>
          <div><Button type="submit" isLoading={saving}>Submit for verification</Button></div>
        </form>
      </div>
    </section>
  );
}
