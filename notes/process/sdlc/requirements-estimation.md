# Requirements & Estimation

> Good software starts with clear **requirements**: what users need, written so the team can build and test it. **Estimation** then sizes the work so it can be planned and prioritised.

## Functional vs non-functional
| Functional | Non-functional (quality attributes) |
|---|---|
| "User can reset password via email OTP" | OTP email arrives within 30 s |
| "Admin can export orders as CSV" | Export of 100k rows < 10 s |
| What the system does | How well: performance, security, availability, usability, compliance |

## User stories
```text
As a <role>, I want <capability>, so that <benefit>.
As a returning customer, I want to save my UPI ID, so that checkout is faster.
```
**INVEST**: Independent, Negotiable, Valuable, Estimable, Small, Testable.

### Acceptance criteria (Given/When/Then)
```gherkin
Scenario: Pay with saved UPI ID
  Given I have a saved UPI ID "densil@upi"
  When I choose "Pay with saved UPI" at checkout
  Then a collect request is sent to "densil@upi"
  And the order is confirmed when the payment succeeds
```
These become automated acceptance tests (BDD with Cucumber).

## Splitting big stories (epics)
By workflow step, by data variation (UPI vs card), by business rule, happy path first then edge cases, by platform. Avoid splitting by layer ("backend story", "frontend story").

## Estimation techniques
| Technique | How |
|---|---|
| **Story points** (Fibonacci 1,2,3,5,8,13) | Relative size: effort + complexity + uncertainty |
| **Planning poker** | Everyone reveals at once; discuss outliers; re-vote |
| T-shirt sizes | XS–XL for roadmap-level sizing |
| Time-based (hours/days) | Useful for small, well-known tasks |
| **Three-point (PERT)** | (Optimistic + 4×Most likely + Pessimistic) / 6 |
| #NoEstimates | Count items, rely on throughput and small slicing |

Example PERT: O=2, M=4, P=12 days → (2 + 16 + 12)/6 = **5 days**.

## Why estimates go wrong
Hidden requirements, integration surprises, ignoring testing/review/deploy time, anchoring on one opinion, pressure to commit. Mitigate with spikes (timeboxed research), smaller stories, and ranges instead of single numbers.

## Interview questions
<details><summary>Why use story points instead of hours?</summary>Relative sizing is faster and more consistent across people; velocity converts points to time for planning without pretending to precise hours.</details>
<details><summary>What makes a good acceptance criterion?</summary>Specific, testable, written from the user's view (Given/When/Then), covering key rules and edge cases.</details>
<details><summary>What is a spike?</summary>A timeboxed investigation to reduce uncertainty before estimating or building something.</details>

## Quick recap
- Capture functional and non-functional needs.
- User stories + INVEST + Given/When/Then.
- Estimate relatively (points, poker), use ranges and spikes.
