# AI Usage Disclosure Changes

## Section 1 AI Tools Declaration

Replace only the AI tools table in Section 1 of the official CMU form with the complete table below.

Table 1: AI tools declaration

| AI Tool | Version / Platform | Intended Purpose |
| --- | --- | --- |
| ChatGPT | GPT-5 / OpenAI | Debug TypeScript/Solidity, explain libraries, draft documentation, and brainstorm architecture. Team reviews every output. |
| Cursor AI | Cursor IDE | In-editor coding assistance for Next.js, GraphQL, Prisma, and Solidity while implementing marketplace, chat, and escrow. |
| GitHub Copilot | GitHub | Autocomplete and boilerplate for TypeScript, tests (Vitest/Playwright), and repetitive UI components. |
| Claude | Anthropic | Compare architecture options (escrow/lazy-deposit, GraphQL vs REST) and help edit design/docs. Final decisions stay with the team. |
| Groq + Gemini | Project OpenAI-compatible model router (product runtime) | Product AI: model routing with provider fallback; AI Guard with 21 local rules (20 regex patterns and one BIP-39 check) and an optional model; AI-generated acceptance criteria; advisory dispute analysis for the Admin. [TO VERIFY: providers enabled for the release in deployment records] |
| Codex | OpenAI Codex | Prepared the 25 November document drafts. The Codex report records escrow, webhook, local build and role-flow work. [TO VERIFY: historical Codex model versions in session records] |
| agy | agy | AGY_PROMPT files assign integration fixes, role-flow checks, cleanup and local demo data. [TO VERIFY: completed agy tasks and version in agent reports or session records] |
| OpenCode | OpenCode | Listed in AGENTS.md as a coding tool. [TO VERIFY: OpenCode usage, task attribution and version in team or session records] |
| Claude Code | Anthropic Claude Code | CLAUDE.md describes Jira planning, branch review and implementation handoffs. [TO VERIFY: Claude Code sessions, tasks performed and version in team records] |

