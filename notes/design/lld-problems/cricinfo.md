# Design CricInfo

> **Level:** Advanced · Design a live cricket scoring system: match, innings, overs and balls, extras and wickets, player statistics, scorecard and commentary updated live through observers.

## In one line

CricInfo models a match as innings made of overs made of balls, and every recorded ball updates scores, player stats and every live screen watching the match.

## Real-life analogy

The official scorer at a stadium with a scorebook. They mark every ball: runs, extras, wickets. The big screen, the TV graphics and the radio commentator all read from that one scorebook, so they always agree.

## Why it exists

- **Without it:** totals, player figures and commentary are updated separately and drift apart; wides get counted as legal balls; a correction needs fixing in five places.
- **With it:** the ball is the single source of truth, totals are derived from balls, and observers refresh every view from one event.

## How it works

Each numbered step below matches one move in the animation above.

1. **Scorer app** → **Match** (`ball: Kohli, 4 runs`): The scorer enters what happened on the ball.
2. **Match** → **Innings** (`current innings`): The match knows which innings is in progress.
3. **Innings** → **Over 18** (`add ball 17.3`): The ball is added to the current over; legal balls count towards six.
4. **Over 18** → **Player stats** (`update batter + bowler`): Batter runs and balls, bowler runs conceded, team total and run rate update.
5. **Player stats** → **Scorecard + commentary** (`BallRecorded event`): Scorecard, commentary and push notifications all observe the event.
6. **Over 18** (`wide: not a legal ball`): Wides and no-balls add a run but don't count as one of the six balls.

## Small example

```java
import java.util.*;

enum Extra { NONE, WIDE, NO_BALL }

record Ball(String batter, String bowler, int runs, Extra extra, boolean wicket) {
    boolean legal() { return extra == Extra.NONE; }
    int total() { return runs + (extra == Extra.NONE ? 0 : 1); }
}

interface ScoreListener { void onBall(Innings in, Ball b); }

class Innings {
    final String team; int runs, wickets, legalBalls;
    final Map<String, int[]> batting = new LinkedHashMap<>();   // runs, balls
    private final List<ScoreListener> listeners = new ArrayList<>();
    Innings(String team) { this.team = team; }
    void subscribe(ScoreListener l) { listeners.add(l); }

    void record(Ball b) {
        runs += b.total();
        if (b.legal()) legalBalls++;
        if (b.wicket()) wickets++;
        int[] bat = batting.computeIfAbsent(b.batter(), k -> new int[2]);
        if (b.extra() != Extra.WIDE) { bat[0] += b.runs(); bat[1]++; }   // wides don't count for the batter
        listeners.forEach(l -> l.onBall(this, b));
    }
    String overs() { return legalBalls / 6 + "." + legalBalls % 6; }
}

public class Main {
    public static void main(String[] args) {
        Innings ind = new Innings("IND");
        ind.subscribe((in, b) -> { if (b.runs() == 4 || b.runs() == 6) System.out.println("FOUR/SIX by " + b.batter()); });
        ind.subscribe((in, b) -> { if (b.wicket()) System.out.println("WICKET! " + in.team + " " + in.runs + "/" + in.wickets); });
        ind.record(new Ball("Kohli", "Starc", 1, Extra.NONE, false));
        ind.record(new Ball("Gill", "Starc", 0, Extra.WIDE, false));
        ind.record(new Ball("Gill", "Starc", 4, Extra.NONE, false));
        ind.record(new Ball("Gill", "Starc", 0, Extra.NONE, true));
        System.out.println(ind.team + " " + ind.runs + "/" + ind.wickets + " in " + ind.overs() + " overs " + Map.of("Gill", Arrays.toString(ind.batting.get("Gill"))));
    }
}
```

**Expected output:**

```text
FOUR/SIX by Gill
WICKET! IND 6/1
IND 6/1 in 0.3 overs {Gill=[4, 2]}
```

## Hands-on: more code and commands

### 1. Requirements

- Tournaments, teams, squads, venues; match formats T20, ODI, Test.
- Toss, playing XI, innings, overs, balls; runs, extras (wide, no-ball, bye, leg-bye) and wicket types.
- Live scorecard: team total, run rate, required rate, batter and bowler figures, partnerships, fall of wickets.
- Ball-by-ball commentary; push alerts for wickets, milestones and results.
- Career statistics per player; corrections to a recorded ball.

### 2. Classes

```text
Tournament (matches, pointsTable)    Team (players)    Player (id, name, role, careerStats)
Match (teams, venue, format, toss, innings[], status, result)
Innings (battingTeam, bowlingTeam, overs[], score, wickets)
Over (number, bowler, balls[])       Ball (batter, nonStriker, bowler, runs, extra, wicket, commentary)
Wicket (type BOWLED/CAUGHT/LBW/RUN_OUT…, fielder)
ScoreListener ← ScorecardView, CommentaryFeed, PushNotifier, StatsUpdater (Observer)
MatchFormat ← T20Rules, OdiRules, TestRules (Strategy: overs per innings, powerplays)
```

### 3. Strike rotation and end of over

```java
void afterBall(Innings in, Ball b) {
    boolean oddRuns = (b.runs() % 2) == 1;
    if (oddRuns) in.swapStrike();
    if (b.legal() && in.legalBalls() % 6 == 0) {   // over complete
        in.swapStrike();
        in.startNewOver();                           // next bowler must be different
    }
}
```

### 4. Corrections without breaking stats

Store balls as the source of truth and derive totals. To correct a ball, replace it and recompute the innings (cheap: at most a few hundred balls), then publish a `ScoreCorrected` event so views refresh.

### 5. Patterns used

- **Observer:** scorecard, commentary, notifications, stats.
- **Strategy:** format rules (T20, ODI, Test).
- **Composite:** match → innings → over → ball aggregates.
- **Builder:** constructing a match with teams, venue, format and toss.

## Real project use

Cricbuzz, ESPNcricinfo and fantasy apps like Dream11 consume ball-by-ball feeds and update points live; the same event-per-ball design fits any sports scoring (football events, kabaddi raids).

## Common mistakes

- Counting wides and no-balls as legal balls.
- Storing only totals, so corrections are impossible.
- Each view calculating its own numbers and disagreeing.
- Forgetting strike rotation at the end of the over.

## Interview corner

<details><summary>How do you model a match?</summary>
Match has innings, innings has overs, over has balls. The Ball is the source of truth (batter, bowler, runs, extras, wicket), and every total is derived from balls.
</details>

<details><summary>How do live updates reach millions of users?</summary>
Recording a ball publishes an event. In the LLD, observers update views; in the real system the event goes to a pub-sub layer and WebSocket or push servers fan it out.
</details>

<details><summary>How do you handle different formats?</summary>
A MatchFormat strategy defines overs per innings, number of innings, powerplay rules and follow-on, so Match logic stays the same for T20, ODI and Test.
</details>

## Quick revision

- **Hierarchy:** Match → Innings → Over → Ball.
- **Ball:** source of truth; totals derived.
- **Extras:** wides and no-balls add a run, not a legal ball.
- **Live:** Observer for scorecard, commentary, alerts.
- **Formats:** Strategy for T20, ODI, Test rules.
