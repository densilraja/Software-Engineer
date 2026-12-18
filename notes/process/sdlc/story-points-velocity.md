# Story Points, Planning Poker and Velocity

> **Level:** Beginner · How teams estimate with story points and the Fibonacci scale, run planning poker, measure velocity and read burndown and burnup charts.

## In one line

Story points are a relative size for a piece of work, and velocity is how many points a team usually finishes per sprint, so together they tell you roughly how much to plan.

## Real-life analogy

Packing for a trip by comparing bags instead of weighing them. You don't know the exact kilograms, but you can say "this suitcase is about twice that backpack". After a few trips you know your car fits about "five suitcases' worth", so you stop guessing in kilos.

## Why it exists

- **Without it:** people estimate in hours, are always wrong, and get blamed when "8 hours" takes three days because of reviews, meetings and surprises.
- **With it:** the team compares new work to work it already did, which humans are much better at, and the average speed (velocity) absorbs the meetings and surprises automatically.

## How it works

Each numbered step below matches one move in the animation above.

**Planning poker**

1. **Product Owner** → **Story** (`explain`): The PO reads the story and acceptance criteria. Developers ask questions.
2. **Story** → **Developers** (`everyone picks a card`): Each developer privately picks a Fibonacci card for effort, complexity and risk together.
3. **Developers** (`reveal: 3, 5, 5, 13`): Cards are shown at the same time so nobody anchors on the senior's number.
4. **Developers** → **Discussion** (`why 3? why 13?`): The lowest and highest explain. Often the 13 knows about a risk others missed (UPI callbacks need a new webhook).
5. **Discussion** → **Agreed estimate** (`re-vote → 5`): After the discussion the team votes again and settles on 5.

**Use velocity**

6. **Agreed estimate** → **Velocity** (`completed points`): Only stories fully Done count. Last three sprints: 30, 36, 33.
7. **Velocity** (`≈ 33 per sprint`): The average guides how much to pull into the next sprint, adjusted for holidays and leave.
8. **Velocity** → **Burndown chart** (`track daily`): During the sprint the burndown shows remaining points against the ideal line.
9. **Burndown chart** (`flat for 3 days`): A flat line means work is stuck or stories are too big. Raise it at standup, don't wait for the review.

## Small example

Calculating velocity and a forecast in a few lines.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> lastSprints = List.of(30, 36, 33);
        double velocity = lastSprints.stream().mapToInt(Integer::intValue).average().orElse(0);
        int backlogPoints = 165;
        int sprintsNeeded = (int) Math.ceil(backlogPoints / velocity);
        System.out.printf("velocity = %.0f points/sprint%n", velocity);
        System.out.println("sprints needed = " + sprintsNeeded + " (about " + sprintsNeeded * 2 + " weeks)");
    }
}
```

**Expected output:**

```text
velocity = 33 points/sprint
sprints needed = 5 (about 10 weeks)
```

## Hands-on: more code and commands

### What a story point includes

A point is a mix of three things: **effort** (how much work), **complexity** (how hard to understand) and **risk/uncertainty** (unknowns). It is not hours.

### The Fibonacci scale

```text
1   tiny: change a label, add a config value
2   small: add a field to an API and DB column
3   simple feature: new validation with tests
5   normal story: a new endpoint with service, repo, tests
8   big: integrates with another system, a few unknowns
13  very big: should probably be split
21+ too big for a sprint: split into smaller stories
?   don't understand enough to estimate
☕  need a break
```

The gaps grow because uncertainty grows with size. Nobody can tell a 14 from a 15, but you can tell a 13 from a 21.

### Planning poker rules

1. The PO reads the story and acceptance criteria; the team asks questions.
2. Everyone picks a card privately.
3. All cards are revealed at once (no anchoring on the senior developer's number).
4. If estimates differ a lot, the lowest and highest explain their thinking.
5. Re-vote, usually once or twice, then take the agreed or most common value.

Pick a **reference story** everyone knows ("the coupon validation story was a 3") and compare against it.

### Velocity

- **Velocity** = total points of stories fully Done in a sprint. Partly done stories count as zero.
- Use the average of the last 3 to 5 sprints for planning.
- Adjust for capacity: if 2 of 5 people are on leave for a week, plan about 80% of normal.
- Velocity is for the team's own planning. Comparing velocity between teams is meaningless because each team's points are different.

### Burndown and burnup

```text
Burndown (points remaining)          Burnup (points done vs scope)
34 |\                                 40 |            ___ scope
   | \  ideal                            |       ___/
   |  \___ actual (flat = stuck)         |    __/  ___ done
   |      \__                            |  _/ __/
 0 +---------\---  days 1..10          0 +--/------  days 1..10
```

- A **flat** burndown for several days: stories are too big or blocked.
- A burndown that goes **up**: scope was added mid-sprint.
- A **burnup** shows scope changes clearly because scope and done are separate lines.

### Points vs hours vs no estimates

| Approach | Good | Bad |
|---|---|---|
| Story points | relative, fast, absorbs overhead | misused as a productivity target |
| Hours / ideal days | easy for clients to understand | usually wrong, feels like a promise |
| T-shirt sizes (S, M, L, XL) | quick for roadmaps and epics | too rough for sprint planning |
| #NoEstimates (count stories) | works when stories are split to similar size | needs very consistent splitting |

## Real project use

Teams use points for sprint planning and for rough release forecasts ("165 points left, about 33 a sprint, so about five sprints"). For fixed-price client projects, service companies often convert to hours at the contract stage but still use points inside the team.

## Common mistakes

- Converting points to hours ("1 point = 4 hours"), which brings back all the problems of hour estimates.
- Managers using velocity as a performance target; teams then inflate points and the number means nothing.
- Counting half-done stories in velocity.
- Re-estimating stories after they're done to "make velocity look right".
- Estimating without the people who will do the work.

## Interview corner

<details><summary>Why do teams use story points instead of hours?</summary>
People are better at comparing sizes than predicting durations. Points capture effort, complexity and risk together, and velocity naturally absorbs meetings, reviews and interruptions, so plans become more accurate without anyone pretending to know exact hours.
</details>

<details><summary>Why the Fibonacci sequence?</summary>
The growing gaps reflect growing uncertainty. It stops false precision (arguing 6 vs 7) and makes it obvious when something is too big and should be split.
</details>

<details><summary>What is velocity and how do you use it?</summary>
The total points of stories completed (meeting the Definition of Done) in a sprint. The average of recent sprints, adjusted for capacity, guides how much to plan next and helps forecast when a set of features might be done.
</details>

<details><summary>Can you compare velocity between two teams?</summary>
No. Each team's point scale is relative to its own reference stories, so 30 points in one team and 50 in another say nothing about which team is faster.
</details>

## Quick revision

- **Story point:** relative size combining effort, complexity and risk.
- **Fibonacci:** 1, 2, 3, 5, 8, 13, 21; split anything 13 or above.
- **Planning poker:** private pick, reveal together, outliers explain, re-vote.
- **Velocity:** points fully Done per sprint; plan with the recent average and real capacity.
- **Burndown:** points remaining per day; flat means stuck, rising means scope added.
- **Don't:** convert to hours, compare teams, or use velocity as a target.
