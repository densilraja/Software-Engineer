# LLD Problems (Machine Coding)

> **Level:** Intermediate · 29 classic low-level design interview problems, grouped Easy, Medium and Hard, each with requirements, classes, patterns and runnable Java.

## In one line

LLD problems ask you to turn a real-world system (a parking lot, an ATM, Splitwise) into clean, working classes in about 45 to 90 minutes.

## Real-life analogy

An architect's practice drawings. Before designing a mall, they practise on a house, a school and a hospital. Each one repeats the same skills (rooms, doors, flow of people) in a new setting. These problems repeat the same OOP skills (entities, relationships, patterns, concurrency) in new settings.

## Why it exists

- **Without it:** you know SOLID and patterns in theory but freeze when asked "design a vending machine" because you have never turned requirements into classes under time pressure.
- **With it:** you follow the same steps every time, recognise which pattern each problem needs, and finish with working code and a clear story.

## How it works

Each numbered step below matches one move in the animation above.

1. **1. Requirements** → **2. Entities** (`5 min of questions`): Clarify scope first: what must work, what is out of scope, how many users, any concurrency.
2. **2. Entities** → **3. Relationships** (`find the nouns`): Nouns in the requirements become classes: ParkingLot, Floor, Spot, Vehicle, Ticket.
3. **3. Relationships** → **4. Patterns** (`who owns whom`): Draw has-a and is-a links, and turn fixed sets of values into enums.
4. **4. Patterns** → **5. Core code** (`pick 1 or 2 patterns`): Use a pattern only where something varies: State for lifecycles, Strategy for rules, Observer for notifications.
5. **5. Core code** → **6. Edge cases** (`make it work, then safe`): Write the main flow end to end, then handle errors and two users acting at the same time.
6. **6. Edge cases** (`two users, one seat`): Most machine coding rounds have one concurrency trap. Call it out and lock the right thing.
7. **6. Edge cases** → **7. Extensions** (`discuss growth`): Finish by showing how a new requirement fits without rewriting classes (Open/Closed).

## Small example

The first five minutes of any problem, written down before any code:

```text
Problem: Design a Vending Machine
Must have:   select item, insert coins/notes, dispense, return change, admin refill
Out of scope: card payments, remote monitoring
Entities:    VendingMachine, Slot, Item, Inventory, Coin, State (Idle, HasMoney, Dispense)
Patterns:    State (machine behaviour changes per state), Singleton (one machine object)
Edge cases:  sold out, not enough money, exact change unavailable, cancel mid-way
```

**Expected outcome:** the interviewer agrees on scope before you write code, and you already know the main pattern (State) and the traps (change, sold out).

## Hands-on: more code and commands

### The problem list

**Easy**

