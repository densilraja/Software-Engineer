# Waterfall & V-Model

> **Level:** Beginner · Waterfall runs SDLC phases once, in sequence: each phase finishes and is signed off before the next starts.

## In one line

Waterfall runs SDLC phases once, in sequence: each phase finishes and is signed off before the next starts.

## Real-life analogy

Think of SDLC like a railway timetable for building software: everyone knows what stage we are in and what comes next.

## Why it exists

- **Without it:** Without **Waterfall & V-Model**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Waterfall runs SDLC phases once, in sequence: each phase finishes and is signed off before the next starts.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Waterfall**

1. **Requirements** → **System design** (`phase complete → next`): Each phase is finished and approved before the next begins.
2. **System design** → **Module design** (`design docs`): Documentation is the hand-off.
3. **Module design** → **Coding** (`build everything`): Months may pass before anything runs.
4. **Coding** → **Unit testing** (`test phase`): Testing happens after coding.
5. **System testing** → **Acceptance testing** (`customer sees product`): First real feedback arrives at the very end.
6. **Acceptance testing** → **Requirements** (`requirement misunderstood!`): Going back up the waterfall is slow and expensive.

**V-Model pairs**

7. **Requirements** → **Acceptance testing** (`acceptance tests planned now`): Each left-side phase defines the tests for its right-side partner.
8. **System design** → **System testing** (`system test plan`): Testing is designed early, even if executed later.
9. **Module design** → **Unit testing** (`unit test plan`): Clear traceability from requirement to test.

## Small example

```text
Requirements analysis  ───────────────  Acceptance testing
   System design  ─────────────────  System testing
     Architecture design  ───────  Integration testing
        Module design  ──────  Unit testing
                  \  Coding  /
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Waterfall & V-Model.

## Hands-on: more code and commands

### Waterfall

```text
Requirements → Design → Implementation → Verification → Deployment → Maintenance
(each phase "flows down"; going back is expensive)
```
| Pros | Cons |
|---|---|
| Clear milestones, documentation, fixed scope/budget | Working software only at the end |
| Easy to manage and contract | Late discovery of misunderstandings |
| Suits regulated environments | Changing requirements are painful |

## Real project use

Every two-week sprint on a **real product team** uses this to turn a PM's idea into a tested feature in production.

## Common mistakes

- Skipping the basics of **Waterfall & V-Model** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Waterfall & V-Model** locally.
- Copying a snippet from the internet without checking how **Waterfall & V-Model** behaves under real production load.

## Interview corner

<details><summary>Waterfall vs Agile?</summary>
Waterfall plans everything up front and delivers once; Agile delivers small working increments frequently and adapts to feedback.
</details>

<details><summary>What is the V-Model's main idea?</summary>
Every development phase has a corresponding testing phase planned at the same time, linking verification to each level of specification.
</details>

<details><summary>Verification vs validation?</summary>
Verification: are we building the product right (meets spec)? Validation: are we building the right product (meets user needs)?
</details>

## Quick revision

- **What it is:** Waterfall runs SDLC phases once, in sequence: each phase finishes and is signed off before the next starts.
- Waterfall = sequential phases, one delivery.
- V-Model = waterfall + paired test levels.
- Fits stable, regulated projects; Agile fits uncertainty.
- Requirements are stable and well understood (regulatory reporting, hardware-dependent systems).

<details><summary>Quick comparison table (extra reference)</summary>

| Pros | Cons |
|---|---|
| Clear milestones, documentation, fixed scope/budget | Working software only at the end |
| Easy to manage and contract | Late discovery of misunderstandings |
| Suits regulated environments | Changing requirements are painful |

</details>
