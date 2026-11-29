# Requirements

## Project Information

Table 1: Project Information

| Item | Value |
| --- | --- |
| Project | Bloody-Roar, Decentralized Bounty Marketplace |
| Team and course | C1SE.25, CMU-SE 450 Capstone Project 1 |
| Institution | International School, Duy Tan University |
| Mentor | Hoang, Le Kim |
| Scrum Master | Khoi, Nguyen Trong |
| Team members | Khoi, Nguyen Trong, Kien, Nguyen Huu Tam, Hieu, Do Van, Han, Doan Thi Ngoc, Tram, Nguyen Thi Bao |
| Start Date | 18 Aug 2026 |
| End Date | 05 Dec 2026 |
| Defense Date | December 2026 (date set by the faculty) |
| Project Web URL | https://github.com/trongkhoidev/capstone1-bloody-roar |

## Document Name

Table 2: Document Name

| Item | Value |
| --- | --- |
| Title | Requirements |
| File name | 4. C1SE25_Requirements_BloodyRoar_ver1.0.docx |
| Author | Khoi, Nguyen Trong |
| Date | 2026-11-26 |

## Revision History

Table 3: Revision History

| Version | Date | Comments | Author |
| --- | --- | --- | --- |
| 0.9 | 2026-11-25 | Draft: consolidated FR-01 to FR-26 and USR-01 to USR-26. | Khoi, Nguyen Trong |
| 1.0 | 2026-11-26 | Final: user story layout per template, quality attribute measures, story points, sprint table, references; open items resolved against code. | Khoi, Nguyen Trong |

## Document Approvals

Table 4: Document Approvals

| Approver | Signature | Date |
| --- | --- | --- |
| Hoang, Le Kim (Mentor) |  |  |
| Khoi, Nguyen Trong |  |  |
| Kien, Nguyen Huu Tam |  |  |
| Hieu, Do Van |  |  |
| Han, Doan Thi Ngoc |  |  |
| Tram, Nguyen Thi Bao |  |  |

## 1. Introduction

In software development, a user story describes what the system does from the point of view of the person who uses it, in business language rather than technical terms. Each story answers who needs the feature, what they need and why. In Scrum, user stories are the unit that the team estimates, plans into sprints and accepts against criteria.

This document is the Software Requirements Specification (SRS) and the User Story Document of Bloody-Roar. It lists the functional requirements, points to the quality attributes, and writes one user story with acceptance criteria for each functional requirement. Other documents cite the FR and USR identifiers defined here.

### 1.1 Document Overview

