# Product Backlog and Sprint Backlog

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
| End Date | [DECISION: release date] |
| Defense Date | [DECISION: defense date] |
| Project Web URL | https://github.com/trongkhoidev/capstone1-bloody-roar |

## Document Name

Table 2: Document Name

| Item | Value |
| --- | --- |
| Title | Product Backlog and Sprint Backlog |
| File name | 3-ProductBacklog_SprintBacklog_BloodyRoar.md |
| Author | Khoi, Nguyen Trong |
| Date | 2026-11-25 |

## Revision History

Table 3: Revision History

| Version | Date | Comments | Author |
| --- | --- | --- | --- |
| 1.0 | 2026-11-25 | Added story traceability, sprint scope and burn-up data. | Khoi, Nguyen Trong |

## Document Approvals

Table 4: Document Approvals

| Approver | Signature | Date |
| --- | --- | --- |
| Khoi, Nguyen Trong |  |  |
| Kien, Nguyen Huu Tam |  |  |
| Hieu, Do Van |  |  |
| Han, Doan Thi Ngoc |  |  |
| Tram, Nguyen Thi Bao |  |  |

## Table of Contents

- [1. Product Backlog](#1-product-backlog)
- [2. Sprint Backlog](#2-sprint-backlog)
  - [2.1 Jira Sprint Date Mapping](#21-jira-sprint-date-mapping)
  - [2.2 Original Sprint 0 to 4](#22-original-sprint-0-to-4)
    - [2.2.1 Sprint 0 Foundation](#221-sprint-0-foundation)
    - [2.2.2 Sprint 1 Authentication and marketplace](#222-sprint-1-authentication-and-marketplace)
    - [2.2.3 Sprint 2 Escrow, chat and AI](#223-sprint-2-escrow-chat-and-ai)
    - [2.2.4 Sprint 3 Dispute, GitHub and analytics](#224-sprint-3-dispute-github-and-analytics)
    - [2.2.5 Sprint 4 Polish and deployment](#225-sprint-4-polish-and-deployment)
  - [2.3 Backend Re-baseline M0 to M6](#23-backend-re-baseline-m0-to-m6)
  - [2.4 November Follow-up](#24-november-follow-up)
- [3. Burn-up Data](#3-burn-up-data)

## LIST OF TABLES

- Table 1: Project Information
- Table 2: Document Name
- Table 3: Revision History
- Table 4: Document Approvals
- Table 5: Product backlog
- Table 6: Jira sprint date and baseline mapping
- Table 7: Sprint 0 Foundation
- Table 8: Sprint 1 Authentication and marketplace
- Table 9: Sprint 2 Escrow, chat and AI
- Table 10: Sprint 3 Dispute, GitHub and analytics
- Table 11: Sprint 4 Polish and deployment
- Table 12: Backend milestone scope
- Table 13: November Jira work
- Table 14: Jira sprint burn-up

## 1. Product Backlog

Jira project US was read on 26 November 2026. Jira sprint is the sprint field for the backlog and individual stories. Points and statuses describe the linked tickets. Historical hours are task-level estimates.

Table 5: Product backlog

| Jira key | User story | FR | Priority | Estimate | Sprint | Status |
| --- | --- | --- | --- | --- | --- | --- |
| US-67 | USR-01 Wallet sign-in and sessions | FR-01 | Must | 5 SP (Jira) | Jira Sprint 1 | Done (Jira) |
| US-106 | USR-02 Google sign-in | FR-02 | Could | Unestimated | Jira Sprint 7 | To Do (Jira) |
| None | USR-03 Personal profile | FR-03 | Must | 2 h each for S1-AUTH-06 and S1-MKP-17 (historical task estimates) | Unscheduled in Jira | No Jira ticket; implemented in code (`apps/web/src/graphql/modules/user/user.module.ts`) |
| None | USR-04 Public profiles | FR-04 | Should | 1 h for S1-AUTH-05 (historical task estimate) | Unscheduled in Jira | No Jira ticket; implemented in code (`apps/web/src/components/profile/public-profile-view.tsx`) |
| US-109 | USR-05 Marketplace browsing | FR-05 | Must | 5 SP (Jira) | Jira Sprint 1 | Done (Jira) |
| US-125 | USR-06 Issue details and public comments | FR-06 | Must | 5 SP (Jira) | Jira Sprint 2 | Done (Jira) |
| US-125 | USR-07 Issue creation | FR-07 | Must | 5 SP (Jira) | Jira Sprint 2 | Done (Jira) |
| US-128 | USR-08 AI acceptance criteria | FR-08 | Should | 5 SP (Jira) | Jira Sprint 3 | Done (Jira) |
| US-78 | USR-09 Source snapshot and test run | FR-09 | Should | 8 SP (Jira) | Jira Sprint 6 | Done (Jira) |
| US-79 | USR-10 Applications and pre-hire inbox | FR-10 | Must | 5 SP (Jira) | Jira Sprint 6 | Done (Jira) |
| US-144 | USR-11 Developer selection and funding reservation | FR-11 | Must | 5 SP (Jira) | Jira Sprint 5 | Done (Jira) |
| US-107 | USR-12 Similar issues and reuse pricing | FR-12 | Should | Unestimated | Jira Sprint 9 | To Do (Jira) |
| US-108 | USR-12 Similar issues and reuse pricing | FR-12 | Should | Unestimated | Jira Sprint 9 | To Do (Jira) |
| US-145 | USR-13 EIP-712 funding and USDC escrow | FR-13 | Must | 5 SP (Jira) | Jira Sprint 5 | Done (Jira) |
| US-129 | USR-14 Workroom chat and AI Guard | FR-14 | Must | 5 SP (Jira) | Jira Sprint 3 | Done (Jira) |
| US-147 | USR-15 Submission and approval | FR-15 | Must | 5 SP (Jira) | Jira Sprint 5 | Done (Jira) |
| US-77 | USR-16 Timeouts and claims | FR-16 | Must | 5 SP (Jira) | Jira Sprint 6 | Done (Jira) |
| None | USR-17 Mutual settlement | FR-17 | Must | 1 h for S2-ESC-10 (historical task estimate) | Unscheduled in Jira | No Jira ticket; implemented in code (`apps/web/src/graphql/modules/escrow/settlement.module.ts`) |
| US-73 | USR-18 Disputes and evidence | FR-18 | Must | 5 SP (Jira) | Jira Sprint 6 | Done (Jira) |
| None | USR-19 Advisory dispute analysis | FR-19 | Should | 2 h for S3-AI-07 (older design task estimate) | Unscheduled in Jira | No Jira ticket; implemented in code (`apps/web/src/graphql/modules/dispute/dispute.module.ts`) |
| US-151 | USR-20 Ruling and challenge | FR-20 | Must | 5 SP (Jira) | Jira Sprint 6 | Done (Jira) |
| US-130 | USR-21 In-app notifications | FR-21 | Must | 5 SP (Jira) | Jira Sprint 3 | Done (Jira) |
| US-137 | USR-22 GitHub OAuth and webhook | FR-22 | Should | 3 SP (Jira) | Jira Sprint 4 | Done (Jira) |
| US-149 | USR-23 Developer review | FR-23 | Should | 3 SP (Jira) | Jira Sprint 5 | Done (Jira) |
| US-70 | USR-24 User dashboards | FR-24 | Must | 5 SP (Jira) | Jira Sprint 3 | Done (Jira) |
| US-154 | USR-25 Moderation and reconciliation | FR-25 | Must | 3 SP (Jira) | Jira Sprint 6 | Done (Jira) |
| US-76 | USR-26 Responsive layout and dark mode | FR-26 | Must | 5 SP (Jira) | Jira Sprint 5 | Done (Jira) |

The Jira summary search found related profile design (US-127) and developer rating (US-149). Those tickets cover separate work from the implemented profile stories listed here.

US-78 covers the implemented Docker worker sandbox and its SourceSnapshot and TestRun records. [DECISION: confirm sandbox wording]

Google sign-in, similar-issue detection, reuse pricing and the D-33 fee model merged to `origin/main` in PR #34 (`f0309a7`). Jira still lists US-106, US-107 and US-108 as To Do.

## 2. Sprint Backlog

### 2.1 Jira Sprint Date Mapping

Dates use Asia/Ho_Chi_Minh and the Jira board schedule. Overlaps compare calendar dates.

Table 6: Jira sprint date and baseline mapping

| Sprint | Jira start | Jira end | Overlapping original sprints | Overlapping re-baseline |
| --- | --- | --- | --- | --- |
| Jira Sprint 1 | 2026-08-18 | 2026-08-31 | Sprint 0 (18 Aug–31 Aug) | None |
| Jira Sprint 2 | 2026-09-01 | 2026-09-14 | Sprint 1 (01 Sep–14 Sep) | None |
| Jira Sprint 3 | 2026-09-15 | 2026-09-28 | Sprint 2 (15 Sep–28 Sep) | M0 (28 Sep–04 Oct) |
| Jira Sprint 4 | 2026-09-29 | 2026-10-12 | Sprint 3 (29 Sep–12 Oct) | M0 (28 Sep–04 Oct), M1 (05 Oct–11 Oct), M2 (12 Oct–18 Oct) |
| Jira Sprint 5 | 2026-10-13 | 2026-10-26 | Sprint 4 (13 Oct–26 Oct) | M2 (12 Oct–18 Oct), M3 (19 Oct–25 Oct), M4 (26 Oct–01 Nov) |
| Jira Sprint 6 | 2026-10-27 | 2026-11-15 | None | M4 (26 Oct–01 Nov), M5 (02 Nov–08 Nov), M6 (09 Nov–15 Nov) |
| Jira Sprint 7 | 2026-11-18 | 2026-11-25 | None | None |
| Jira Sprint 8 | 2026-11-26 | 2026-12-05 | None | None |
| Jira Sprint 9 | 2026-12-06 | 2026-12-15 | None | None |

### 2.2 Original Sprint 0 to 4

The WBS in the submitted Project Plan §4.1 supplies the baseline scope, item IDs and owners. The evidence column records progress in git and the submitted plan. [TO VERIFY: original sprint WBS completion by item in historical sprint reviews]

#### 2.2.1 Sprint 0 Foundation

Planned 18–31 Aug 2026. Scaffold appears in 97e5a26. Design integration came later.

Table 7: Sprint 0 Foundation

| WBS | Planned item | Owner | Estimate | Current evidence |
| --- | --- | --- | --- | --- |
| 1.1 | Requirements analysis and mentor guidance | Team | 30 h | Completion unrecorded |
| 1.2 | Create proposal document | Khoi, Team | 40 h | Completion unrecorded |
| 1.3 | Monorepo (Bun), Prisma schema, Next.js custom server | Khoi, Hieu | 50 h | Core scaffold in 97e5a26; Jira US-66, US-117 and US-118 Done |
| 1.4 | Hardhat environment and design system | Kien, Han, Tram | 40 h | Hardhat setup and design tasks in Jira US-121 and US-122, Done |
| 1.5 | Review and sign-off of Sprint 0 | Team | 30 h | Completion unrecorded |

#### 2.2.2 Sprint 1 Authentication and marketplace

Planned 1–14 Sep 2026. Marketplace merged in PR #6. Escrow integration continued after the window.

Table 8: Sprint 1 Authentication and marketplace

| WBS | Planned item | Owner | Estimate | Current evidence |
| --- | --- | --- | --- | --- |
| 2.1 | Thirdweb SIWE login and sessions | Khoi, Hieu | 40 h | Jira US-67 and US-112 Done |
| 2.2 | Issue CRUD and marketplace listing | Hieu | 50 h | PR #6 merged; Jira US-109 Done |
| 2.3 | Apply and assign flows | Hieu | 40 h | Jira US-124 Done; selection and reservation in US-144, Done |
| 2.4 | Escrow smart contract v1 with contract tests | Kien | 60 h | Contract state machine in Jira US-126, Done |
| 2.5 | Sprint review and retrospective | Team | 10 h | Completion unrecorded |

#### 2.2.3 Sprint 2 Escrow, chat and AI

Planned 15–28 Sep 2026. Chat source appears in 725aabf. Worker integration came later.

Table 9: Sprint 2 Escrow, chat and AI

| WBS | Planned item | Owner | Estimate | Current evidence |
| --- | --- | --- | --- | --- |
| 3.1 | On-chain escrow integration (EIP-712 funding and deposit) | Kien, Khoi | 50 h | Funding and local harness in Jira US-145 and US-146, Done |
| 3.2 | Socket.io real-time chat with rooms and history | Khoi | 40 h | Jira US-68 and US-131 Done |
| 3.3 | AI Guard for secrets (local checks and optional model scanning) | Khoi | 40 h | Jira US-129 Done |
| 3.4 | AI test case generator (given/when/then) | Khoi | 30 h | Initial generator in Jira US-128, Done |
| 3.5 | Model router with provider fallback | Khoi | 30 h | Model router in Jira US-128, Done |
| 3.6 | Sprint review and retrospective | Team | 10 h | Completion unrecorded |

#### 2.2.4 Sprint 3 Dispute, GitHub and analytics

Planned 29 Sep–12 Oct 2026. Dispute and GitHub workflow work continued after the window.

Table 10: Sprint 3 Dispute, GitHub and analytics

| WBS | Planned item | Owner | Estimate | Current evidence |
| --- | --- | --- | --- | --- |
| 4.1 | Advisory AI dispute analysis | Khoi | 50 h | Advisory analysis resolver on origin/main |
| 4.2 | Dispute workflow and admin review | Hieu, Kien | 40 h | Jira US-73, US-151 and US-154 Done |
| 4.3 | GitHub OAuth and GitHub App webhook | Hieu | 40 h | OAuth fixes in Jira US-137, Done; webhook implementation in source |
| 4.4 | Notifications | Hieu | 30 h | Jira US-130 Done |
| 4.5 | Basic analytics and admin dashboard | Han, Tram | 30 h | Jira US-70 Done |
| 4.6 | Sprint review and retrospective | Team | 10 h | Completion unrecorded |

#### 2.2.5 Sprint 4 Polish and deployment

Planned 13–26 Oct 2026. Dark theme appears in 4bd9b04. CI workflows appear in fc1c2b1 after the window. Current testnet rollout remains open in US-102.

Table 11: Sprint 4 Polish and deployment

| WBS | Planned item | Owner | Estimate | Current evidence |
| --- | --- | --- | --- | --- |
| 5.1 | CI/CD with GitHub Actions | Khoi | 40 h | Workflow configuration in fc1c2b1; Jira US-140 Done |
| 5.2 | Contract audit and fixes | Kien | 40 h | Contract hardening in Jira US-114, Done; audit completion unverified |
| 5.3 | Foundry fuzz and invariant tests | Kien | 30 h | Completion unrecorded |
| 5.4 | Responsive UI polish and dark mode | Han, Tram | 30 h | UI update in Jira US-76, Done |
| 5.5 | Production deployment (Railway) and smoke test | Khoi, Kien | 40 h | Deploy tooling in Jira US-71, Done; current testnet rollout US-102 To Do |
| 5.6 | Sprint review and documentation | Team | 20 h | Completion unrecorded |

Historical code and Jira evidence can confirm individual work. These Jira items are labelled Done: US-66, US-117, US-118 and US-121 for the core Sprint 0 scaffold, US-67, US-109 and US-124 for Sprint 1 scope, US-128 and US-129 for AI in Sprint 2, US-130 and US-137 for parts of Sprint 3, and US-76 and US-140 for parts of Sprint 4. Historical review and sign-off items require the original records.

### 2.3 Backend Re-baseline M0 to M6

Planned BE item counts and owners come from the repository Sprint Backlog. Grouped topics summarize the milestone work. Git evidence indicates source progress. [TO VERIFY: milestone item completion and acceptance records in milestone reviews]

Table 12: Backend milestone scope

| Milestone | Planned dates (2026) | Goal | Items | Owners | Count | Status and evidence |
| --- | --- | --- | --- | --- | --- | --- |
| M0 | 28 Sep–4 Oct | Foundation and debt cleanup | Branch sync, test setup, proposal corrections | Khoi, Kien, Hieu, Han | 10 | Core scaffold and local dev materials exist. Exact milestone closure unverified. |
| M1 | 5–11 Oct | Data model, deploy and plumbing | Lifecycle data, contract setup, deployment | Hieu, Khoi, Kien, Han | 13 | Lifecycle schema commit 1fd9aec. US-102 tracks current testnet deployment. |
| M2 | 12–18 Oct | Indexer and funding | Checkpoint, projection, intent, reservation and deposits | Khoi, Hieu, Kien, Han | 17 | Indexer and reservation jobs are present. Jira US-72, US-144 and US-145 are Done. |
| M3 | 19–25 Oct | Submission and money exits | Submission, release, timeouts, claim and settlement | Hieu, Khoi, Han | 16 | Release and claim code exists. US-100 records reviewed-hash release as In Review. |
| M4 | 26 Oct–1 Nov | Dispute and Safe | Evidence, ruling, challenge and Safe signing | Hieu, Kien, Khoi, Han | 10 | US-73 and US-151 are Done. Current deployment and rehearsal evidence is pending. |
| M5 | 2–8 Nov | Operations and acceptance | Reconciliation, alerts, acceptance and smoke tests | Khoi, Han, Tram, Kien, Hieu | 11 | Reconciler in eb13815. US-58 release verification is To Do. |
| M6 | 9–15 Nov | Optional AI v1 | Optional AI scope under D-32 | No owner recorded | 0 | No BE items sized. AI Guard, criteria generation and advisory analysis exist. Platform Assistant and Knowledge Base are deferred. |

### 2.4 November Follow-up

Table 13: November Jira work

| Item | Goal | Owner in Jira | Sprint | Status | Code evidence |
| --- | --- | --- | --- | --- | --- |
| US-106 | Google sign-in | trongkhoidev | Jira Sprint 7 | To Do | Merged to `origin/main` in PR #34 |
| US-107 | Detect similar completed issues | trongkhoidev | Jira Sprint 9 | To Do | Merged to `origin/main` in PR #34 |
| US-108 | Apply at 50% of bounty for eligible reuse | trongkhoidev | Jira Sprint 9 | To Do | Merged to `origin/main` in PR #34 |

## 3. Burn-up Data

Unit: items. Some Jira issues have no story-point estimate. Cumulative scope is the number of distinct tickets assigned to the current or an earlier Jira sprint in this snapshot. Each completed count uses Jira `resolutiondate` at or before that sprint’s scheduled end, in Asia/Ho_Chi_Minh. Jira change history would be required to reconstruct past scope changes. Several older Jira sprints were administratively closed on 25 November. Their end-of-sprint counts use their original scheduled dates.

Table 14: Jira sprint burn-up

| Sprint | Scheduled end (UTC+7) | Cumulative scope | Cumulative resolved by end |
| --- | --- | --- | --- |
| Jira Sprint 1 | 31 Aug 2026 18:00 | 10 | 0 |
| Jira Sprint 2 | 14 Sep 2026 18:00 | 19 | 0 |
| Jira Sprint 3 | 28 Sep 2026 18:00 | 28 | 0 |
| Jira Sprint 4 | 12 Oct 2026 18:00 | 39 | 0 |
| Jira Sprint 5 | 26 Oct 2026 18:00 | 49 | 0 |
| Jira Sprint 6 | 15 Nov 2026 18:00 | 64 | 15 |
| Jira Sprint 7 | 25 Nov 2026 07:21 | 86 | 23 |
| Jira Sprint 8 | 05 Dec 2026 18:00 | 101 | Future cutoff |
| Jira Sprint 9 | 15 Dec 2026 18:00 | 118 | Future cutoff |

At the 26 November 2026 snapshot, 73 of 118 tickets assigned to any of these Jira sprints had a recorded resolution. Future sprint rows show known scope and have no end-of-sprint result yet.

![Jira sprint burn-up](../../../plan/khoi/15-sprint-burn-up.png)
