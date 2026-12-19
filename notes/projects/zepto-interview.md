# Interview Explanation: How to Present the Zepto Clone

> Interviewers ask "tell me about a project you built" in almost every round. This folder gives you the exact words, the diagram to draw, and the answers to the follow-ups.

## In one line

Lead with the problem and the hard parts (stock races, payments, retries, security), show the architecture in one picture, then go deep on whichever part the interviewer picks.

## The three lengths you need

| Length | When | Page |
| --- | --- | --- |
| 30 seconds | HR screen, "introduce yourself" | Elevator pitch |
| 2 minutes | "Tell me about your project" | Elevator pitch |
| 10 to 20 minutes | Technical or managerial deep dive | Whiteboard walkthrough + deep dives |

## What interviewers are really checking

1. **Did you build it or copy it?** Specific numbers and decisions prove ownership: "15 minute access tokens", "5 units, 12 buyers, exactly 5 orders".
2. **Do you understand why?** Every choice has a reason and a trade-off. Say both.
3. **Can you handle failure cases?** Double clicks, webhooks retried, Redis down, user never pays.
4. **Do you know the limits?** Saying "this would break at X, and here is how I would fix it" is a strong signal.
5. **Can you explain simply?** Start high level, go deeper only when asked.

## The structure for any answer: P-A-D-R

- **Problem**: what could go wrong ("two people buying the last unit").
- **Approach**: what you did ("pessimistic row lock, product id order").
- **Detail**: one concrete code-level fact ("`@Lock(PESSIMISTIC_WRITE)` gives `SELECT ... FOR UPDATE`, 5 s timeout").
- **Result / trade-off**: how you proved it and what it costs ("Testcontainers test with 12 threads; hot items serialise, fine at this scale").

## Pages in this folder

1. Elevator pitch (30 s and 2 min scripts)
2. Whiteboard walkthrough (what to draw, in order)
3. Deep-dive stories (5 STAR stories)
4. Design decisions and trade-offs
5. Interview questions with answers (40+)
6. Challenges and learnings
7. Scaling and future improvements
8. Resume bullets

## Quick revision

- Have 30 s, 2 min and deep-dive versions ready.
- Use Problem, Approach, Detail, Result for every feature.
- Numbers prove ownership; trade-offs prove understanding; limits prove seniority.
