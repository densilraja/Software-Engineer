# Design an Online Auction System

> **Level:** Intermediate · Design an eBay-style auction: listings, bids with minimum increments, thread-safe highest bid, outbid notifications, auto-close and winner payment.

## In one line

An auction accepts bids that beat the current highest by a minimum step until the end time, then the highest bidder wins.

## Real-life analogy

A cricket player auction on TV. The auctioneer announces the current bid, teams raise paddles in steps of ₹20 lakh, the auctioneer only accepts a higher bid, and when the hammer falls the last bidder gets the player.

## Why it exists

- **Without it:** two bids arriving at the same millisecond can both be accepted as "highest", bids arrive after closing, and losing bidders never hear they were outbid.
- **With it:** bid acceptance is atomic, closing is scheduled, and outbid alerts are events.

## How it works

Each numbered step below matches one move in the animation above.

1. **Bidder A** → **Auction** (`bid 5000`): Accepted: higher than the current highest plus the minimum increment.
2. **Bidder B** → **Auction** (`bid 5500`): Bids are placed under a lock so two bids can't both think they're highest.
3. **Auction** → **Notifier** (`outbid event`): The auction publishes an event when the highest bidder changes.
4. **Notifier** → **Bidder A** (`you were outbid`): Bidder A gets an alert.
5. **Bidder A** → **Auction** (`bid 5400`): Rejected: not higher than 5500.
6. **Scheduler** → **Auction** (`9 PM: close`): At the end time the auction closes; late bids are rejected.
7. **Auction** → **Winner** (`B wins at 5500`): The winner is notified and asked to pay.

## Small example

```java
import java.util.*;
import java.util.concurrent.*;

record Bid(String bidder, int amount) {}

class Auction {
    private final int minIncrement; private Bid highest; private boolean closed;
    private final List<String> alerts = new CopyOnWriteArrayList<>();
    Auction(int startPrice, int minIncrement) { this.highest = new Bid("-", startPrice); this.minIncrement = minIncrement; }

    synchronized boolean bid(String bidder, int amount) {
        if (closed || amount < highest.amount() + minIncrement) return false;
        Bid previous = highest;
        highest = new Bid(bidder, amount);
        if (!previous.bidder().equals("-") && !previous.bidder().equals(bidder))
            alerts.add(previous.bidder() + " outbid at " + amount);
        return true;
    }
    synchronized Bid close() { closed = true; return highest; }
    List<String> alerts() { return alerts; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Auction a = new Auction(4000, 100);
        ExecutorService pool = Executors.newFixedThreadPool(8);
        List<Future<Boolean>> results = new ArrayList<>();
        for (int i = 1; i <= 50; i++) {
            final int amount = 4000 + i * 100;
            results.add(pool.submit(() -> a.bid("bidder" + amount, amount)));
        }
        pool.shutdown(); pool.awaitTermination(5, TimeUnit.SECONDS);
        System.out.println("winner " + a.close());
        System.out.println("late bid accepted? " + a.bid("late", 99999));
    }
}
```

**Expected output:**

```text
winner Bid[bidder=bidder9000, amount=9000]
late bid accepted? false
```

Bids arrive in random order across threads, but the synchronized check means the final highest bid is always ₹9000.

## Hands-on: more code and commands

### 1. Requirements

- Sellers list items with start price, reserve price, minimum increment and end time.
- Buyers place bids; a bid must beat the current highest by the increment.
- Outbid and winning notifications; watchlists.
- Auto-close at end time; optional anti-sniping (extend by 2 minutes if a bid comes in the last minute).
- Winner pays; if the reserve isn't met, no sale.

### 2. Classes

```text
User (id, name, rating)     Item (id, title, seller, images)
Auction (id, item, startPrice, reservePrice, increment, endTime, status, highestBid, bids[])
Bid (bidder, amount, time)  AuctionStatus: SCHEDULED, LIVE, CLOSED, CANCELLED
AuctionService (create, bid, close)    NotificationService (Observer)
Scheduler (closes auctions at endTime)
```

### 3. Lock-free version with AtomicReference

```java
private final AtomicReference<Bid> highest = new AtomicReference<>(new Bid("-", startPrice));

boolean bid(String who, int amount) {
    while (true) {
        Bid current = highest.get();
        if (status != LIVE || amount < current.amount() + increment) return false;
        if (highest.compareAndSet(current, new Bid(who, amount))) { events.outbid(current, who, amount); return true; }
        // someone else won the race: loop and re-check against the new highest
    }
}
```

### 4. Closing and anti-sniping

```java
ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);
void schedule(Auction a) {
    scheduler.schedule(() -> {
        if (Instant.now().isBefore(a.endTime())) { schedule(a); return; }   // end time was extended
        Bid winner = a.close();
        if (winner.amount() >= a.reservePrice()) payments.request(winner);
        else notifications.noSale(a);
    }, Duration.between(Instant.now(), a.endTime()).toMillis(), TimeUnit.MILLISECONDS);
}
```

### 5. Patterns used

- **Observer:** outbid, won, ending-soon notifications.
- **State:** auction status.
- **Strategy:** auction type (English, Dutch, sealed-bid).

## Real project use

eBay, OLX auctions, government e-auctions, ad exchanges (real-time bidding) and IPL-style fantasy auctions use the same atomic highest-bid logic.

## Common mistakes

- Read-check-write of the highest bid without synchronization.
- Accepting bids after the end time.
- Notifying the outbid user inside the lock with slow network calls.
- No reserve price handling.

## Interview corner

<details><summary>How do you make bid acceptance thread safe?</summary>
Make the compare-with-highest and update a single atomic step: synchronized on the auction, or a compare-and-set loop on an AtomicReference. In a database, a conditional UPDATE ... WHERE highest_amount &lt; :new.
</details>

<details><summary>How do you notify outbid users without slowing bids?</summary>
Publish an outbid event after the atomic update and send notifications asynchronously, outside the lock.
</details>

<details><summary>What is anti-sniping?</summary>
If a bid arrives in the final minute, extend the end time by a couple of minutes so others can respond. The scheduler re-checks the end time before closing.
</details>

## Quick revision

- **Rule:** new bid ≥ highest + increment, only while LIVE.
- **Atomicity:** synchronized or AtomicReference CAS loop.
- **Close:** scheduler at end time; anti-sniping extension.
- **Result:** winner pays if reserve met, else no sale.
- **Patterns:** Observer, State, Strategy.
