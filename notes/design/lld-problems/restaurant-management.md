# Design a Restaurant Management System

> **Level:** Intermediate · Design restaurant operations: menu, tables and reservations, orders sent to the kitchen as commands, item status, bills with GST and split payment.

## In one line

A restaurant system seats guests at tables, turns their orders into kitchen tickets, tracks each dish until it's served, and produces the bill.

## Real-life analogy

A busy darshini. The cashier takes your order and gives a token, the token slip goes to the kitchen rail, the cook works through slips in order, and when your number is called you collect your food.

## Why it exists

- **Without it:** orders are shouted, items get missed, and the bill is added up by hand with GST mistakes.
- **With it:** every item is a tracked kitchen ticket with a status, and the bill is computed from the order lines.

## How it works

Each numbered step below matches one move in the animation above.

1. **Guests** → **Table 6** (`seat at table 6`): A free table with enough seats is assigned (or a reservation is used).
2. **Waiter app** → **Order** (`2 dosa, 1 coffee`): The order is linked to the table.
3. **Order** → **Kitchen queue** (`send KOT`): Each item becomes a kitchen command in a queue.
4. **Kitchen queue** → **Waiter app** (`dosa ready`): The kitchen marks items ready and the waiter is notified.
5. **Order** → **Bill** (`generate bill`): Subtotal + 5% GST + optional service charge; split by guest if asked.
6. **Bill** → **Table 6** (`table free`): After payment the table goes back to available.

## Small example

```java
import java.util.*;

record MenuItem(String name, int price) {}

class OrderLine {
    final MenuItem item; final int qty; String status = "QUEUED";
    OrderLine(MenuItem item, int qty) { this.item = item; this.qty = qty; }
}

interface KitchenCommand { void execute(); }      // Command pattern

class Kitchen {
    private final Queue<KitchenCommand> queue = new ArrayDeque<>();
    void submit(KitchenCommand c) { queue.add(c); }
    void cookAll() { while (!queue.isEmpty()) queue.poll().execute(); }
}

class Order {
    final int table; final List<OrderLine> lines = new ArrayList<>();
    Order(int table) { this.table = table; }
    void add(MenuItem m, int qty, Kitchen k) {
        OrderLine line = new OrderLine(m, qty);
        lines.add(line);
        k.submit(() -> { line.status = "READY"; System.out.println("table " + table + ": " + qty + "x " + m.name() + " ready"); });
    }
    String bill() {
        int sub = lines.stream().mapToInt(l -> l.item.price() * l.qty).sum();
        int gst = Math.round(sub * 0.05f);
        return "subtotal " + sub + " + GST " + gst + " = " + (sub + gst);
    }
}

public class Main {
    public static void main(String[] args) {
        Kitchen k = new Kitchen();
        Order o = new Order(6);
        o.add(new MenuItem("Masala Dosa", 90), 2, k);
        o.add(new MenuItem("Filter Coffee", 30), 2, k);
        k.cookAll();
        System.out.println(o.bill());
    }
}
```

**Expected output:**

```text
table 6: 2x Masala Dosa ready
table 6: 2x Filter Coffee ready
subtotal 240 + GST 12 = 252
```

## Hands-on: more code and commands

### 1. Requirements

- Menu with categories, prices, availability (sold out today).
- Tables with capacity; walk-ins and reservations; merge tables for large groups.
- Waiters take orders per table; items go to the right kitchen station (tandoor, bar, dessert).
- Item status: QUEUED → COOKING → READY → SERVED; cancel before cooking.
- Bill with GST (5% for most restaurants) and service charge; split by person or item; multiple payment modes.

### 2. Classes

```text
Restaurant (menu, tables, staff)    Menu → MenuSection → MenuItem (name, price, station, available)
Table (number, capacity, status FREE/RESERVED/OCCUPIED)    Reservation (guest, time, partySize, table)
Order (id, table, waiter, lines, status)    OrderLine (item, qty, notes, status)
Kitchen (stations)  KitchenStation (queue of KitchenTicket)   KitchenTicket = Command
Bill (lines, taxes, discounts, payments[])   Payment ← Cash, Card, Upi
```

### 3. Table allocation

```java
Optional<Table> allocate(int partySize, LocalDateTime time) {
    return tables.stream()
        .filter(t -> t.capacity() >= partySize && t.isFreeAt(time))
        .min(Comparator.comparingInt(Table::capacity));     // smallest table that fits
}
```

### 4. Split bill

```java
Map<String, Integer> splitEqually(int total, List<String> people) {
    int share = total / people.size(), rem = total % people.size();
    Map<String, Integer> out = new LinkedHashMap<>();
    for (int i = 0; i < people.size(); i++) out.put(people.get(i), share + (i < rem ? 1 : 0));   // no lost rupee
    return out;
}
```

### 5. Patterns used

- **Command:** kitchen tickets queued, executed, cancellable.
- **Observer:** waiter notified when items are ready.
- **Strategy:** table allocation and discount rules.
- **State-like enums:** table and order item status.

## Real project use

POS systems (Petpooja, Posist), cloud kitchens routing orders to stations, and food courts with token displays use this order-line + kitchen-ticket design.

## Common mistakes

- Treating the whole order as one status instead of tracking each item.
- Tax calculated per item with rounding drift instead of on the subtotal.
- Giving a 2-person group the 8-seat table.
- Split bills that lose or add a rupee.

## Interview corner

<details><summary>Why use the Command pattern for kitchen orders?</summary>
Each order line becomes an object the kitchen can queue, prioritise, execute and cancel independently, and the waiter doesn't need to know how each station cooks.
</details>

<details><summary>How do you allocate tables?</summary>
Pick the smallest free table whose capacity fits the party at that time, considering reservations; combine adjacent tables for large groups.
</details>

<details><summary>How do you track an order's progress?</summary>
Each order line has its own status updated by the kitchen station; the order's overall status is derived (all served → completed), and the waiter is notified as lines become ready.
</details>

## Quick revision

- **Entities:** Menu, Table, Reservation, Order, OrderLine, KitchenTicket, Bill.
- **Kitchen:** Command objects in per-station queues.
- **Status:** per item, QUEUED → COOKING → READY → SERVED.
- **Bill:** subtotal + GST + service, split without losing paise.
- **Patterns:** Command, Observer, Strategy.
