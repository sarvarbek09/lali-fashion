# Agent responsibilities

Six permanent agents. No others.

| # | Agent | Runs as | Model | Owns |
|---|---|---|---|---|
| 01 | CTO / Chief Architect | the main Claude Code session (only it can dispatch subagents) | Opus 5.5 | docs/ARCHITECTURE.md, docs/DECISIONS.md, docs/PROGRESS.md, integration, approvals |
| 02 | Frontend & Creative | `.claude/agents/frontend-creative.md` | opus | app/ (not app/api), components/, styles, motion, 3D |
| 03 | Backend & Commerce | `.claude/agents/backend-commerce.md` | opus | backend/, app/api/, commerce server actions, docs/API_CONTRACTS.md |
| 04 | DevOps & Infra | `.claude/agents/devops.md` | sonnet | Docker, CI, deploy config, .env.example |
| 05 | Security | `.claude/agents/security.md` | opus | docs/SECURITY_MODEL.md; reviews only unless assigned |
| 06 | QA & Performance | `.claude/agents/qa.md` | sonnet | tests/, e2e/, test config, docs/TEST_STATUS.md |

Model choice: available models checked 2026-12-11 (Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.2). Opus for architecture, creative code, commerce and security reasoning; Sonnet for infra and test execution, where the work is bounded. Change it in the agent file's `model:` line.

## Milestone protocol

1. CTO defines the task and the interface (contract first when two agents meet).
2. Owner implements.
3. A second relevant specialist reviews.
4. Security reviews anything touching auth, payments, webhooks, secrets, user data.
5. QA tests independently.
6. CTO checks the evidence, updates PROGRESS/DECISIONS, approves.

Only the agents a milestone needs are activated. Parallel work only on disjoint files.
Shared docs (KNOWN_ISSUES, PROGRESS) may be appended by anyone; everything else is edited by its owner.
