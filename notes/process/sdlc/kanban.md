# Kanban

> **Level:** Beginner · Kanban manages work as a continuous flow instead of fixed sprints.

## In one line

Kanban manages work as a continuous flow instead of fixed sprints.

## Real-life analogy

Think of SDLC like a railway timetable for building software: everyone knows what stage we are in and what comes next.

## Why it exists

- **Without it:** Without **Kanban**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Kanban manages work as a continuous flow instead of fixed sprints.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Ready** → **In progress** (`pull #41`): Work is pulled when there's capacity, not pushed.
2. **In progress** → **Code review** (`#38 ready for review`): Review is already at its limit of 2.
3. **Code review** (`WIP limit reached`): #38 can't enter: the bottleneck becomes visible on the board.
4. **Developer A** → **Ready** (`start new item?`): Starting more work would just grow the queue.
5. **Developer A** → **Code review** (`help review #35`): Stop starting, start finishing.
6. **Code review** → **Testing** (`#35 approved`): Space opens up.
7. **Testing** → **Done** (`#33 delivered`): Cycle time drops when WIP is limited (Little's Law).

## Small example

```text
| Backlog | Ready (5) | In Progress (3) | Code Review (2) | Testing (2) | Done |
|   …     |  #41 #42  |  #37 #38 #39    |  #35 #36        |  #33        | #30… |
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Kanban.

## Real project use

Every two-week sprint on a **real product team** uses this to turn a PM's idea into a tested feature in production.

## Common mistakes

- Skipping the basics of **Kanban** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Kanban** locally.
- Copying a snippet from the internet without checking how **Kanban** behaves under real production load.

## Interview corner

<details><summary>Why limit WIP?</summary>
Less multitasking and queueing means items finish faster (Little's Law), and limits reveal bottlenecks.
</details>

<details><summary>Lead time vs cycle time?</summary>
Lead time starts when the request is made; cycle time starts when work actually begins.
</details>

<details><summary>When choose Kanban over Scrum?</summary>
When work arrives unpredictably (support, operations) or priorities change too often for fixed sprints.
</details>

## Quick revision

- **What it is:** Kanban manages work as a continuous flow instead of fixed sprints.
- Visual board + WIP limits + flow metrics.
- Little's Law: less WIP → faster delivery.
- Great for ops/support; Scrumban mixes both.
- **Watch out:** Skipping the basics of Kanban and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Metric | Meaning |
|---|---|
| **Lead time** | Request created → delivered (customer view) |
| **Cycle time** | Work started → delivered (team view) |
| **Throughput** | Items finished per week |
| WIP | Items in progress now |
| Cumulative flow diagram | Bands per column; widening band = bottleneck |

</details>
