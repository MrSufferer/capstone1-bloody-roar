# Project Plan Changes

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
| Title | Project Plan |
| File name | 3. C1SE25_ProjectPlan_BloodyRoar_ver1.1.docx |
| Author | Khoi, Nguyen Trong |
| Date | 2026-11-25 |

## Revision History

Table 3: Revision History

| Version | Date | Comments | Author |
| --- | --- | --- | --- |
| 1.3 | 2026-11-25 | Updated status, schedule and deliverables. | Khoi, Nguyen Trong |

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

- [1. Word Change List](#1-word-change-list)
  - [1.1 Front Matter Order](#11-front-matter-order)
  - [1.2 Project Information Dates](#12-project-information-dates)
  - [1.3 Section 1.1 Purpose](#13-section-11-purpose)
  - [1.4 Section 1.3 Actors](#14-section-13-actors)
  - [1.5 Section 1.5 Scope Changes](#15-section-15-scope-changes)
  - [1.6 Section 4.1 Timeline](#16-section-41-timeline)
  - [1.7 Section 4.2 Status Against the Plan](#17-section-42-status-against-the-plan)
  - [1.8 Section 4.3 Actual Cost](#18-section-43-actual-cost)
  - [1.9 Section 5 Risk Status](#19-section-5-risk-status)
  - [1.10 Section 6 Deliverables](#110-section-6-deliverables)

## LIST OF TABLES

- Table 1: Project Information
- Table 2: Document Name
- Table 3: Revision History
- Table 4: Document Approvals
- Table 5: Section 4.2 Status Against the Plan
- Table 6: Project deliverables

## 1. Word Change List

### 1.1 Front Matter Order

Current text

> DOCUMENT APPROVALS
> REVISION HISTORY

Replacement

Use Project Information, Document Name, Revision History, Document Approvals, Table of Contents, in that order. Retain the Document Name table and update the fields from this change list. Append the 2026-11-25 revision row shown above. Preserve existing approval entries and refresh the Table of Contents.

### 1.2 Project Information Dates

Current text

> Start Date | 18 Aug 2026 | End Date | 30 Oct 2026

Replacement

Keep 18 Aug 2026 as the start. Set the end date to [DECISION: release date]. Add Defense Date with [DECISION: defense date].

### 1.3 Section 1.1 Purpose

Current text

> This document summarizes the objectives of Bloody-Roar, the division of work, the major milestones, the required resources, the schedule and the budget. It uses proposal version 1.1 as the baseline and reports the status of the work on 4 November 2026.

Replacement

This document records project objectives, responsibilities, milestones, resources, schedule and budget. Proposal v1.1 is the planning baseline. Progress evidence is current to 26 November 2026.

### 1.4 Section 1.3 Actors

Current text

> The project supports three kinds of users:

Replacement

Replace the three role bullets with Guest, User, Admin and Arbiter Safe. A Guest browses public issues. A User acts as client on issues they post and as developer on issues they take. Admin moderates and drafts rulings. The 2-of-3 Arbiter Safe signs rulings. See D-21 and Requirements (#4).

### 1.5 Section 1.5 Scope Changes

Current text

> EAS reputation moves to version 1.5, and the Docker sandbox moves to version 2.
> Added after the re-baseline (November 2026): similar-issue detection, so the developer of a matching completed issue is notified and may apply at a reuse price of 50% of the bounty (US-107, US-108); AI acceptance-test generation from the issue description; and Google sign-in through a Thirdweb in-app wallet. These are listed as FR-16 to FR-18 in the SRS.

Replacement

EAS reputation is deferred to v1.5. The worker implements a Docker runner using SourceSnapshot and TestRun (FR-09). [DECISION: confirm sandbox wording]

November work adds Google sign-in through a Thirdweb in-app wallet (US-106, FR-02), detection of matching completed issues (US-107, FR-12), and reuse pricing at 50% of the listed bounty for the original developer (US-108, FR-12). Commit `9c2a606` also implements the D-33 fee change. PR #34 merged that commit to main on 25 November. Jira still lists the three tickets as To Do on 26 November. AI acceptance-criteria drafting is FR-08. See Requirements (#4).

### 1.6 Section 4.1 Timeline

Current text

> 6 | Final Release & Defense | 27/10/2026 | 30/10/2026 | 60 | Team
> The window from 18 August to 30 October is 74 calendar days. Five members at three hours per day give a capacity of 1,110 hours. The planned 1,050 hours fit that capacity and leave 60 hours as a buffer. Each phase is planned within the capacity of its own dates.

Replacement

Label the table as the original planning baseline. Keep the baseline dates, estimate and capacity. Replace any unqualified current release or defense dates with the values from Project Information. Add this timeline. Check the companion Sprint Backlog for M0–M6 items and November work.

```mermaid
gantt
    title Bloody-Roar original schedule and backend re-baseline
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    section Original baseline
    Sprint 0 Foundation : 2026-08-18, 14d
    Sprint 1 Auth and marketplace : 2026-09-01, 14d
    Sprint 2 Escrow chat and AI : 2026-09-15, 14d
    Sprint 3 Dispute and GitHub : 2026-09-29, 14d
    Sprint 4 Polish and deploy : 2026-10-13, 14d
    Original release and defense window : 2026-10-27, 4d
    section Backend re-baseline
    M0 Foundation : 2026-09-28, 7d
    M1 Data and plumbing : 2026-10-05, 7d
    M2 Indexer and funding : 2026-10-12, 7d
    M3 Submission and payouts : 2026-10-19, 7d
    M4 Dispute and Safe : 2026-10-26, 7d
    M5 Operations and acceptance : 2026-11-02, 7d
    M6 Optional AI : 2026-11-09, 7d
    section November implementation
    Google sign-in, reuse and fee change merged (PR 34) : milestone, 2026-11-25, 0d
```

### 1.7 Section 4.2 Status Against the Plan

Current text

> 4.2. Status Against the Plan (4 November 2026)
> Table 6. Status against the plan on 4 November 2026
> Release & defense | 27–30 Oct | Open. The planned end date has passed. | 216 of 357 commits fall on 27–30 Oct. No commits reached main between 6 and 24 Oct.

Replacement

Use “Status Against the Plan (26 November 2026)” for the section and table. The fetched `origin/main` at `ecbd513` contains 454 commits and 19 first-parent PR merges through #38. See Management §4 for the counting method.

Table 5: Section 4.2 Status Against the Plan

| Sprint | Baseline dates | Status and evidence on 26 November 2026 |
| --- | --- | --- |
| Sprint 0 Foundation | 18–31 Aug | Scaffold appears in 97e5a26. Design integration came later. |
| Sprint 1 Authentication and marketplace | 1–14 Sep | Marketplace merged in PR #6. Escrow integration continued after the window. |
| Sprint 2 Escrow, chat and AI | 15–28 Sep | Chat source appears in 725aabf. Worker integration came later. |
| Sprint 3 Dispute, GitHub and analytics | 29 Sep–12 Oct | Dispute and GitHub workflow work continued after the window. |
| Sprint 4 Polish and deployment | 13–26 Oct | Dark theme appears in 4bd9b04. CI workflows appear in fc1c2b1 after the window. Current testnet rollout remains open in US-102. |
| Re-baseline M0–M6 | 28 Sep–15 Nov | Core escrow worker and reconciler are in git (eb13815). PR #24 added the November workroom and verification changes. On main, PR #32 integrated the escrow fixes, PR #35 added checkpoint cold-start work, and PRs #36 and #37 updated chat checks. See companion Sprint Backlog for milestone status. |
| November follow-up | 25–26 Nov | PR #34 merged US-106, US-107, US-108 and D-33. PR #38 refined the issue detail flow. Jira still shows US-106, US-107 and US-108 as To Do. |
| Release and defense | 27–30 Oct (original baseline) | Current dates are pending. US-102 tracks deployment on Base Sepolia. [TO VERIFY: current escrow deployment manifest, BaseScan verification and Arbiter Safe rehearsal for the release contract] |

### 1.8 Section 4.3 Actual Cost

Current text

> Actual cost on 4 November 2026: the team time log (docs/management/time-log.csv) has no entries yet. Actual hours and cloud and AI spend will be reported in the final report.

Replacement

On 26 November, the time log contains its header and no work sessions. [TO VERIFY: time log empty] Each member records their sessions in `docs/management/time-log.csv`. Calculate actual labor using the Table 7 rates after hours are recorded. [TO VERIFY: actual cloud and AI expense records]

### 1.9 Section 5 Risk Status

Current text

> Status (4 Nov 2026)
> Steep learning curve and scope creep | EIP-712, SIWE and multi-agent AI could make the team fall behind the 10-week schedule. | M | H | Follow Scrum and the MVP order. Deliver the escrow and the marketplace first. | Occurred. The planned end (30 Oct) has passed, and about 60% of commits landed on 27–30 Oct. Scope changes are in Section 1.5.
> AI Guard failure | AI Guard fails to catch and redact secrets or PII in chat. | H | L | Combine regex patterns with LLM scanning, and warn users not to share secrets. | Partly mitigated. Not re-tested for this plan.

Replacement

Change the status column to “Status at 26 Nov 2026” for rows updated now. Preserve the date of older observations on rows using historical evidence. Schedule risk occurred. The original window passed and §4.2 gives the latest evidence. For the AI Guard risk, state that local checks and optional model scanning are in code. [TO VERIFY: current AI Guard evaluation results in the test report]

### 1.10 Section 6 Deliverables

Current text

> No. | Document | Deadline | File Name
> 1 | Proposal Document (version 1.1) | 06-Sep-2026 | C1SE25-Proposal_Bloody-Roar.docx
> 4 | Final release and defense | 30-Oct-2026 (baseline) | Repository: https://github.com/trongkhoidev/capstone1-bloody-roar

Replacement

Use the team assignments in the 25 November gap analysis §7. Use the current release and defense dates from Project Information when confirmed.

Table 6: Project deliverables

| No. | Deliverable | Owner |
| --- | --- | --- |
| #1 | Final Report Submission | Hieu, Do Van |
| #2 | Proposal | Khoi, Nguyen Trong |
| #3 | Project Plan and Product/Sprint Backlog | Khoi, Nguyen Trong |
| #4 | Requirements and User Stories | Khoi, Nguyen Trong |
| #5 | Architecture, Database and Algorithm Design | Kien, Nguyen Huu Tam |
| #6 | UI Design | Hieu, Do Van |
| #7 | Test Plan | Han, Doan Thi Ngoc |
| #8 | Test Cases and Test Data | Han, Doan Thi Ngoc |
| #9 | Test Report and Bug Report | Han, Doan Thi Ngoc |
| #10 | Management and Meeting Minutes | Khoi, Nguyen Trong |
| #11 | Code Standards | Kien, Nguyen Huu Tam |
| #12 | Reflection and 360 Peer Evaluation | Tram, Nguyen Thi Bao |
| #13 | Technical Report | Hieu, Do Van |
| #14 | Source Code | Kien, Nguyen Huu Tam |
| #15 | Revised Documents and Defense Slides | Tram, Nguyen Thi Bao |

