# Kanban

> **Kanban** manages work as a continuous **flow** instead of fixed sprints. Work items move across a visual board; **WIP (work-in-progress) limits** prevent overload and expose bottlenecks.

## Core practices
1. **Visualise** the workflow on a board.
2. **Limit WIP** per column.
3. **Manage flow**: measure and improve how items move.
4. Make policies explicit (what "Ready" or "Done" means).
5. Feedback loops (replenishment, service delivery reviews).
6. Improve collaboratively, evolve experimentally.

## Board example
```text
| Backlog | Ready (5) | In Progress (3) | Code Review (2) | Testing (2) | Done |
|   …     |  #41 #42  |  #37 #38 #39    |  #35 #36        |  #33        | #30… |
```
When "Code Review" hits its limit of 2, developers stop starting new work and help review: **stop starting, start finishing**.

## Metrics
| Metric | Meaning |
|---|---|
| **Lead time** | Request created → delivered (customer view) |
| **Cycle time** | Work started → delivered (team view) |
| **Throughput** | Items finished per week |
| WIP | Items in progress now |
| Cumulative flow diagram | Bands per column; widening band = bottleneck |

**Little's Law**: average cycle time = average WIP ÷ average throughput. Lower WIP → shorter cycle time.

## Scrum vs Kanban
| | Scrum | Kanban |
|---|---|---|
| Cadence | Fixed sprints | Continuous flow |
| Roles | PO, SM, Developers | No prescribed roles |
| Change mid-cycle | Discouraged during sprint | Anytime (if WIP allows) |
| Commitment | Sprint goal | WIP limits, service levels |
| Metric | Velocity | Lead/cycle time, throughput |
| Best for | Product development with planning rhythm | Support, ops, maintenance, unpredictable work |
Many teams use **Scrumban**: sprints plus WIP limits.

## Interview questions
<details><summary>Why limit WIP?</summary>Less multitasking and queueing means items finish faster (Little's Law), and limits reveal bottlenecks.</details>
<details><summary>Lead time vs cycle time?</summary>Lead time starts when the request is made; cycle time starts when work actually begins.</details>
<details><summary>When choose Kanban over Scrum?</summary>When work arrives unpredictably (support, operations) or priorities change too often for fixed sprints.</details>

## Quick recap
- Visual board + WIP limits + flow metrics.
- Little's Law: less WIP → faster delivery.
- Great for ops/support; Scrumban mixes both.