The requirements describe the code on `origin/main` at commit `ecbd513` (26 November 2026, 454 commits, pull requests up to #38). Google sign-in, similar-issue detection, reuse pricing and the D-33 fee model reached `origin/main` in PR #34 on 25 November 2026. Test results are recorded in the Test Plan (#7), Test Cases (#8) and Test Report (#9).

The document helps the project in four ways:

- It answers what Bloody-Roar does, for the mentor, the review panel and the team, and fixes the scope of the release.
- It gives each feature a requirement ID, a priority, an implementation status and the source files that implement it.
- It gives each feature a user story with acceptance criteria, story points and the sprint that delivered it.
- It links requirements to test coverage, the architecture (#5) and the backlog (#3).

### 1.2 Actors

Table 5: Actors and responsibilities

| Actor | Responsibilities |
| --- | --- |
| Guest | An unsigned visitor who can browse public information or begin sign-in. |
| User | A signed-in account. The issue owner acts as client. A User can apply and act as developer on another issue. |
| Admin | Moderates, reviews operational evidence and drafts dispute rulings. |
| Arbiter Safe | A 2-of-3 multisig that signs on-chain rulings. |

### 1.3 Constraints

- The database schema (`packages/database/prisma/schema.prisma`) defines 38 models and 25 enums on PostgreSQL 16.
- The system handles USDC only, with 6 decimals. Local Hardhat uses chain ID 31337. Base Sepolia uses chain ID 84532. Mainnet and fiat are out of scope.
- Solidity 0.8.24 with OpenZeppelin v5 and Hardhat uses 200 optimizer runs, viaIR and Cancun. The escrow contract is non-upgradeable. Owner, Arbiter and Fee use separate 2-of-3 Safes.
- Bun workspaces, TypeScript, Next.js 14 App Router, React 18, Tailwind 4, Radix, TanStack Query, Zustand, GraphQL Yoga, Pothos and Socket.IO support the web app. Prisma uses PostgreSQL 16. Worker jobs are queued in PostgreSQL. The worker host needs Docker to run acceptance tests.
- AI output is advisory. Users and authorized signers control transactions. Decisions D-21 (one User role instead of separate Client and Developer roles), D-29 and D-33 (10% fee paid by the client on top of the bounty) apply throughout.

## 2. Functional Requirements

Evidence paths were checked against `git ls-tree -r origin/main --name-only`. Prefixes denote `apps/web/src` (web), `apps/web/src/graphql/modules` (graphql), `apps/worker/src` (worker) and `packages/shared/src` (shared). “Contract” denotes `apps/contracts/contracts/BloodyRoarEscrow.sol`. “Schema” denotes `packages/database/prisma/schema.prisma`.

Table 6: Functional requirements

| ID | Name | Description | Priority | Status in code | Evidence | Story |
| --- | --- | --- | --- | --- | --- | --- |
| FR-01 | Wallet sign-in and sessions | Sign in with my wallet and sign out. | Must | Implemented on main | web/app/api/auth/nonce/route.ts; web/app/api/auth/login/route.ts; web/app/api/auth/logout/route.ts | USR-01 |
| FR-02 | Google sign-in | Sign in with Google. | Could | Implemented on main (PR #34) | web/components/auth/connect-modal.tsx | USR-02 |
| FR-03 | Personal profile | Edit my bio, skills, location and avatar. | Must | Implemented on main | graphql/user/user.module.ts; graphql/user/profile-input.ts; graphql/location/location.module.ts; graphql/skill/skill.module.ts; web/components/profile/profile-view.tsx; web/app/api/uploads/route.ts | USR-03 |
| FR-04 | Public profiles | View public profiles and ratings. | Should | Implemented on main | web/components/profile/public-profile-view.tsx; graphql/user/user.module.ts; graphql/review/review.module.ts | USR-04 |
| FR-05 | Marketplace browsing | Filter and search marketplace issues. | Must | Implemented on main | graphql/issue/issue.module.ts; web/components/layout/global-search.tsx | USR-05 |
| FR-06 | Issue details and public comments | Read an issue and ask a public question. | Must | Implemented on main | graphql/issue/issue-comment.module.ts; web/components/marketplace/issue-comments.tsx | USR-06 |
| FR-07 | Issue creation | Publish an issue in steps with acceptance criteria. | Must | Partial on main | web/components/issues/create-issue-form.tsx; graphql/issue/issue.module.ts | USR-07 |
| FR-08 | AI acceptance criteria | Draft Given, When, Then criteria from my issue. | Should | Implemented on main | graphql/ai/ai.module.ts | USR-08 |
| FR-09 | Source snapshot and test run | Attach source context and run acceptance tests. | Should | Implemented on main | graphql/submission/test-runs.module.ts; worker/jobs/source-snapshot.ts; worker/jobs/test-runs.ts; worker/runner/sandbox.ts | USR-09 |
| FR-10 | Applications and pre-hire inbox | Apply, withdraw and exchange private messages before selection. | Must | Implemented on main | graphql/application/application.module.ts; graphql/chat/conversation.module.ts; web/components/chat/inbox-view.tsx | USR-10 |
| FR-11 | Developer selection and funding reservation | Select an applicant and reserve time to pay. | Must | Implemented on main | graphql/escrow/select.module.ts; worker/jobs/reservations.ts | USR-11 |
| FR-12 | Similar issues and reuse pricing | Reuse a fix from a matched completed issue. | Should | Implemented on main (PR #34) | web/lib/services/similar-issues.ts; graphql/application/application.module.ts; graphql/escrow/select.module.ts; shared/constants/index.ts | USR-12 |
| FR-13 | EIP-712 funding and USDC escrow | Sign funding terms and deposit USDC. | Must | Implemented on main | graphql/escrow/intent.module.ts; contract; worker/jobs/indexer.ts | USR-13 |
| FR-14 | Workroom chat and AI Guard | Send workroom messages with secret masking. | Must | Implemented on main | graphql/chat/chat.module.ts; web/lib/chat-messages.ts; web/ai/guard/scanner.ts | USR-14 |
| FR-15 | Submission and approval | Submit work and approve the reviewed version. | Must | Implemented on main | graphql/submission/submission.module.ts; graphql/escrow/release.module.ts; web/app/api/uploads/complete/route.ts; contract | USR-15 |
| FR-16 | Timeouts and claims | Use refunds, review timeouts and claims. | Must | Implemented on main | graphql/escrow/release.module.ts; contract; worker/jobs/auto-claim.ts | USR-16 |
| FR-17 | Mutual settlement | Agree on a payout split. | Must | Implemented on main | graphql/escrow/settlement.module.ts; contract | USR-17 |
| FR-18 | Disputes and evidence | Open a dispute and submit evidence. | Must | Implemented on main | graphql/dispute/dispute.module.ts; graphql/dispute/evidence.module.ts; contract | USR-18 |
| FR-19 | Advisory dispute analysis | Read an AI analysis of the dispute evidence. | Should | Implemented on main | graphql/dispute/dispute.module.ts; web/ai/model-router.ts | USR-19 |
| FR-20 | Ruling and challenge | Draft and post a ruling through separate approvals. | Must | Implemented on main | graphql/dispute/ruling.module.ts; contract | USR-20 |
| FR-21 | In-app notifications | Read and mark in-app alerts. | Must | Implemented on main | graphql/notification/notification.module.ts; web/components/layout/notifications-menu.tsx | USR-21 |
| FR-22 | GitHub OAuth and webhook | Link GitHub and see pull request status. | Should | Implemented on main | web/app/api/auth/github/start/route.ts; web/app/api/auth/github/callback/route.ts; web/app/api/webhooks/github/route.ts | USR-22 |
| FR-23 | Developer review | Rate the developer after completion. | Should | Implemented on main | graphql/review/review.module.ts; schema | USR-23 |
| FR-24 | User dashboards | View my posted and assigned work and statistics. | Must | Implemented on main | graphql/analytics/analytics.module.ts; web/components/dashboard/dashboard-view.tsx | USR-24 |
| FR-25 | Moderation and reconciliation | Moderate users and issues and inspect ledger reconciliation. | Must | Implemented on main | graphql/admin/admin.module.ts; worker/jobs/reconciliation.ts; worker/jobs/indexer.ts | USR-25 |
| FR-26 | Responsive layout and dark mode | Use the marketplace on different screens and in dark mode. | Must | Implemented on main | web/app/globals.css; web/components/layout/ui-preference-controls.tsx | USR-26 |

FR-07 is Partial. The schema has an `isDraft` flag and the marketplace hides drafts, but the create form has no save-draft action: `createIssue` publishes the issue at once. Saving an issue as a draft is part of the bounty wizard planned for Sprint 8. The "Save draft to run tests" action on the issue page saves a submission draft for the developer, not an issue draft.

FR-09 is implemented without GitHub Actions. The worker builds a `SourceSnapshot` from a linked GitHub repository or an uploaded ZIP and runs each `TestRun` in a Docker container: no network for the test step, 2 GB memory, 2 CPUs, 256 processes, all capabilities dropped, read-only root file system and a non-root user.

FR-13 existed before PR #34. PR #34 changed only the fee: the client now deposits the bounty plus a 10% platform fee (decision D-33).

### 2.1 Out of Scope or Deferred

- Vietnamese and English language switch (VI/EN), deferred to v1.5.
- EAS reputation attestations, Platform Assistant and Knowledge Base, deferred.

### 2.2 Test Traceability

FC numbers refer to the Test Plan (#7). TC-01 to TC-10 are the UI test cases of the earlier SRS (document #12, section 4.4). Rows marked "No test case yet" have no FC or TC; the Test Plan revision adds them.

Table 7: Test traceability

| FR | Test Plan or legacy UI references |
| --- | --- |
| FR-01 | FC01 |
| FR-02 | No test case yet |
| FR-03 | FC02, FC30 |
| FR-04 | FC02 (profile and reputation only) |
| FR-05 | FC05 |
| FR-06 | No test case yet |
| FR-07 | FC03; legacy TC-01 and TC-02 |
| FR-08 | FC04 |
| FR-09 | No test case yet |
| FR-10 | FC06; legacy TC-03 (inbox: no test case yet) |
| FR-11 | FC07, FC10, FC11 |
| FR-12 | No test case yet |
| FR-13 | FC08, FC09; legacy TC-04 and TC-05 |
| FR-14 | FC22, FC23, FC24; legacy TC-06 |
| FR-15 | FC12, FC13, FC30 |
| FR-16 | FC14, FC15, FC16 |
| FR-17 | FC17 |
| FR-18 | FC18, FC30; legacy TC-07 |
| FR-19 | No test case yet |
| FR-20 | FC19, FC20, FC21 |
| FR-21 | FC24, FC25 |
| FR-22 | FC31 |
| FR-23 | No test case yet |
| FR-24 | No test case yet |
| FR-25 | FC26, FC27, FC28, FC29 |
| FR-26 | legacy TC-10 |

## 3. Non-functional Requirements

The quality attributes below are written in full, with stimulus, source, environment, artifact, response and response measure, in the Architecture Design document (#5). This table gives the measure for each one as implemented in code.

Table 8: Quality attributes

| ID | Quality attribute | Response measure in code |
| --- | --- | --- |
| QA01 | Funds safety | Only the escrow contract holds USDC. ReentrancyGuard, SafeERC20 and pull-based claims; the backend never signs. The contract checks that it stays solvent after every payout. |
| QA02 | Authentication security | SIWE nonce valid for 10 minutes and usable once. Nonce and login routes allow 30 requests per minute per IP and 10 per address. |
| QA03 | API security | GraphQL depth at most 10, at most 10 aliases, body at most 200 KB, 600 cost points per minute per IP. AI mutations limited to 10 per hour per user (30 for Admin). |
| QA04 | File security | Files up to 50 MB, images 5 MB, avatars 256 KB, chat files 10 MB. Server computes SHA-256 on completion. 20 upload requests per minute per user. Private bucket with expiring signed URLs. |
| QA05 | Code execution security | Tests run in Docker with no network, 2 GB memory, 2 CPUs, 256 processes, dropped capabilities, read-only root and a non-root user. At most 20 submission test runs per issue per 24 hours. |
| QA06 | AI advisory boundary | No code path leads from AI output to a signature or a transaction. AI results are stored as evidence only. |
| QA07 | Chat privacy | 21 local checks (20 patterns and one BIP-39 seed phrase check) run on every message; an optional model can only add masks. The redacted text and a hash of the original are stored, not the original. |
| QA08 | Availability and data integrity | The indexer reads only up to the safe block, resumes from a checkpoint, undoes reorged events and stores each chain event once by transaction hash and log index. A reconciler compares the ledger with chain balances. |
| QA09 | Usability | The funding screen shows the bounty, the 10% platform fee and the total before signing. Layout checked at 375, 768 and 1440 px, with dark mode. |
| QA10 | Testability | Money paths have tests that check exact amounts. Contract tests run on Hardhat, with Foundry for fuzzing. Web, worker and database use Vitest against a local test database. |

Rate limits are kept in memory per server process. With more than one web process, each process counts separately.

## 4. User Stories

### 4.1 User stories for Users

Table 8: Wallet sign-in and sessions

| Field | Detail |
| --- | --- |
| ID | USR-01 |
| As a | Guest |
| I want / so that | I want to sign in with my wallet and sign out so that I can control access to my account. |
| Priority | Must |
| Actor | Guest |
| Acceptance Criteria | 1. A valid SIWE signature creates a session. Signing out revokes that session.<br>2. Reject a reused nonce or a nonce expired after 10 minutes.<br>3. For each of the nonce and login routes, apply 30 requests per minute per IP and 10 per address. The limiter is per process. |
| Story points | 5 SP (US-67) |
| Sprint | Sprint 1 |
| Linked FR | FR-01 |

Table 9: Google sign-in

| Field | Detail |
| --- | --- |
| ID | USR-02 |
| As a | Guest |
| I want / so that | I want to sign in with Google so that I can use a Thirdweb in-app wallet. |
| Priority | Could |
| Actor | Guest |
| Acceptance Criteria | 1. With Google sign-in configured, complete Google authentication and exchange the in-app wallet signature for a normal application session.<br>2. If Google authentication is cancelled, no session is created. |
| Story points | 5 SP (US-106) |
| Sprint | Sprint 7, merged in PR #34 on 25 Nov 2026 |
| Linked FR | FR-02 |

Table 10: Personal profile

| Field | Detail |
| --- | --- |
| ID | USR-03 |
| As a | User |
| I want / so that | I want to edit my bio, skills, location and avatar so that others can see my current profile. |
| Priority | Must |
| Actor | User |
| Acceptance Criteria | 1. Save changes to my profile and read them back. An unrelated User cannot edit my profile.<br>2. Accept JPEG, PNG or WebP avatars up to 256 KB (262,144 bytes). Reject larger files and unsupported types. |
| Story points | 3 SP |
| Sprint | Sprint 2 (by commit date; no Jira story) |
| Linked FR | FR-03 |

Table 11: Public profiles

| Field | Detail |
| --- | --- |
| ID | USR-04 |
| As a | Guest |
| I want / so that | I want to view public profiles and ratings so that I can evaluate a developer's past work. |
| Priority | Should |
| Actor | Guest |
| Acceptance Criteria | 1. Open a public profile and read its public details and review information without exposing private session data. |
| Story points | 3 SP |
| Sprint | Sprint 6 (by commit date; no Jira story) |
| Linked FR | FR-04 |

Table 12: Marketplace browsing

| Field | Detail |
| --- | --- |
| ID | USR-05 |
| As a | Guest |
| I want / so that | I want to filter and search marketplace issues so that I can find relevant bounties. |
| Priority | Must |
| Actor | Guest |
| Acceptance Criteria | 1. Filter by category, bounty range or status and search by keyword. Page through the filtered results with a cursor.<br>2. Open a result from global search. |
| Story points | 5 SP (US-109) |
| Sprint | Sprint 1 |
| Linked FR | FR-05 |

Table 13: Issue details and public comments

| Field | Detail |
| --- | --- |
| ID | USR-06 |
| As a | User |
| I want / so that | I want to read an issue and ask a public question so that I can clarify the scope before work starts. |
| Priority | Must |
| Actor | User |
| Acceptance Criteria | 1. Show the issue scope, bounty, deadline and acceptance criteria.<br>2. Guests can read public comments. A signed-in User can post a comment. Comment images must be at most 5 MB (5,242,880 bytes). |
| Story points | 5 SP (US-125) |
| Sprint | Sprint 2 |
| Linked FR | FR-06 |

Table 14: Issue creation

| Field | Detail |
| --- | --- |
| ID | USR-07 |
| As a | User acting as client |
| I want / so that | I want to publish an issue in steps with acceptance criteria so that applicants can see what I expect. |
| Priority | Must |
| Actor | User acting as client |
| Acceptance Criteria | 1. Reject a missing title before publishing. Publish a valid issue with scope, bounty and acceptance criteria.<br>2. Keep the published issue visible in the marketplace. |
| Story points | 5 SP (US-125) |
| Sprint | Sprint 2 |
| Linked FR | FR-07 |

Table 15: AI acceptance criteria

| Field | Detail |
| --- | --- |
| ID | USR-08 |
| As a | User acting as client |
| I want / so that | I want to draft Given, When, Then criteria from my issue so that I can review and refine the acceptance checks. |
| Priority | Should |
| Actor | User acting as client |
| Acceptance Criteria | 1. Generate drafts for an eligible issue when AI is configured. Let its owner edit, approve or delete them.<br>2. Provide manual entry when AI is unavailable. |
| Story points | 5 SP (US-128) |
| Sprint | Sprint 3 |
| Linked FR | FR-08 |

Table 16: Source snapshot and test run

| Field | Detail |
| --- | --- |
| ID | USR-09 |
| As a | User acting on the issue |
| I want / so that | I want to attach source context and run acceptance tests so that I can see whether a submission meets the checks. |
| Priority | Should |
| Actor | User acting on the issue |
| Acceptance Criteria | 1. While the issue is OPEN, its owner can upload a source ZIP up to 50 MB (52,428,800 bytes) or link a GitHub repository. Record the source as a SourceSnapshot.<br>2. Enforce one active run per issue and at most 20 submission test runs per issue per 24 hours.<br>3. Queue a TestRun for Vitest or Pytest and show its result. Run the test step in Docker with networking disabled. The dependency installation step uses bridge networking. |
| Story points | 8 SP (US-78) |
| Sprint | Sprint 6 |
| Linked FR | FR-09 |

Table 17: Applications and pre-hire inbox

| Field | Detail |
| --- | --- |
| ID | USR-10 |
| As a | User acting as applicant or client |
| I want / so that | I want to apply, withdraw and exchange private messages before selection so that we can clarify a proposal before funding. |
| Priority | Must |
| Actor | User acting as applicant or client |
| Acceptance Criteria | 1. A User can apply to another User's open issue. Reject a duplicate pending application.<br>2. Allow withdrawal of an eligible pending application. Reject withdrawal while its funding reservation is active.<br>3. Only participants can read the pre-hire Conversation. Sending requires an OPEN issue and a PENDING application. |
| Story points | 5 SP (US-79) |
| Sprint | Sprint 6 |
| Linked FR | FR-10 |

Table 18: Developer selection and funding reservation

| Field | Detail |
| --- | --- |
| ID | USR-11 |
| As a | User acting as client |
| I want / so that | I want to select an applicant and reserve time to pay so that I can fund the right developer. |
| Priority | Must |
| Actor | User acting as client |
| Acceptance Criteria | 1. Selecting a pending applicant moves the issue to AWAITING_FUNDING and creates a 24-hour reservation.<br>2. An expired unfunded or cancelled reservation restores OPEN without locking funds. |
| Story points | 5 SP (US-144) |
| Sprint | Sprint 5 |
| Linked FR | FR-11 |

Table 19: Similar issues and reuse pricing

| Field | Detail |
| --- | --- |
| ID | USR-12 |
| As a | User acting as client or developer |
| I want / so that | I want to reuse a fix from a matched completed issue so that the original developer can offer it at the reuse price. |
| Priority | Should |
| Actor | User acting as client or developer |
| Acceptance Criteria | 1. When the similarity model is configured, match eligible completed issues and notify the matched developer. Reject a reuse application if the applicant did not fix the matched completed issue.<br>2. For a 100 USDC listed bounty, the reuse principal is 50 USDC and the 10% add-on is 5 USDC. Total deposit is 55 USDC. Bind the reuse issue and amount into the reservation terms hash. The shared constant is REUSE_PRICE_BPS = 5000. |
| Story points | 8 SP (US-107, US-108) |
| Sprint | Sprint 7, merged in PR #34 on 25 Nov 2026 (Jira lists Sprint 9) |
| Linked FR | FR-12 |

Table 20: EIP-712 funding and USDC escrow

| Field | Detail |
| --- | --- |
| ID | USR-13 |
| As a | User acting as client |
| I want / so that | I want to sign funding terms and deposit USDC so that the agreed funds are available for work. |
| Priority | Must |
| Actor | User acting as client |
| Acceptance Criteria | 1. Sign the EIP-712 intent and deposit principal and fee in USDC with 6 decimals. A 100 USDC bounty requires a 110 USDC deposit.<br>2. A matching chain event confirms funding and moves the issue to IN_PROGRESS. The flow is tested on local Hardhat (chain 31337). Base Sepolia (chain 84532) is the testnet target. |
| Story points | 5 SP (US-145) |
| Sprint | Sprint 5 |
| Linked FR | FR-13 |

Table 21: Workroom chat and AI Guard

| Field | Detail |
| --- | --- |
| ID | USR-14 |
| As a | User acting as client or selected developer |
| I want / so that | I want to send workroom messages with secret masking so that we can collaborate on the issue. |
| Priority | Must |
| Actor | User acting as client or selected developer |
| Acceptance Criteria | 1. Exchange real-time Socket.IO messages, reload chat history and view read-only history after the issue ends.<br>2. Run 21 local checks (20 regex patterns and one BIP-39 check). Optional model scanning can add masks. Store the redacted body and originalHash for changed content.<br>3. Limit each sender to 10 messages per 10 seconds. Chat attachments must be at most 10 MB. |
| Story points | 5 SP (US-129) |
| Sprint | Sprint 3 |
| Linked FR | FR-14 |

Table 22: Submission and approval

| Field | Detail |
| --- | --- |
| ID | USR-15 |
| As a | User acting as client or selected developer |
| I want / so that | I want to submit work and approve the reviewed version so that escrow credits the right recipient. |
| Priority | Must |
| Actor | User acting as client or selected developer |
| Acceptance Criteria | 1. Record a delivery hash and attachments. Enforce the 50 MB file limit and 20 upload-initiation requests per minute per User. Calculate SHA-256 server-side when completing uploads.<br>2. Release against the reviewed hash. If the hash changed, reject the release.<br>3. For a fully approved 100 USDC bounty, credit 100 USDC claimable to the developer and 10 USDC to the fee recipient. |
| Story points | 5 SP (US-147) |
| Sprint | Sprint 5 |
| Linked FR | FR-15 |

Table 23: Timeouts and claims

| Field | Detail |
| --- | --- |
| ID | USR-16 |
| As a | User acting as client or selected developer |
| I want / so that | I want to use refunds, review timeouts and claims so that I can recover or withdraw the amount owed. |
| Priority | Must |
| Actor | User acting as client or selected developer |
| Acceptance Criteria | 1. After the delivery deadline with no submission, a 100 USDC bounty refunds all 110 USDC to the client.<br>2. After 7 days from the latest submission, a funded undisputed delivery can be resolved through claimReviewTimeout.<br>3. A claim withdraws the recipient's claimable credit once. The worker can forward eligible claims when a relayer is configured. The MVP release plan keeps the relayer off. |
| Story points | 5 SP (US-77) |
| Sprint | Sprint 6 |
| Linked FR | FR-16 |

Table 24: Mutual settlement

| Field | Detail |
| --- | --- |
| ID | USR-17 |
| As a | User acting as client or selected developer |
| I want / so that | I want to agree on a payout split so that we can settle without an arbiter ruling. |
| Priority | Must |
| Actor | User acting as client or selected developer |
| Acceptance Criteria | 1. Either party can propose a client share from 0 to 10,000 basis points. Only the proposer can revoke it. Only the counterparty can accept it.<br>2. For 100 USDC principal and a 60% client share, credit 66 USDC to the client, 40 USDC to the developer and 4 USDC to the fee recipient. |
| Story points | 5 SP |
| Sprint | Sprint 6 (by commit date; no Jira story) |
| Linked FR | FR-17 |

Table 25: Disputes and evidence

| Field | Detail |
| --- | --- |
| ID | USR-18 |
| As a | User acting as client or selected developer |
| I want / so that | I want to open a dispute and submit evidence so that the disputed funds stay in escrow for review. |
| Priority | Must |
| Actor | User acting as client or selected developer |
| Acceptance Criteria | 1. Either party may open a dispute on funded escrow with an evidence manifest hash. Ordinary release is blocked after the dispute opens.<br>2. The counterparty can submit its evidence hash once before 72 hours from opening. Only authorized parties and Admin can access restricted evidence. |
| Story points | 5 SP (US-73) |
| Sprint | Sprint 6 |
| Linked FR | FR-18 |

Table 26: In-app notifications

| Field | Detail |
| --- | --- |
| ID | USR-21 |
| As a | User |
| I want / so that | I want to read and mark in-app alerts so that I can follow activity on my issues. |
| Priority | Must |
| Actor | User |
| Acceptance Criteria | 1. Show relevant in-app events such as applications, funding, submissions and disputes. Persist the notification and support marking it read. |
| Story points | 5 SP (US-130) |
| Sprint | Sprint 3 |
| Linked FR | FR-21 |

Table 27: GitHub OAuth and webhook

| Field | Detail |
| --- | --- |
| ID | USR-22 |
| As a | User |
| I want / so that | I want to link GitHub and see pull request status so that I can include delivery context. |
| Priority | Should |
| Actor | User |
| Acceptance Criteria | 1. Link an account through OAuth. Validate the webhook signature and record PR status with delivery deduplication.<br>2. A merged PR never releases escrow. Signature checks are covered by automated tests with signed fixtures; a run against a live GitHub App is not yet recorded. |
| Story points | 3 SP (US-137) |
| Sprint | Sprint 4 |
| Linked FR | FR-22 |

Table 28: Developer review

| Field | Detail |
| --- | --- |
| ID | USR-23 |
| As a | User acting as client |
| I want / so that | I want to rate the developer after completion so that other users can see my feedback. |
| Priority | Should |
| Actor | User acting as client |
| Acceptance Criteria | 1. The issue owner can submit one review per eligible completed issue. Accept only integer ratings 1 to 5 and reject a duplicate review. |
| Story points | 3 SP (US-149) |
| Sprint | Sprint 5 |
| Linked FR | FR-23 |

Table 29: User dashboards

| Field | Detail |
| --- | --- |
| ID | USR-24 |
| As a | User |
| I want / so that | I want to view my posted and assigned work and statistics so that I can track both activities from one account. |
| Priority | Must |
| Actor | User |
| Acceptance Criteria | 1. Show my posted and assigned issues and personal statistics. Render an empty state for an account with no activity. |
| Story points | 5 SP (US-70) |
| Sprint | Sprint 3 |
| Linked FR | FR-24 |

Table 30: Responsive layout and dark mode

| Field | Detail |
| --- | --- |
| ID | USR-26 |
| As a | User |
| I want / so that | I want to use the marketplace on different screens and in dark mode so that I can keep the interface readable. |
| Priority | Must |
| Actor | User |
| Acceptance Criteria | 1. Check the core layout at 375, 768 and 1440 px from the legacy SRS. Verify that controls remain reachable and the page has no horizontal overflow.<br>2. Switch to dark mode and confirm the chosen theme renders. |
| Story points | 5 SP (US-76) |
| Sprint | Sprint 5 |
| Linked FR | FR-26 |

### 4.2 User stories for Administrator

Table 31: Advisory dispute analysis

| Field | Detail |
| --- | --- |
| ID | USR-19 |
| As a | Admin |
| I want / so that | I want to read an AI analysis of the dispute evidence so that I can review suggestions before drafting a ruling. |
| Priority | Should |
| Actor | Admin |
| Acceptance Criteria | 1. When configured, the analysis returns an advisory summary, evidence findings and a suggested split.<br>2. Generating the report neither signs nor submits a ruling, and does not change balances. |
| Story points | 5 SP |
| Sprint | Sprint 2 (by commit date; no Jira story) |
| Linked FR | FR-19 |

Table 32: Ruling and challenge

| Field | Detail |
| --- | --- |
| ID | USR-20 |
| As a | Admin and Arbiter Safe |
| I want / so that | I want to draft and post a ruling through separate approvals so that the parties can challenge and finalize it under the contract rules. |
| Priority | Must |
| Actor | Admin and Arbiter Safe |
| Acceptance Criteria | 1. Admin drafts the ruling. The 2-of-3 Arbiter Safe posts it after the 72-hour evidence window and before the 30-day stall deadline.<br>2. A party losing principal can challenge once within 7 days. An unchallenged initial ruling is finalizable after 7 days. A final ruling is finalizable after 24 hours.<br>3. After 30 days without a required ruling from dispute opening or challenge, allow a 50/50 principal split. The flow is tested on local Hardhat. A Base Sepolia rehearsal with the Safes is not yet recorded. |
| Story points | 5 SP (US-151) |
| Sprint | Sprint 6 |
| Linked FR | FR-20 |

Table 33: Moderation and reconciliation

| Field | Detail |
| --- | --- |
| ID | USR-25 |
| As a | Admin |
| I want / so that | I want to moderate users and issues and inspect ledger reconciliation so that I can investigate operational problems. |
| Priority | Must |
| Actor | Admin |
| Acceptance Criteria | 1. Admin can ban or unban users, hide issues and read the admin log. Deny these actions to a regular User.<br>2. Show indexed checkpoints or alerts and detect a mismatch between the ledger and chain balance. Replaying a chain event must not duplicate it. |
| Story points | 3 SP (US-154) |
| Sprint | Sprint 6 |
| Linked FR | FR-25 |

## 5. Business Workflow and State Transitions

The client publishes an issue. Users apply and may discuss it privately. The client selects a developer, signs funding terms and deposits USDC. Confirmed escrow events project into the database. After work starts, the developer can submit a version for review. The client can approve, the parties can settle, or either party can dispute while escrow is funded. Resolution allocates claimable balances. Claims move USDC to the recipients.

### 5.1 Issue Status

Table 36: Issue Status

| From | Event | To |
| --- | --- | --- |
| OPEN | Select applicant and create funding reservation | AWAITING_FUNDING |
| AWAITING_FUNDING | Cancel reservation or expire without funding | OPEN |
| AWAITING_FUNDING | Project confirmed matching USDC deposit | IN_PROGRESS |
| OPEN | Client cancels an unassigned issue | CANCELLED |
| IN_PROGRESS | Either party opens a dispute | DISPUTED |
| IN_PROGRESS or DISPUTED | Project a resolution, including a terminal refund | COMPLETED |

A draft uses the separate `isDraft` flag. A submission or resubmission can leave the issue IN_PROGRESS while it is reviewed. Escrow outcomes, including refunds, are recorded separately from issue status.

### 5.2 Contract Phase

Table 37: Contract Phase

| From | Event | To |
| --- | --- | --- |
| NONE | Valid deposit | FUNDED |
| FUNDED | Submit or resubmit work | FUNDED |
| FUNDED | Open dispute | DISPUTED |
| DISPUTED | Arbiter Safe posts initial ruling after evidence window | INITIAL_RULING |
| INITIAL_RULING | Eligible party challenges before the cutoff | CHALLENGED |
| CHALLENGED | Arbiter Safe posts final ruling | FINAL_RULING |
| INITIAL_RULING or FINAL_RULING | Finalize after the required window | RESOLVED |
| DISPUTED or CHALLENGED | Finalize 30-day stall split | RESOLVED |
| FUNDED | Approve, refund missed delivery or resolve review timeout | RESOLVED |
| Any existing unresolved phase | Counterparty accepts settlement | RESOLVED |

The D-33 fee model reached `origin/main` through PR #34. The funding deposit includes a 10% add-on on the escrow principal. At resolution, the fee is 10% of the developer share. The client receives their principal share plus the unused add-on. A full refund returns all principal and the deposit fee. The contract calculates fees with `PLATFORM_FEE_BPS = 1000` and `Math.mulDiv` in USDC base units.

## 6. System Architecture

The architecture views (context, container, component and connector, module and allocation) and the quality attribute scenarios are in the Architecture Design document (#5). Figure 1 shows the containers and Table 39 summarises what each part does.

[[FIGURE:04-container-diagram.png|Figure 1: Container diagram of Bloody-Roar (C4 level 2)]]

Table 39: System components and responsibilities

| Component | Connection and responsibility |
| --- | --- |
| Browser and wallet | Use the Next.js UI, sign account messages and authorize escrow transactions. |
| Web service | Exposes GraphQL and Socket.IO, validates access and stores issue work in PostgreSQL through Prisma. |
| Worker | Indexes confirmed escrow events, reconciles projections, builds source snapshots and runs queued acceptance tests in Docker. |
| Object storage | Holds uploaded files for authorized retrieval. |
| Escrow contract | Records funding, submissions, dispute phases and claimable USDC. |
| Arbiter Safe | Authorizes rulings through 2-of-3 signatures. |

## 7. Product Backlog

The Product Backlog and Sprint Backlog, with the burn-up chart, are in the Project Plan (#3). The Jira project is `US` on trongkhoidev.atlassian.net. Table 40 lists the sprints that delivered the stories in section 4.

Table 40: Sprints

| Sprint | Dates | Goal |
| --- | --- | --- |
| Sprint 1 | 18 Aug – 31 Aug 2026 | Monorepo, Prisma schema, Next.js server with GraphQL and Socket.IO, Hardhat. |
| Sprint 2 | 01 Sep – 14 Sep 2026 | SIWE sign-in, marketplace, issue posting, applications, chat rooms. |
| Sprint 3 | 15 Sep – 28 Sep 2026 | Realtime chat UI, dashboards, admin, AI Guard, AI acceptance criteria. |
| Sprint 4 | 29 Sep – 12 Oct 2026 | Deployment, upload storage, escrow contract, hashing and EIP-712. |
| Sprint 5 | 13 Oct – 26 Oct 2026 | Indexer with reorg handling, selection and reservation, funding, submission, release. |
| Sprint 6 | 27 Oct – 15 Nov 2026 | Disputes and rulings through the Safe, authorization, operations, test runner. |
| Sprint 7 | 16 Nov – 25 Nov 2026 | Money safety fixes, test runner, Google sign-in, similar issues, reuse price, 10% fee. |
| Sprint 8 | 26 Nov – 05 Dec 2026 | Bounty wizard, role panels, review and submission screens, release. |

The Jira board was set up on 12 November 2026, so Jira holds no burn-up data for sprints before Sprint 7. Story points for USR-02, USR-03, USR-04, USR-12, USR-17 and USR-19 were estimated by the Scrum Master on 26 November 2026 and are not yet in Jira.

## 8. References

[1] Scrum Guide, https://scrumguides.org/scrum-guide.html

[2] Bloody-Roar source code, https://github.com/trongkhoidev/capstone1-bloody-roar (commit `ecbd513`)

[3] C1SE.25, Proposal (#2), Project Plan with Product Backlog and Sprint Backlog (#3), Architecture Design (#5), Test Plan (#7), Test Cases (#8)

[4] EIP-4361: Sign-In with Ethereum, https://eips.ethereum.org/EIPS/eip-4361

[5] EIP-712: Typed structured data hashing and signing, https://eips.ethereum.org/EIPS/eip-712

## Appendix A: Legacy Identifier Mapping

Document #12 v1.4 used FR-01 to FR-18 and USR-01 to USR-10. Use this crosswalk to map its IDs to the current ones.

Table 34: Legacy functional requirements

| Legacy functional requirement | Current entry |
| --- | --- |
| FR-01 | FR-01 |
| FR-02 | FR-03 |
| FR-03 | FR-05 |
| FR-04 | FR-06 |
| FR-05 | FR-07 |
| FR-06 | FR-10, FR-11 |
| FR-07 | FR-13 |
| FR-08 | FR-14 |
| FR-09 | FR-15, FR-16 |
| FR-10 | FR-18 |
| FR-11 | FR-20 |
| FR-12 | FR-21 |
| FR-13 | Out of scope (VI/EN) |
| FR-14 | FR-26 |
| FR-15 | FR-22 |
| FR-16 | FR-08, FR-19 |
| FR-17 | FR-12 |
| FR-18 | FR-02 |

Table 35: Legacy user stories

| Legacy user story | Current entry |
| --- | --- |
| USR-01 | USR-07 |
| USR-02 | USR-05 |
| USR-03 | USR-10, USR-11 |
| USR-04 | USR-13 |
| USR-05 | USR-14 |
| USR-06 | USR-15 |
| USR-07 | USR-18 |
| USR-08 | USR-19, USR-20 |
| USR-09 | Out of scope (VI/EN) |
| USR-10 | USR-26 |

