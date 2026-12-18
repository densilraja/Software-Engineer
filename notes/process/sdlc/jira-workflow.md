# Jira Workflow for Developers

> **Level:** Beginner · How developers use Jira day to day: issue types, boards, workflow states, Definition of Done, JQL searches, and linking branches, commits and pull requests.

## In one line

Jira is where a team's work lives as issues that move across a board from To Do to Done, and when it is linked to Git, every commit and PR shows up on the right issue automatically.

## Real-life analogy

A restaurant order rail. Each order slip (issue) moves from "ordered" to "cooking" to "ready" to "served". Big orders (epics) are split into dishes (stories), and each dish into steps (subtasks). Anyone can look at the rail and see what's stuck.

## Why it exists

- **Without it:** work is tracked in chats and spreadsheets, nobody knows who is doing what, and it's hard to find which commit fixed which bug.
- **With it:** one board shows the sprint, each issue has history and discussion, and Git integration links code to requirements for reviews, releases and audits.

## How it works

Each numbered step below matches one move in the animation above.

**Happy path**

1. **To Do** → **In Progress** (`start`): The developer moves the story to In Progress and assigns it to themselves.
2. **In Progress** → **Git branch** (`create branch from Jira`): The branch name includes the issue key, so Jira links it automatically.
3. **Git branch** → **Pull request** (`git push, open PR`): Commits like "SHOP-142 add UPI intent flow" show up on the issue.
4. **Pull request** → **In Review** (`auto-transition`): An automation rule moves the issue to In Review when the PR opens.
5. **In Review** → **QA / Testing** (`PR merged → deploy to staging`): After approval and green CI the PR is merged and deployed to staging.
6. **QA / Testing** → **Done** (`QA passed`): QA checks the acceptance criteria. The issue moves to Done only when the Definition of Done is met.

**Bug found in QA**

7. **QA / Testing** → **In Progress** (`reopen`): QA finds the payment fails on a small phone. The issue goes back with steps to reproduce and a screenshot.
8. **In Progress** → **Pull request** (`fix commit`): The fix goes on the same branch or a small follow-up PR with the same key.
9. **Pull request** → **QA / Testing** (`redeploy`): It returns to QA, passes and moves to Done.

## Small example

Branch, commit and PR naming that makes Jira link everything automatically (issue key `SHOP-142`):

```bash
git switch -c feature/SHOP-142-upi-intent
git commit -m "SHOP-142 add UPI intent flow for Android"
git push -u origin feature/SHOP-142-upi-intent
# PR title: "SHOP-142 Pay with UPI intent"
```

**Expected output** in the issue's Development panel in Jira:

```text
1 branch    feature/SHOP-142-upi-intent
1 commit    SHOP-142 add UPI intent flow for Android
1 pull request   OPEN   SHOP-142 Pay with UPI intent
```

## Hands-on: more code and commands

### Issue types and hierarchy

```text
Initiative / Theme (optional)     "Grow digital payments"
  └─ Epic                         SHOP-100 UPI payments
       ├─ Story                   SHOP-142 As a customer I can pay with a UPI app
       │    ├─ Sub-task           SHOP-143 Backend: create UPI intent API
       │    └─ Sub-task           SHOP-144 Android: open UPI app chooser
       ├─ Task                    SHOP-150 Set up sandbox credentials
       └─ Bug                     SHOP-161 Payment status not refreshed on resume
       └─ Spike                   SHOP-170 Research UPI autopay mandates (time-boxed)
```

### A good story ticket

```text
Title:   Pay with a UPI app (intent flow)
Story:   As a customer, I want to pay with my UPI app, so that I don't have to type card details.
Acceptance criteria:
  - Given I choose UPI, when I tap Pay, then installed UPI apps are shown.
  - Given payment succeeds in the UPI app, when I return, then I see the order confirmation within 5 s.
  - Given payment fails or is cancelled, then I can retry or choose another method.
Story points: 5      Epic: SHOP-100      Sprint: Sprint 24      Labels: payments, android
```

### Typical workflow states

```text
Backlog → To Do (Selected for sprint) → In Progress → In Review → QA / Testing → Done
                                     ↘ Blocked (with a reason)
```

