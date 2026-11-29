# Proposal Changes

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
| Title | Proposal |
| File name | 2. C1SE25-Proposal_Bloody-Roar.docx |
| Author | Khoi, Nguyen Trong |
| Date | 2026-11-25 |

## Revision History

Table 3: Revision History

| Version | Date | Comments | Author |
| --- | --- | --- | --- |
| 1.3 | 2026-11-25 | Updated scope, constraints and course sections. | Khoi, Nguyen Trong |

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
  - [1.3 Project Web URL](#13-project-web-url)
  - [1.4 Section 2.1 Business Need](#14-section-21-business-need)
  - [1.5 Section 2.2 AI Guard](#15-section-22-ai-guard)
  - [1.6 Section 3 Related Works](#16-section-3-related-works)
  - [1.7 Section 4.3 Technical Constraints](#17-section-43-technical-constraints)
  - [1.8 Sections 5 and 6 Plan and Deliverables](#18-sections-5-and-6-plan-and-deliverables)
  - [1.9 Section 7 Economic and Cultural](#19-section-7-economic-and-cultural)
  - [1.10 Section 7 Other Acceptance Wording](#110-section-7-other-acceptance-wording)
  - [1.11 Sections 8 and 9 Conclusion and References](#111-sections-8-and-9-conclusion-and-references)
- [2. New Proposal Sections](#2-new-proposal-sections)
  - [2.1 Related Works or Projects on the Market](#21-related-works-or-projects-on-the-market)
  - [2.2 Objectives and Deliverables](#22-objectives-and-deliverables)
  - [2.3 Methodology and Tools](#23-methodology-and-tools)
    - [2.3.1 Tools and Technologies](#231-tools-and-technologies)
    - [2.3.2 Development Methodology](#232-development-methodology)
  - [2.4 Project Team](#24-project-team)
  - [2.5 Budget and Resources](#25-budget-and-resources)
  - [2.6 Description of Product Requirements](#26-description-of-product-requirements)
    - [2.6.1 Brief Description](#261-brief-description)
    - [2.6.2 Requirements](#262-requirements)

## LIST OF TABLES

- Table 1: Project Information
- Table 2: Document Name
- Table 3: Revision History
- Table 4: Document Approvals
- Table 5: Economic and cultural constraints
- Table 6: Related works
- Table 7: Objectives and deliverables
- Table 8: Tools and technologies
- Table 9: Project team

## 1. Word Change List

### 1.1 Front Matter Order

Current text

> DOCUMENT APPROVALS
> REVISION HISTORY

Replacement

Use Project Information, Document Name, Revision History, Document Approvals, Table of Contents, in that order. Insert the Document Name table from this change list. Append the 2026-11-25 revision row shown above. Preserve existing approval entries and refresh the Table of Contents.

### 1.2 Project Information Dates

Current text

> Start Date | 18 Aug 2026 | End Date | 30 Oct 2026

Replacement

Keep 18 Aug 2026 as the start. Set the end date to [DECISION: release date]. Add Defense Date with [DECISION: defense date].

### 1.3 Project Web URL

Current text

> Project Web URL |

Replacement

https://github.com/trongkhoidev/capstone1-bloody-roar

### 1.4 Section 2.1 Business Need

Current text

> No fee taken from the Developer’s payout: traditional platforms (Upwork, Fiverr, Freelancer) keep 10–20% of what the freelancer earns. Bloody-Roar charges the Client a 10% fee on top of the bounty instead.
> Automated protection against accidental leaks of API keys, private keys, or PII in chat rooms (60% of developers express concerns about leaking secrets).

Replacement

D-33 reached main through PR #34. Clients fund a bounty and its 10% deposit fee. The contract charges the fee on the developer share and returns unused fees to the client. The workroom checks messages for supported credential and personal-data patterns before posting them.

### 1.5 Section 2.2 AI Guard

Current text

> AI Guard: Automatically redacts sensitive data (API keys, PII) in real-time chats using 20+ Regex patterns and LLM scanning.

Replacement

AI Guard checks workroom messages before posting. The scanner has 21 local rules, comprising 20 regex patterns and one BIP-39 seed-phrase check. The optional model can mask additional spans when configured.

### 1.6 Section 3 Related Works

Current text

> 3. Current Status of Art
> Feature | Bloody-Roar | Upwork | Gitcoin | TalentLayer

Replacement

Replace the section and its comparison table with Related Works or Projects on the Market below.

### 1.7 Section 4.3 Technical Constraints

Current text

> Library/Framework: Next.js 14+ App Router, Tailwind CSS v4, shadcn/ui, Vercel AI SDK, Hardhat, OpenZeppelin v5.
> Team Management: GitHub Projects, Discord.
> Time: The project must be completed within 10 weeks (5 Sprints)..
> These features are not available in the first version of the product.

Replacement

Use the full Methodology and Tools text below for the stack and tools. Delete the dangling sentence. The original plan used five two-week sprints and a four-day release and defense window. Project Plan (#3) records the re-baseline and the release and defense decisions.

### 1.8 Sections 5 and 6 Plan and Deliverables

Current text

> 3. | Sprint 2: Escrow, Chat & AI | Escrow E2E integration on-chain, Socket.io real-time chat, AI Guard (Regex + LLM) for secrets, and AI Test Gen.
> 5. | Sprint 4: Polish & Deploy | CI/CD (GitHub Actions), fuzz and invariant tests, contract audit, responsive UI polish, and production deployment on Railway.
> 6 | Final Release & Defense | 4 days | 27 Oct 2026 | 30 Oct 2026

Replacement

In the sprint table, update Sprint 2 to “Escrow integration, Socket.IO workroom chat, AI Guard local checks with optional model scanning, and draft acceptance criteria.” Update Sprint 4 to “CI, contract security checks, responsive UI, and testnet deployment and smoke-test targets.” Label 27–30 October as the original baseline. Enter the current release and defense dates from Project Information when decided.

### 1.9 Section 7 Economic and Cultural

Current text

> Economic | The platform keeps the developer's full payout, unlike traditional platforms that take 10–20% from the freelancer. | Clients pay a 10% platform fee on top of the bounty: a 100 USDC bounty costs the client 110 USDC. Developers receive the full bounty and pay no fee. Free-tier AI models through an OpenAI-compatible router keep operating costs low.
> Cultural | The platform targets a global audience. | UI is designed with scalable i18n principles for future localization into Vietnamese and other languages. Currently defaults to English.

Replacement

Table 5: Economic and cultural constraints

| Constraint | Description | Guidelines for Acceptance |
| --- | --- | --- |
| Economic | Deposit is the agreed bounty principal plus 10%. Budget includes planned cloud and AI costs. | For a 100 USDC bounty, deposit 110 USDC. Assess the 10% fee on the developer share. A full refund returns 110 USDC to the client. Use configured AI providers within the project budget. |
| Cultural | The release interface is English. | The Vietnamese and English switch is deferred to v1.5. |

### 1.10 Section 7 Other Acceptance Wording

Current text

> Deploying on Base Sepolia (L2) drastically reduces the carbon footprint and energy consumption compared to L1 Proof-of-Work chains.
> The application includes a modern UI with full Dark Mode support to protect users’ vision during extended work hours.

Replacement

Keep the Environmental, Ethical, Public health and safety, Social and Global, and Sustainability rows. In Environmental state “Escrow is testnet-only.” For safety state “Offer dark mode and readable controls.” For Ethical describe supported checks and storage of redacted chat text. For Social and Global describe an internet connection and wallet or Google sign-in. For Sustainability describe the Bun workspace separation and documented local setup.

### 1.11 Sections 8 and 9 Conclusion and References

Current text

> Bloody-Roar creates a secure, trustless environment that promises to revolutionize the freelance marketplace. By combining Smart Contract escrows with advanced Artificial Intelligence agents, the platform pays developers their full bounty, protects user privacy and gives the Admin an evidence-based analysis of each dispute. The project is expected to be completed within 10 weeks at an estimated effort cost of not more than $2670, providing a robust, highly competitive solution for clients and developers globally.
> [2]. Vercel AI SDK Documentation: https://sdk.vercel.ai/docs 
> [4]. Du, Y., et al. (2023). Improving Factuality and Reasoning in Language Models through Multiagent Debate. arXiv:2305.14325. 

Replacement

Bloody-Roar records bounty agreements and payments in USDC escrow. It provides chat secret masking, draft acceptance criteria and advisory dispute analysis. The estimated budget is USD 2,670. The Project Plan records the baseline schedule, later scope changes and pending release dates. Remove the Vercel AI SDK and multiagent debate entries. Keep EAS only as a deferred-scope reference.

## 2. New Proposal Sections

### 2.1 Related Works or Projects on the Market

The submitted proposal names Upwork, Gitcoin and TalentLayer as comparison projects. They are reference points for how a marketplace presents work, payment terms and dispute handling. This project focuses on the workflow below.

Table 6: Related works

| Comparison area | Bloody-Roar scope | Other projects |
| --- | --- | --- |
| Work and payment | Publish a software bounty, select a developer and fund the agreed USDC terms. | Upwork, Gitcoin and TalentLayer are named in the original Proposal §3. [TO VERIFY: primary project references for external payment and dispute comparisons] |
| Fees and secret sharing | Charge the client a 10% fee on the developer share and check workroom chat for supported secrets. | Omit the original 10–20% fee comparison and the 60% developer-concern statistic unless supported. [TO VERIFY: source] |

### 2.2 Objectives and Deliverables

Table 7: Objectives and deliverables

| Objective | Deliverable |
| --- | --- |
| Let a User post or apply to a software bounty from the same account. | Marketplace, issue posting, applicant selection and dashboard. |
| Give both parties clear payment, refund and dispute rules. | USDC contract, wallet funding and claims, worker event projection, and a 2-of-3 Arbiter Safe for rulings. |
| Clarify what counts as a completed submission. | Acceptance criteria, workroom, source snapshot and test run, submissions and client review. |
| Provide capstone evidence for review. | Requirements, project and sprint plans, architecture, UI design, tests, management records, technical report, source code and defense materials. See document #3 for the deliverables index. |

### 2.3 Methodology and Tools

#### 2.3.1 Tools and Technologies

Table 8: Tools and technologies

| Area | Tools and use |
| --- | --- |
| Web | Bun and TypeScript. Next.js 14 App Router, React 18, Tailwind 4, Radix, TanStack Query and Zustand. React Hook Form is installed and has no imports in web source. |
| Server | GraphQL Yoga and Pothos for GraphQL, Socket.IO for chat, Thirdweb for wallet sign-in and Google sign-in (merged to main in PR #34). |
| Data | PostgreSQL 16 with Prisma, private S3-compatible storage and a Postgres-backed worker. |
| Escrow | Solidity 0.8.24, OpenZeppelin v5 and Hardhat with the optimizer set to 200 runs, viaIR and Cancun. Local Hardhat chain ID is 31337 and Base Sepolia chain ID is 84532. Use USDC with 6 decimals. The escrow is non-upgradeable. Owner, Arbiter and Fee use 2-of-3 Safes. |
| AI and verification | The project model router calls configured OpenAI-compatible providers. AI provides advice and does not authorize transactions. The worker runs Vitest or Pytest in Docker against SourceSnapshot and records a TestRun. Docker is required on the worker host. [DECISION: confirm sandbox wording] |
| Team and testing | Use GitHub for source and pull requests and Jira project US for work tracking. Use Vitest, Playwright and Hardhat for tests. |

#### 2.3.2 Development Methodology

Use the Scrum backlog and sprint reviews to plan and track work. The original plan covered Sprint 0 to Sprint 4. The backend re-baseline used milestones M0 to M6. Review changes through pull requests and record acceptance evidence in the test and management documents.

### 2.4 Project Team

Table 9: Project team

| Member | Project role | Responsibility |
| --- | --- | --- |
| Khoi, Nguyen Trong | Scrum Master and Backend Lead | Coordinate scope, delivery and backend integration. |
| Kien, Nguyen Huu Tam | Smart Contract Engineer | Maintain escrow logic and contract verification. |
| Hieu, Do Van | Backend Engineer | Implement and integrate web APIs and data flows. |
| Han, Doan Thi Ngoc | UI/UX Designer and QA | Design screens and verify end-to-end behavior. |
| Tram, Nguyen Thi Bao | UI/UX Designer and Tester | Implement UI and write or run UI tests. |

### 2.5 Budget and Resources

The proposal allocates five part-time members at 3 hours per member per planned day. The 1,050-hour labor estimate at USD 2.40 per hour is USD 2,520. Planned cloud and AI costs add USD 150, for an estimated total of USD 2,670. Actual costs are recorded in the Project Plan when the time log and expense records are available.

### 2.6 Description of Product Requirements

#### 2.6.1 Brief Description

A Guest can browse public issues. A User can act as client on an issue they post and as developer on other issues. Admin moderates the marketplace and drafts rulings. The 2-of-3 Arbiter Safe signs rulings on-chain.

#### 2.6.2 Requirements

Document #4 defines FR-01 through FR-26 and the linked user stories. The scope includes authentication, profiles, issue discovery and posting, applicant chat and selection, reuse at 50% of the listed bounty by the matched developer, escrow and claims, submissions, disputes, reviews, notifications, dashboards and moderation. Document #5 defines Quality Attributes.
