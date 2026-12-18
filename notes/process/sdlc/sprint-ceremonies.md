# Sprint Ceremonies in Practice

> **Level:** Beginner · How a real Scrum team runs a two-week sprint: planning, daily standup, refinement, review and retrospective, with agendas, time boxes and examples.

## In one line

Sprint ceremonies are five short, regular meetings that keep a team aligned on what to build, how it's going and how to work better next time.

## Real-life analogy

A cricket team on a tour. Before the match they plan the batting order (planning). Between overs they have quick huddles (standup). After the match they show the score to the selectors (review) and then sit together in the dressing room to discuss what to change for the next match (retrospective).

## Why it exists

- **Without it:** people find out about blockers days late, the team commits to more than it can finish, stakeholders see the work only at the end, and the same problems repeat every month.
- **With it:** everyone knows the goal for two weeks, blockers surface within a day, feedback comes every sprint, and the process improves a little each time.

## How it works

Each numbered step below matches one move in the animation above.

1. **Product backlog** → **Sprint planning** (`top stories`): The Product Owner brings the highest-priority, already refined stories.
2. **Sprint planning** → **Sprint backlog** (`goal + commitment`): The team agrees a sprint goal and pulls in about as many points as their recent velocity.
3. **Sprint backlog** → **Daily standup** (`work starts`): Every day the team meets for 15 minutes to plan the next 24 hours and raise blockers.
4. **Daily standup** (`blocker: API keys missing`): A blocker is raised. The Scrum Master takes it offline and chases it after the standup.
5. **Backlog refinement** → **Product backlog** (`split + estimate next stories`): Mid-sprint, the team refines upcoming stories so the next planning is quick.
6. **Daily standup** → **Sprint review** (`sprint ends`): On the last day the team demos working software to stakeholders and gets feedback.
7. **Sprint review** → **Product backlog** (`feedback → new stories`): Feedback becomes new or reprioritised backlog items.
8. **Sprint review** → **Retrospective** (`how did we work?`): The team looks at its own process: what went well, what didn't, one or two actions.
9. **Retrospective** → **Sprint planning** (`action items`): The actions go into the next sprint, and the cycle starts again.

## Small example

A standup update that actually helps the team (about 30 to 60 seconds per person):

```text
Yesterday: finished the UPI intent screen (SHOP-142), PR is up.
Today:     fixing review comments, then starting the payment status poller (SHOP-145).
Blockers:  need the sandbox webhook secret from the payments team. @Scrum Master can you chase?
```

**Expected outcome:** everyone knows SHOP-142 is nearly done, someone reviews the PR today, and the Scrum Master follows up on the secret right after the standup instead of the team discussing it for ten minutes.

## Hands-on: more code and commands

### The ceremonies at a glance (two-week sprint)

| Ceremony | When | Time box | Who | Output |
|---|---|---|---|---|
| Sprint planning | day 1 | up to 4 h (2 h is common) | whole Scrum team | sprint goal + sprint backlog |
| Daily standup (Daily Scrum) | every day, same time | 15 min | developers (SM and PO optional) | plan for the next 24 h, blockers raised |
| Backlog refinement | mid-sprint, ongoing | about 10% of capacity | PO + developers | next stories split, clear, estimated |
| Sprint review | last day | up to 2 h | team + stakeholders | demo, feedback, updated backlog |
| Retrospective | after review | up to 1.5 h | Scrum team only | 1 to 3 improvement actions |

Refinement is an ongoing activity rather than an official Scrum event, but almost every team schedules it.

### Sprint planning agenda

```text
1. PO states the proposed sprint goal               (10 min)
   "Customers can pay with UPI on Android."
2. Check capacity                                   (10 min)
   5 devs × 9 days, minus 3 days leave, minus 1 day support = 41 dev-days
   Recent velocity: 30, 36, 33 → plan about 32 points
3. Pull top refined stories until capacity is used  (60 min)
4. Break each story into tasks (hours, optional)    (30 min)
5. Confirm goal and commitment                      (10 min)
```

### Running a good standup

- Same time, same place (or call), start on time even if someone is late.
- Walk the board right to left (closest to Done first) instead of going person by person; it focuses on finishing work.
- Problems that need more than a sentence go to a "parking lot" after the standup with only the people involved.
- Remote teams: cameras on, one person shares the Jira board.

### Sprint review checklist

- Demo working software on staging, not slides.
- Show only stories that meet the Definition of Done.
- Ask stakeholders specific questions: "Is this flow right for refunds?"
- PO updates the backlog live with the feedback.

### Retrospective formats

```text
Start / Stop / Continue
  Start:    pairing on payment stories
  Stop:     merging PRs without a second reviewer on Fridays
  Continue: short demo videos in the PR

Mad / Sad / Glad, 4Ls (Liked, Learned, Lacked, Longed for), Sailboat (wind, anchors, rocks)
```

Pick at most two or three actions, give each an owner, and check them at the start of the next retro. A retro with ten actions and no owners changes nothing.

### Roles in one line each

- **Product Owner:** decides what is built and in what order; owns the backlog.
- **Scrum Master:** helps the team follow Scrum, removes blockers, protects the sprint.
- **Developers:** everyone who builds the increment (backend, frontend, QA, DevOps).

## Real project use

In most Indian product and service companies, sprints are two weeks long, the standup is at 10 or 10:30 in the morning, planning happens on a Monday or Wednesday, and review plus retro are on the last Friday afternoon. Service companies often add a client demo in the review.

## Common mistakes

- Standups that become status reports to a manager or turn into 40-minute debugging sessions.
- Planning without checking leave, holidays or production support duty, then "missing" the commitment.
- Changing the sprint scope every few days; new urgent work should replace something of the same size, agreed with the PO.
- Skipping retros when the team is busy, which is exactly when they are most needed.
- Demos of code or Jira tickets instead of working software.

## Interview corner

<details><summary>What are the Scrum events and their time boxes for a two-week sprint?</summary>
Sprint planning up to 4 hours, daily scrum 15 minutes, sprint review up to 2 hours, sprint retrospective up to 1.5 hours, all inside the sprint itself. Backlog refinement is an ongoing activity, usually around 10% of the team's time.
</details>

<details><summary>What is the difference between sprint review and retrospective?</summary>
The review is about the product: the team demos what was built and stakeholders give feedback. The retrospective is about the process: the team discusses how it worked and picks improvements.
</details>

<details><summary>What do you do when an urgent request arrives mid-sprint?</summary>
Bring it to the Product Owner. If it really can't wait, swap it in for work of similar size so the sprint stays achievable. If it threatens the sprint goal completely, the PO can cancel the sprint, which should be rare.
</details>

<details><summary>How do you handle a standup that always overruns?</summary>
Keep it to the three questions or walk the board, time-box each update, and move discussions to a parking lot after the standup with only the people who need to be there.
</details>

## Quick revision

- **Planning:** sprint goal plus sprint backlog, sized by recent velocity and real capacity.
- **Daily standup:** 15 minutes, plan the next day, raise blockers, discuss details after.
- **Refinement:** split, clarify and estimate upcoming stories before planning.
- **Review:** demo working software to stakeholders and update the backlog.
- **Retrospective:** improve the process; 1 to 3 actions with owners.
- **Roles:** PO owns what, Scrum Master owns how the process works, developers own the build.
