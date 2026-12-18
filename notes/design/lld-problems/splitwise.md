# Design Splitwise

> **Level:** Advanced · Design an expense-sharing app: groups, expenses with equal, exact and percentage splits, balance sheets, and simplifying debts into the fewest payments.

## In one line

Splitwise records who paid what and how it's split, keeps each person's net balance, and suggests the fewest payments to settle everyone.

## Real-life analogy

A trip to Goa with friends. One pays for the hotel, another for dinner, a third for petrol. At the end, instead of everyone paying everyone, someone adds it all up and says "Ravi pays Asha ₹1,200, Meena pays Asha ₹300, done".

## Why it exists

- **Without it:** you track who owes whom for every single bill, ending with a web of small debts and rounding errors.
- **With it:** split rules are strategies, net balances always sum to zero, and a greedy algorithm turns them into at most n-1 settlements.

## How it works

Each numbered step below matches one move in the animation above.

1. **Asha paid ₹3,000** → **SplitStrategy** (`EQUAL among 3`): The expense says who paid and how to split it.
2. **SplitStrategy** → **Balance sheet** (`+2000 Asha, -1000 Ravi, -1000 Meena`): Each split changes the net balance of every person involved. Nets always sum to zero.
3. **Balance sheet** → **Simplify debts** (`many expenses later`): After a trip, people owe each other in many directions.
4. **Simplify debts** → **Settlements** (`largest debtor pays largest creditor`): Repeatedly match the biggest negative with the biggest positive balance; this gives at most n-1 payments.
5. **SplitStrategy** (`percent ≠ 100`): Invalid splits (percentages not summing to 100, exact amounts not matching the total) are rejected.

## Small example

```java
import java.util.*;

interface SplitStrategy { Map<String, Integer> shares(int amount, Map<String, Integer> input); }

class EqualSplit implements SplitStrategy {
    public Map<String, Integer> shares(int amount, Map<String, Integer> people) {
        List<String> names = new ArrayList<>(people.keySet());
        Map<String, Integer> out = new LinkedHashMap<>();
        int each = amount / names.size(), rem = amount % names.size();
        for (int i = 0; i < names.size(); i++) out.put(names.get(i), each + (i < rem ? 1 : 0));
        return out;
    }
}

class PercentSplit implements SplitStrategy {
    public Map<String, Integer> shares(int amount, Map<String, Integer> pct) {
        if (pct.values().stream().mapToInt(Integer::intValue).sum() != 100) throw new IllegalArgumentException("percent must sum to 100");
        Map<String, Integer> out = new LinkedHashMap<>(); int given = 0; String last = null;
        for (var e : pct.entrySet()) { int s = amount * e.getValue() / 100; out.put(e.getKey(), s); given += s; last = e.getKey(); }
        out.merge(last, amount - given, Integer::sum);        // rounding goes to the last person
        return out;
    }
}

class Ledger {
    final Map<String, Integer> net = new TreeMap<>();
    void addExpense(String paidBy, int amount, SplitStrategy s, Map<String, Integer> input) {
        net.merge(paidBy, amount, Integer::sum);
        s.shares(amount, input).forEach((who, share) -> net.merge(who, -share, Integer::sum));
    }

    List<String> settle() {
        PriorityQueue<Map.Entry<String, Integer>> cred = new PriorityQueue<>((a, b) -> b.getValue() - a.getValue());
        PriorityQueue<Map.Entry<String, Integer>> debt = new PriorityQueue<>((a, b) -> a.getValue() - b.getValue());
        net.forEach((k, v) -> { if (v > 0) cred.add(new AbstractMap.SimpleEntry<>(k, v)); else if (v < 0) debt.add(new AbstractMap.SimpleEntry<>(k, v)); });
        List<String> out = new ArrayList<>();
        while (!cred.isEmpty() && !debt.isEmpty()) {
            var c = cred.poll(); var d = debt.poll();
            int pay = Math.min(c.getValue(), -d.getValue());
            out.add(d.getKey() + " pays " + c.getKey() + " " + pay);
            if (c.getValue() - pay > 0) cred.add(new AbstractMap.SimpleEntry<>(c.getKey(), c.getValue() - pay));
            if (d.getValue() + pay < 0) debt.add(new AbstractMap.SimpleEntry<>(d.getKey(), d.getValue() + pay));
        }
        return out;
    }
}

public class Main {
    public static void main(String[] args) {
        Ledger l = new Ledger();
        Map<String, Integer> trio = new LinkedHashMap<>(); trio.put("asha", 0); trio.put("ravi", 0); trio.put("meena", 0);
        l.addExpense("asha", 3000, new EqualSplit(), trio);                          // hotel
        Map<String, Integer> pct = new LinkedHashMap<>(); pct.put("asha", 20); pct.put("ravi", 50); pct.put("meena", 30);
        l.addExpense("meena", 1000, new PercentSplit(), pct);                        // dinner
        System.out.println(l.net);
        System.out.println(l.settle());
    }
}
```