- **WIP limits** on columns (for example max 3 in In Review) stop work piling up.
- **Definition of Ready:** story has acceptance criteria, design, estimate and no open questions.
- **Definition of Done:** code reviewed and merged, tests passing, deployed to staging, acceptance criteria verified, docs updated if needed.

### Scrum board vs Kanban board

| | Scrum board | Kanban board |
|---|---|---|
| Time | sprints | continuous flow |
| Work shown | current sprint's issues | everything in progress |
| Charts | burndown, velocity | cumulative flow, cycle time |
| Good for | product feature teams | support, ops, maintenance teams |

### Useful JQL searches

```sql
-- my open work in the current sprint
assignee = currentUser() AND sprint in openSprints() AND statusCategory != Done

-- bugs created in the last 7 days for payments, newest first
project = SHOP AND issuetype = Bug AND labels = payments AND created >= -7d ORDER BY created DESC

-- stories stuck in review for more than 2 days
project = SHOP AND status = "In Review" AND status changed TO "In Review" BEFORE -2d

-- everything in an epic that isn't done
"Epic Link" = SHOP-100 AND statusCategory != Done      -- older projects
parent = SHOP-100 AND statusCategory != Done            -- newer team-managed projects

-- high priority unassigned issues
priority in (Highest, High) AND assignee is EMPTY
```

Save them as filters and add them to a dashboard.

### Smart commits and automation

```bash
# with smart commits enabled (Jira + Bitbucket/GitHub integration)
git commit -m "SHOP-161 #comment fixed status refresh on resume #time 2h #in-review"
```

Common automation rules:
- When a PR is opened with the issue key → move issue to **In Review**.
- When the PR is merged → move to **QA** and comment with the build number.
- When all sub-tasks are Done → move the parent story to Done.
- When a bug is created with priority Highest → notify the on-call Slack channel.

### Releases

- Set **Fix Version** (for example `v2.14.0`) on issues; the Releases page shows what is shipping.
- Generate release notes from the version, and link the Git tag in the release.

## Real project use

On a typical day a developer opens the board, picks the top To Do story, creates a branch from the issue, keeps the issue status current, adds a comment when blocked, links the PR, and moves it to Done only when QA signs off. Leads use JQL dashboards to spot stuck work before the standup.

## Common mistakes

- Branches and commits without the issue key, so nothing links.
- Moving issues to Done when the code is merged but not tested or deployed.
- Giant stories with no sub-tasks or acceptance criteria.
- Leaving issues in In Progress for days without a comment when blocked.
- Creating a new ticket type or status for every special case until the workflow is unusable.

## Interview corner

<details><summary>What is the difference between an epic, a story, a task and a sub-task?</summary>
An epic is a large body of work split across sprints. A story is a user-facing piece of value that fits in a sprint. A task is technical work without direct user value (set up a pipeline). Sub-tasks break a story or task into steps that can be assigned separately.
</details>

<details><summary>What is a Definition of Done and why does it matter?</summary>
A shared checklist an issue must meet to count as Done, such as reviewed, merged, tested, deployed to staging and acceptance criteria verified. It stops "done but not really" work from inflating velocity and causing surprises later.
</details>

<details><summary>How do you link Git work to Jira?</summary>
Include the issue key in branch names, commit messages and PR titles. With the Jira integration for GitHub, Bitbucket or GitLab, they appear in the issue's Development panel, and automation can move the issue when PRs open or merge.
</details>

<details><summary>Write a JQL query for your open issues in the current sprint.</summary>
assignee = currentUser() AND sprint in openSprints() AND statusCategory != Done
</details>

## Quick revision

- **Hierarchy:** epic → story / task / bug → sub-task.
- **Workflow:** To Do → In Progress → In Review → QA → Done, with Blocked and WIP limits.
- **Ready vs Done:** DoR before work starts, DoD before it counts.
- **Git link:** issue key in branch, commit and PR title.
- **JQL:** `assignee = currentUser() AND sprint in openSprints()`.
- **Automation:** PR opened → In Review, PR merged → QA.
