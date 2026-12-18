# Design a Vending Machine

> **Level:** Beginner · Design a vending machine with the State pattern: insert money, select an item, dispense, return change, handle sold out and cancel.

## In one line

A vending machine is a small state machine: what a button does depends on whether the machine is idle, holding money or dispensing.

## Real-life analogy

A railway station snack machine. Pressing "A2" when you haven't paid does nothing; after you insert money the same button gives you chips. The machine's mood (state) decides what each button means.

## Why it exists

- **Without it:** every method is a big `if (state == IDLE) ... else if (state == HAS_MONEY) ...` block, and adding a "maintenance" mode means editing all of them.
- **With it:** each state is a class that handles every action in its own way, and adding a state is one new class.

## How it works

Each numbered step below matches one move in the animation above.

**Buy a drink**

1. **Customer** → **IdleState** (`insert ₹20`): In IdleState only inserting money is allowed.
2. **IdleState** → **HasMoneyState** (`state → HasMoney`): The machine switches state. Each state class handles the buttons differently.
3. **Customer** → **HasMoneyState** (`insert ₹10, select A2`): Balance is ₹30. A2 costs ₹25.
4. **HasMoneyState** → **Inventory** (`price + stock?`): The item is in stock and the balance is enough.
5. **HasMoneyState** → **DispenseState** (`state → Dispense`): The machine moves to dispensing.
6. **DispenseState** → **Change** (`return ₹5`): The item drops, change is returned and the machine goes back to Idle.

**Sold out**

7. **Customer** → **HasMoneyState** (`select B1`): The customer picks an item.
8. **HasMoneyState** → **Inventory** (`count = 0`): Sold out. The machine stays in HasMoney so the customer can choose something else or cancel for a refund.

## Small example

```java
import java.util.*;

interface State {
    void insert(VendingMachine m, int amount);
    void select(VendingMachine m, String slot);
}

class Idle implements State {
    public void insert(VendingMachine m, int amount) { m.balance += amount; m.state = new HasMoney(); }
    public void select(VendingMachine m, String slot) { System.out.println("Insert money first"); }
}

class HasMoney implements State {
    public void insert(VendingMachine m, int amount) { m.balance += amount; }
    public void select(VendingMachine m, String slot) {
        int price = m.prices.get(slot);
        if (m.stock.getOrDefault(slot, 0) == 0) { System.out.println(slot + " sold out"); return; }
        if (m.balance < price) { System.out.println("Need " + (price - m.balance) + " more"); return; }
        m.stock.merge(slot, -1, Integer::sum);
        System.out.println("Dispensed " + slot + ", change " + (m.balance - price));
        m.balance = 0;
        m.state = new Idle();
    }
}

class VendingMachine {
    State state = new Idle(); int balance = 0;
    final Map<String, Integer> prices = new HashMap<>(Map.of("A2", 25, "B1", 40));
    final Map<String, Integer> stock = new HashMap<>(Map.of("A2", 3, "B1", 0));
    void insert(int amount) { state.insert(this, amount); }
    void select(String slot) { state.select(this, slot); }
}

public class Main {
    public static void main(String[] args) {
        VendingMachine vm = new VendingMachine();
        vm.select("A2");
        vm.insert(20);
        vm.select("A2");
        vm.select("B1");
        vm.insert(10);
        vm.select("A2");
    }
}
```

**Expected output:**

```text
Insert money first
Need 5 more
B1 sold out
Dispensed A2, change 5
```

## Hands-on: more code and commands

### 1. Requirements

- Slots with item, price and count; admin can refill and set prices.
- Accept coins and notes (₹1, 2, 5, 10, 20, 50, 100).
- Select item, dispense, return change with the fewest coins.
- Cancel returns all inserted money; sold out and insufficient balance are handled.

### 2. States and allowed actions

| State | insert money | select | cancel | refill (admin) |
|---|---|---|---|---|
| Idle | → HasMoney | "insert money" | nothing | allowed |
| HasMoney | add to balance | dispense or error | refund → Idle | not allowed |
| Dispense | rejected | rejected | rejected | not allowed |
| OutOfService | rejected | rejected | rejected | → Idle |

### 3. Returning change with the fewest coins

```java
static Map<Integer, Integer> change(int amount, TreeMap<Integer, Integer> coinStock) {
    Map<Integer, Integer> out = new LinkedHashMap<>();
    for (int coin : coinStock.descendingKeySet()) {
        int use = Math.min(amount / coin, coinStock.get(coin));
        if (use > 0) { out.put(coin, use); amount -= use * coin; }
    }
    if (amount != 0) throw new IllegalStateException("Exact change not available");
    return out;   // greedy works for Indian coin denominations
}
```

If exact change is impossible, refuse the sale before dispensing and refund.

### 4. Patterns used

- **State:** Idle, HasMoney, Dispense, OutOfService.
- **Singleton:** one machine object per physical machine.
- **Strategy (optional):** payment method (coins, UPI QR, card).

## Real project use

Kiosks, ticket machines, EV chargers, ATMs and order status flows all use explicit state machines. Spring has Spring Statemachine for larger cases.

## Common mistakes

- Giant switch statements instead of state classes.
- Dispensing before checking that change can be returned.
- Forgetting cancel and refund.
- Changing stock and balance in different places so they get out of sync.

## Interview corner

<details><summary>Why use the State pattern here?</summary>
The same actions (insert, select, cancel) behave differently in each mode. State classes keep each mode's rules together, remove large conditionals, and make adding a new mode a single new class.
</details>

<details><summary>How do you return change?</summary>
Greedy from the largest coin down, limited by the coins available. If the remaining amount isn't zero, change is impossible, so refuse the sale and refund before dispensing.
</details>

<details><summary>What happens if power fails mid-dispense?</summary>
Persist the transaction state before dispensing so on restart the machine knows whether to refund or complete it.
</details>

## Quick revision

- **States:** Idle, HasMoney, Dispense, OutOfService.
- **Each state:** a class implementing all actions.
- **Change:** greedy by denomination, check before dispensing.
- **Errors:** sold out, insufficient balance, no change, cancel.
- **Pattern:** State, plus Singleton per machine.