**Expected output:**

```text
{asha=1800, meena=-300, ravi=-1500}
[ravi pays asha 1500, meena pays asha 300]
```

## Hands-on: more code and commands

### 1. Requirements

- Users, friends and groups.
- Add an expense: payer(s), amount, participants, split type EQUAL, EXACT, PERCENT (and SHARES).
- Show balances per user, per pair and per group.
- Settle up (record a payment), simplify debts within a group.
- Expense history, edit and delete, comments, currency per group.

### 2. Classes

```text
User (id, name)            Group (id, name, members, expenses)
Expense (id, paidBy, amount, splitType, splits[], description, createdAt)
Split (user, amount)       ← EqualSplit, ExactSplit, PercentSplit (data)
SplitStrategy ← EqualSplitStrategy, ExactSplitStrategy, PercentSplitStrategy (validation + shares)
BalanceSheet (net: user → amount; pairwise: (u1,u2) → amount)
Settlement (from, to, amount)        ExpenseService, BalanceService, SimplifyDebtsService
```

### 3. Exact split validation

```java
class ExactSplit implements SplitStrategy {
    public Map<String, Integer> shares(int amount, Map<String, Integer> exact) {
        int sum = exact.values().stream().mapToInt(Integer::intValue).sum();
        if (sum != amount) throw new IllegalArgumentException("exact shares " + sum + " != total " + amount);
        return exact;
    }
}
```

### 4. Why the greedy settle works

- Net balances always sum to zero.
- Each step fully settles at least one person (either the creditor or the debtor reaches zero).
- So with n people with non-zero balance, there are at most n-1 payments.
- Finding the true minimum number of payments is NP-hard (it's related to subset-sum), so the greedy approach is the standard practical answer.

### 5. Money and concurrency

- Store amounts in paise (`long`) or `BigDecimal`; distribute rounding remainders explicitly.
- Updating balances for an expense touches several users: do it in one transaction or under a group-level lock.

### 6. Patterns used

- **Strategy:** split types.
- **Factory:** create the right strategy from the split type.
- **Observer:** notify participants of new expenses.

## Real project use

Splitwise, Google Pay "split bill", office lunch trackers and roommate expense apps use this model. The settle step is the same minimum-cash-flow idea used in inter-bank netting.

## Common mistakes

- Using `double`, leading to ₹0.01 differences that never settle.
- Not validating that exact splits sum to the total, or percentages to 100.
- Storing only pairwise debts, making simplification hard.
- Losing the remainder when splitting ₹100 three ways.

## Interview corner

<details><summary>How do you support different split types?</summary>
A SplitStrategy interface with Equal, Exact and Percent implementations that validate input and return each person's share. A factory picks the strategy from the expense's split type.
</details>

<details><summary>How do you minimise the number of settlements?</summary>
Compute each person's net balance, then repeatedly match the largest creditor with the largest debtor using two heaps. It yields at most n-1 payments; the exact minimum is NP-hard.
</details>

<details><summary>How do you handle rounding?</summary>
Work in the smallest unit, divide, and give the remainder (a few paise) to specific people deterministically so the shares always add up to the total.
</details>

## Quick revision

- **Expense:** payer, amount, participants, split type.
- **Splits:** Strategy (Equal, Exact, Percent), validated.
- **Balances:** net per user, always summing to zero.
- **Settle:** greedy max creditor vs max debtor, at most n-1 payments.
- **Money:** paise or BigDecimal, explicit remainders.
