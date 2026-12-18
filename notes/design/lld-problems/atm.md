# Design an ATM

> **Level:** Intermediate · Design an ATM: card and PIN states, balance enquiry, withdrawal, cash dispensing with Chain of Responsibility, and safe interaction with the bank.

## In one line

An ATM is a state machine in front of a bank: it authenticates the card, asks the bank to debit, then splits the amount into the available notes.

## Real-life analogy

A bank cashier behind glass. They first check your passbook and signature, then check your balance with the back office, then count notes from the biggest denomination down.

## Why it exists

- **Without it:** a single class checks "is a card inside? is the PIN verified?" in every method, and note counting is one long loop that breaks when a cassette is empty.
- **With it:** each state class allows only valid actions, and each note cassette is a link in a chain that takes what it can and passes the rest on.

## How it works

Each numbered step below matches one move in the animation above.

1. **Customer** → **ATM** (`insert card`): Idle → CardInserted. Other buttons are ignored in this state.
2. **ATM** → **BankService** (`verify PIN`): PIN is checked by the bank. Three wrong tries block the card.
3. **Customer** → **ATM** (`withdraw 3700`): Authenticated state accepts a withdrawal.
4. **ATM** → **BankService** (`debit 3700`): The account is debited first, with a transaction id so a retry can't debit twice.
5. **ATM** → **₹2000 handler** (`3700`): The amount goes down a Chain of Responsibility, largest note first.
6. **₹2000 handler** → **₹500 handler** (`1×2000, pass 1700`): One ₹2000 note, the rest is passed on.
7. **₹500 handler** → **₹100 handler** (`3×500, pass 200`): Three ₹500 notes.
8. **₹100 handler** → **Customer** (`2×100, done`): Two ₹100 notes. Cash is dispensed and the card returned; the ATM goes back to Idle.

## Small example

```java
import java.util.*;

abstract class NoteHandler {
    private final int value; private int count; private NoteHandler next;
    NoteHandler(int value, int count) { this.value = value; this.count = count; }
    NoteHandler then(NoteHandler n) { this.next = n; return n; }

    boolean canDispense(int amount) {
        int use = Math.min(amount / value, count);
        int rest = amount - use * value;
        return rest == 0 || (next != null && next.canDispense(rest));
    }
    void dispense(int amount, Map<Integer, Integer> out) {
        int use = Math.min(amount / value, count);
        if (use > 0) { out.put(value, use); count -= use; }
        int rest = amount - use * value;
        if (rest > 0) next.dispense(rest, out);
    }
}
class Notes extends NoteHandler { Notes(int v, int c) { super(v, c); } }

enum AtmState { IDLE, CARD_INSERTED, AUTHENTICATED }

class Atm {
    AtmState state = AtmState.IDLE; int balance = 10_000;
    final NoteHandler chain = new Notes(2000, 1);
    Atm() { chain.then(new Notes(500, 10)).then(new Notes(100, 20)); }

    void insertCard() { state = AtmState.CARD_INSERTED; }
    void enterPin(String pin) { if (state == AtmState.CARD_INSERTED && pin.equals("1234")) state = AtmState.AUTHENTICATED; }

    void withdraw(int amount) {
        if (state != AtmState.AUTHENTICATED) { System.out.println("Not authenticated"); return; }
        if (amount % 100 != 0 || amount > balance || !chain.canDispense(amount)) { System.out.println("Cannot dispense " + amount); return; }
        Map<Integer, Integer> out = new LinkedHashMap<>();
        chain.dispense(amount, out);
        balance -= amount;
        System.out.println("Dispensed " + out + ", balance " + balance);
        state = AtmState.IDLE;
    }
}

public class Main {
    public static void main(String[] args) {
        Atm atm = new Atm();
        atm.withdraw(500);
        atm.insertCard(); atm.enterPin("1234");
        atm.withdraw(3750);
        atm.withdraw(3700);
        atm.insertCard(); atm.enterPin("1234");
        atm.withdraw(3700);
    }
}
```

**Expected output:**

```text
Not authenticated
Cannot dispense 3750
Dispensed {2000=1, 500=3, 100=2}, balance 6300
Dispensed {500=7, 100=2}, balance 2600
```

The second ₹3,700 uses ₹500 notes because the only ₹2000 note is gone.

## Hands-on: more code and commands

### 1. Requirements

- Insert card, enter PIN (3 attempts), balance enquiry, withdraw, deposit, mini statement.
- Dispense using available notes; refuse amounts that can't be made.
- Daily withdrawal limit; receipt; eject card on cancel or timeout.
- Talk to the bank safely: never dispense without a successful debit, never debit twice.

### 2. Classes

```text
ATM (id, state, cashDispenser, cardReader, screen, bankClient)
AtmState ← IdleState, CardInsertedState, AuthenticatedState, OutOfServiceState
CashDispenser ── chain: NoteHandler(2000) → NoteHandler(500) → NoteHandler(200) → NoteHandler(100)
Card (number, expiry)     Account (number, balance)     Transaction (id, type, amount, status)
BankClient (authenticate, debit, reverse)
```

### 3. Withdrawal with the bank

```java
public Receipt withdraw(Card card, int amount) {
    if (!dispenser.canDispense(amount)) throw new CannotDispenseException(amount);
    String txnId = UUID.randomUUID().toString();
    bank.debit(card.accountNumber(), amount, txnId);          // idempotent by txnId
    try {
        dispenser.dispense(amount);
    } catch (HardwareException e) {
        bank.reverse(txnId);                                  // give the money back
        throw e;
    }
    return new Receipt(txnId, amount);
}
```

### 4. Patterns used

- **State:** Idle, CardInserted, Authenticated, OutOfService.
- **Chain of Responsibility:** note cassettes.
- **Facade:** BankClient hides the bank's network protocol.
- **Singleton:** one ATM object per machine.

## Real project use

Self-service kiosks (railway tickets, airport check-in) and payment terminals use the same state machine plus "debit, then dispense, reverse on failure" flow.

## Common mistakes

- Dispensing cash before the bank confirms the debit.
- Not checking that the notes can make the amount before debiting.
- Allowing withdraw without authentication because state isn't checked.
- No reversal when the hardware jams.

## Interview corner

<details><summary>Why Chain of Responsibility for dispensing?</summary>
Each denomination handler takes as many notes as it can and passes the remainder on. Adding a ₹200 cassette means inserting one handler, without changing the others.
</details>

<details><summary>What if cash fails to come out after the debit?</summary>
Detect the hardware failure and call the bank's reversal with the same transaction id. Reconciliation at the end of the day catches any case the ATM couldn't report.
</details>

<details><summary>Which states does an ATM have?</summary>
Idle, CardInserted, Authenticated (with sub-steps for the chosen transaction) and OutOfService. Each state allows only the actions that make sense in it.
</details>

## Quick revision

- **States:** Idle → CardInserted → Authenticated → Idle; OutOfService.
- **Dispense:** chain of note handlers, check before debiting.
- **Bank:** debit with a transaction id, reverse on hardware failure.
- **Rules:** PIN tries, daily limit, multiples of 100.
- **Patterns:** State, Chain of Responsibility, Facade.