| Problem | Main idea / patterns |
|---|---|
| [Parking Lot](#lesson=lld/parking-lot) | spot allocation strategy, pricing strategy, concurrency on spots |
| [Stack Overflow](#lesson=lld-problems/stack-overflow) | posts, votes, reputation, tags |
| [Vending Machine](#lesson=lld-problems/vending-machine) | State pattern, change making |
| [Logging Framework](#lesson=lld-problems/logging-framework) | levels, appenders, formatter, Singleton, Chain of Responsibility |
| [Traffic Signal Control](#lesson=lld-problems/traffic-signal) | State per signal, controller, emergency override |
| [Coffee Vending Machine](#lesson=lld-problems/coffee-vending-machine) | recipes, Decorator for add-ons, ingredient inventory |
| [Task Management System](#lesson=lld-problems/task-management) | task lifecycle, assignment, Observer, search |

**Medium**

| Problem | Main idea / patterns |
|---|---|
| [ATM](#lesson=lld-problems/atm) | State, Chain of Responsibility for notes |
| [LinkedIn](#lesson=lld-problems/linkedin) | connections graph, degrees, jobs, feed |
| [LRU Cache](#lesson=lld-problems/lru-cache) | HashMap + doubly linked list, O(1) |
| [Tic Tac Toe](#lesson=lld-problems/tic-tac-toe) | O(1) win check, players, board |
| [Pub Sub System](#lesson=lld-problems/pub-sub) | topics, subscribers, async delivery, offsets |
| [Elevator System](#lesson=lld-problems/elevator) | scheduling (SCAN/LOOK), dispatcher strategy |
| [Car Rental System](#lesson=lld-problems/car-rental) | date overlap, reservations, pricing |
| [Online Auction](#lesson=lld-problems/online-auction) | concurrent bids, Observer for outbid alerts |
| [Hotel Management](#lesson=lld-problems/hotel-management) | room booking by date range, billing |
| [Digital Wallet](#lesson=lld-problems/digital-wallet) | transfers, lock ordering, BigDecimal, idempotency |
| [Airline Management](#lesson=lld-problems/airline-management) | flights, seats, bookings, seat locks |
| [Library Management](#lesson=lld-problems/library-management) | book copies, loans, fines, reservations |
| [Facebook](#lesson=lld-problems/facebook) | friends, posts, privacy, feed, notifications |
| [Restaurant Management](#lesson=lld-problems/restaurant-management) | tables, orders, kitchen queue (Command), bills |
| [Concert Ticket Booking](#lesson=lld-problems/concert-ticket-booking) | seat holds with expiry, concurrency |

**Hard**

| Problem | Main idea / patterns |
|---|---|
| [CricInfo](#lesson=lld-problems/cricinfo) | match → innings → over → ball, live scorecard (Observer) |
| [Splitwise](#lesson=lld-problems/splitwise) | split strategies, balances, simplify debts |
| [Chess](#lesson=lld-problems/chess) | piece movement rules, check detection |
| [Snake and Ladder](#lesson=lld-problems/snake-and-ladder) | board jumps, dice, turn queue |
| [Ride-Sharing (Uber)](#lesson=lld-problems/ride-sharing) | matching strategy, ride state, fare strategy |
| [Course Registration](#lesson=lld-problems/course-registration) | capacity, prerequisites, waitlist, clashes |
| [Movie Ticket Booking](#lesson=lld-problems/movie-ticket-booking) | shows, seat locks, booking flow |

For the system-level (HLD) versions, see [Uber HLD](#lesson=hld/uber), [BookMyShow HLD](#lesson=hld/bookmyshow), [WhatsApp](#lesson=hld/chat-system) and [News Feed](#lesson=hld/news-feed).

### Patterns that keep coming back

| Pattern | Problems |
|---|---|
| State | vending machine, ATM, traffic signal, elevator, ride, order |
| Strategy | parking spot choice, pricing, split types, elevator scheduling, matching |
| Observer | auction outbid, notifications, live scores, low stock |
| Singleton | logger, parking lot, controller (prefer dependency injection in Spring) |
| Factory | pieces in chess, vehicles, notifications |
| Command | restaurant kitchen orders, undo in editors |
| Decorator | coffee add-ons, pizza toppings |

### A skeleton you can start every problem with

```java
// enums for fixed sets
enum Status { ACTIVE, CLOSED }

// entities hold data + their own rules
class Entity { private final String id = UUID.randomUUID().toString(); }

// repositories hide storage (in-memory maps in an interview)
class Repo<T> { private final Map<String, T> store = new ConcurrentHashMap<>(); }

// services hold use cases and coordinate entities
class Service { /* create, update, query; validate inputs; throw clear exceptions */ }

// a Main / demo that runs the happy path end to end
public class Main { public static void main(String[] args) { /* demo */ } }
```

## Real project use

Machine coding rounds at product companies (Flipkart, Swiggy, PhonePe, Uber, Atlassian) give one of these problems for 60 to 120 minutes and expect runnable, extensible code. The same skills apply at work whenever you model a new feature's domain.

## Common mistakes

- Writing code before agreeing on requirements.
- One giant class with everything in it.
- Using patterns because they sound good, not because something varies.
- Ignoring concurrency when two users can take the same seat, spot or item.
- No working demo at the end.

## Interview corner

<details><summary>How do you approach an LLD problem?</summary>
Clarify requirements and scope, list entities from the nouns, define relationships and enums, choose patterns where behaviour varies, code the main flow end to end, then handle edge cases and concurrency, and finally discuss extensions.
</details>

<details><summary>What do interviewers look for in machine coding?</summary>
Working code, clear separation of responsibilities, sensible names, extensibility (adding a new type without rewriting), handling of edge cases and concurrency, and the ability to explain trade-offs.
</details>

<details><summary>How much should you use design patterns?</summary>
Only where they solve a real variation in the problem, like State for a machine with modes or Strategy for interchangeable rules. One or two well-placed patterns beat five forced ones.
</details>

## Quick revision

- **Steps:** requirements → entities → relationships → patterns → code → edge cases → extensions.
- **State:** for anything with modes (vending, ATM, elevator, rides).
- **Strategy:** for swappable rules (pricing, splitting, matching).
- **Observer:** for notifications and live updates.
- **Concurrency:** lock the shared resource (seat, spot, balance), not the whole system.
- **Finish:** a runnable demo of the happy path.
