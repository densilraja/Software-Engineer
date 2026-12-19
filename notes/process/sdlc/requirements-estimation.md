# Requirements & Estimation

> **Level:** Beginner · Good software starts with clear requirements: what users need, written so the team can build and test it.

## In one line

Good software starts with clear requirements: what users need, written so the team can build and test it.

## Real-life analogy

Think of SDLC like a railway timetable for building software: everyone knows what stage we are in and what comes next.

## Why it exists

- **Without it:** Without **Requirements & Estimation**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Good software starts with clear requirements: what users need, written so the team can build and test it.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Stakeholder idea** → **Epic** (`shape the problem`): Ask who, why and how success is measured.
2. **Epic** → **User story** (`split (INVEST)`): Slice into small, valuable, testable stories.
3. **User story** → **Acceptance criteria** (`add acceptance criteria`): Concrete, testable examples remove ambiguity.
4. **Acceptance criteria** → **Planning poker** (`estimate together`): Everyone reveals a card at once.
5. **Planning poker** (`votes: 3, 5, 13`): Big spread: someone sees risk others don't (the payment provider's tokenisation API).
6. **Planning poker** → **Spike** (`unknown → spike`): Timebox research instead of guessing.
7. **Spike** → **Planning poker** (`API understood`): Re-vote with new knowledge: 5, 5, 5.
8. **Planning poker** → **Ready for sprint** (`5 points`): The story is ready to be pulled into a sprint.

## Small example

```gherkin
// Minimal example: Requirements & Estimation
Scenario: Pay with saved UPI ID
  Given I have a saved UPI ID "densil@upi"
  When I choose "Pay with saved UPI" at checkout
  Then a collect request is sent to "densil@upi"
  And the order is confirmed when the payment succeeds
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Requirements & Estimation.

## Hands-on: more code and commands

### User stories

```text
As a <role>, I want <capability>, so that <benefit>.
As a returning customer, I want to save my UPI ID, so that checkout is faster.
```
**INVEST**: Independent, Negotiable, Valuable, Estimable, Small, Testable.

#### Acceptance criteria (Given/When/Then)
These become automated acceptance tests (BDD with Cucumber).

## Real project use

Every two-week sprint on a **real product team** uses this to turn a PM's idea into a tested feature in production.

## Common mistakes

- Skipping the basics of **Requirements & Estimation** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Requirements & Estimation** locally.
- Copying a snippet from the internet without checking how **Requirements & Estimation** behaves under real production load.

## Interview corner

<details><summary>Why use story points instead of hours?</summary>
Relative sizing is faster and more consistent across people; velocity converts points to time for planning without pretending to precise hours.
</details>

<details><summary>What makes a good acceptance criterion?</summary>
Specific, testable, written from the user's view (Given/When/Then), covering key rules and edge cases.
</details>

<details><summary>What is a spike?</summary>
A timeboxed investigation to reduce uncertainty before estimating or building something.
</details>

## Quick revision

- **What it is:** Good software starts with clear requirements: what users need, written so the team can build and test it.
- Capture functional and non-functional needs.
- User stories + INVEST + Given/When/Then.
- Estimate relatively (points, poker), use ranges and spikes.
- **Watch out:** Skipping the basics of Requirements & Estimation and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Functional | Non-functional (quality attributes) |
|---|---|
| "User can reset password via email OTP" | OTP email arrives within 30 s |
| "Admin can export orders as CSV" | Export of 100k rows < 10 s |
| What the system does | How well: performance, security, availability, usability, compliance |

</details>
