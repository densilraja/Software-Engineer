# Design a Coffee Vending Machine

> **Level:** Beginner · Design a coffee machine: drinks as recipes, add-ons with the Decorator pattern, ingredient inventory, payment and low-stock alerts.

## In one line

A coffee machine turns a chosen drink and add-ons into a recipe, checks and deducts ingredients, takes payment and brews it.

## Real-life analogy

An office coffee machine. Espresso is coffee and water; cappuccino adds milk foam. Asking for an extra shot or sugar adds to the cup and to the price. When milk runs low, someone from admin gets a message.

## Why it exists

- **Without it:** a class per combination: `CappuccinoWithExtraShotAndSugar`, and prices hard-coded everywhere.
- **With it:** base drinks are recipes, add-ons wrap any drink (Decorator), and the inventory handles ingredients in one place.

## How it works

Each numbered step below matches one move in the animation above.

1. **Customer** → **Menu** (`Cappuccino ₹120`): Each drink is a recipe: amounts of coffee, milk and water.
2. **Customer** → **Add-ons** (`+ extra shot`): Add-ons wrap the drink (Decorator): price and recipe both grow.
3. **Add-ons** → **Payment** (`total ₹140`): The decorated drink reports its own total price.
4. **Payment** → **Ingredients** (`reserve ingredients`): Ingredients are checked and deducted together, so the machine never starts a drink it can't finish.
5. **Ingredients** → **Brewer** (`brew`): The cup is made.
6. **Ingredients** (`milk < 200 ml`): Low stock notifies the maintenance team (Observer).

## Small example

```java
import java.util.*;

interface Drink {
    String name();
    int price();
    Map<String, Integer> recipe();   // ingredient → units
}

record BaseDrink(String name, int price, Map<String, Integer> recipe) implements Drink {}

abstract class AddOn implements Drink {
    protected final Drink inner;
    AddOn(Drink inner) { this.inner = inner; }
}

class ExtraShot extends AddOn {
    ExtraShot(Drink d) { super(d); }
    public String name() { return inner.name() + " + extra shot"; }
    public int price() { return inner.price() + 20; }
    public Map<String, Integer> recipe() {
        Map<String, Integer> r = new HashMap<>(inner.recipe()); r.merge("coffee", 1, Integer::sum); return r;
    }
}

class Inventory {
    private final Map<String, Integer> stock = new HashMap<>(Map.of("coffee", 3, "milk", 2, "water", 10));
    synchronized boolean consume(Map<String, Integer> need) {
        for (var e : need.entrySet()) if (stock.getOrDefault(e.getKey(), 0) < e.getValue()) return false;
        need.forEach((k, v) -> stock.merge(k, -v, Integer::sum));   // all or nothing
        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        Drink cappuccino = new BaseDrink("Cappuccino", 120, Map.of("coffee", 1, "milk", 1, "water", 1));
        Drink order = new ExtraShot(cappuccino);
        Inventory inv = new Inventory();
        System.out.println(order.name() + " = Rs " + order.price());
        System.out.println("brewed? " + inv.consume(order.recipe()));
        System.out.println("brewed? " + inv.consume(order.recipe()));
    }
}
```

**Expected output:**

```text
Cappuccino + extra shot = Rs 140
brewed? true
brewed? false
```

The second cup fails because only 1 unit of coffee is left and it needs 2.

## Hands-on: more code and commands

### 1. Requirements

- Menu: espresso, americano, latte, cappuccino (each a recipe and price).
- Add-ons: extra shot, sugar, caramel, oat milk.
- Inventory of ingredients; refuse a drink if anything is missing.
- Payment by coins, card or UPI; refund if brewing fails.
- Alert maintenance when an ingredient is low.

### 2. Classes

```text
CoffeeMachine (menu, inventory, payment, brewer, state)
Drink (interface) ← BaseDrink (record), AddOn (Decorator) ← ExtraShot, Sugar, OatMilk
Inventory (ingredient → quantity, thresholds)  ── notifies LowStockListener (Observer)
PaymentProcessor ← CoinPayment, UpiPayment (Strategy)
MachineState: READY, BREWING, OUT_OF_ORDER
```

### 3. Low-stock alerts

```java
interface LowStockListener { void lowStock(String ingredient, int left); }

class ObservableInventory extends Inventory {
    private final Map<String, Integer> threshold = Map.of("milk", 2, "coffee", 2);
    private final List<LowStockListener> listeners = new ArrayList<>();
    void subscribe(LowStockListener l) { listeners.add(l); }
    void check(String ingredient, int left) {
        if (left <= threshold.getOrDefault(ingredient, 0)) listeners.forEach(l -> l.lowStock(ingredient, left));
    }
}
```

### 4. Order flow

```text
choose drink → wrap add-ons → price() → reserve ingredients (all or nothing) → take payment
  → brew → on failure: return ingredients + refund
```

### 5. Patterns used

- **Decorator:** add-ons change name, price and recipe.
- **Observer:** low-stock notifications.
- **Strategy:** payment method.
- **State:** ready, brewing, out of order.

## Real project use

Café ordering apps (Starbucks-style customisation), pizza toppings, food delivery add-ons and insurance riders all use "base product plus wrappers that add cost and features".

## Common mistakes

- A subclass per drink and add-on combination.
- Deducting ingredients one by one and failing halfway, leaving stock wrong.
- Taking payment before checking ingredients.
- Prices in `double`.

## Interview corner

<details><summary>Why Decorator for add-ons?</summary>
Any add-on can wrap any drink, and several can be stacked. Each wrapper adds to price and recipe, so new add-ons don't require new subclasses for every drink.
</details>

<details><summary>How do you avoid starting a drink you can't finish?</summary>
Check that all ingredients are available and deduct them together in one synchronized step before brewing; if brewing fails, return them and refund.
</details>

<details><summary>How would you notify when stock is low?</summary>
After each deduction, compare against per-ingredient thresholds and notify subscribed listeners (Observer), such as an SMS or dashboard alert service.
</details>

## Quick revision

- **Drinks:** recipes with price; add-ons as Decorators.
- **Inventory:** all-or-nothing deduction, synchronized.
- **Order:** price → reserve → pay → brew → refund on failure.
- **Alerts:** Observer on low stock.
- **Patterns:** Decorator, Observer, Strategy, State.
