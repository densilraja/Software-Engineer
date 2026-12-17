# Waterfall & V-Model

> **Waterfall** runs SDLC phases **once, in sequence**: each phase finishes and is signed off before the next starts. The **V-Model** pairs each development phase with a matching test phase. Both favour predictability over flexibility.

## Waterfall
```text
Requirements → Design → Implementation → Verification → Deployment → Maintenance
(each phase "flows down"; going back is expensive)
```
| Pros | Cons |
|---|---|
| Clear milestones, documentation, fixed scope/budget | Working software only at the end |
| Easy to manage and contract | Late discovery of misunderstandings |
| Suits regulated environments | Changing requirements are painful |

## V-Model
```text
Requirements analysis  ───────────────  Acceptance testing
   System design  ─────────────────  System testing
     Architecture design  ───────  Integration testing
        Module design  ──────  Unit testing
                  \  Coding  /
```
Each left-side phase produces the test plan for its right-side partner, so testing is designed early (verification vs validation).

## Other models
| Model | Idea |
|---|---|
| Iterative / incremental | Build in increments, each adding features |
| Spiral | Iterations driven by risk analysis (large, risky projects) |
| RAD / prototyping | Quick prototypes to refine requirements |
| Agile | Short iterations, working software each time, embrace change |

## When waterfall still fits
- Requirements are stable and well understood (regulatory reporting, hardware-dependent systems).
- Fixed-price contracts and strict compliance documentation (medical, aerospace, defence).
- Short, small projects with little uncertainty.

## Interview questions
<details><summary>Waterfall vs Agile?</summary>Waterfall plans everything up front and delivers once; Agile delivers small working increments frequently and adapts to feedback.</details>
<details><summary>What is the V-Model's main idea?</summary>Every development phase has a corresponding testing phase planned at the same time, linking verification to each level of specification.</details>
<details><summary>Verification vs validation?</summary>Verification: are we building the product right (meets spec)? Validation: are we building the right product (meets user needs)?</details>

## Quick recap
- Waterfall = sequential phases, one delivery.
- V-Model = waterfall + paired test levels.
- Fits stable, regulated projects; Agile fits uncertainty.
