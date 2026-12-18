# Design a Digital Wallet Service

> **Level:** Intermediate · Design a Paytm-style wallet: add money, pay, transfer between users, transaction history, deadlock-free locking, BigDecimal and idempotent requests.

## In one line

A wallet holds a balance per user and moves money between wallets atomically, recording every movement and refusing to process the same request twice.

## Real-life analogy

Two cash boxes in a shop, each with its own key. To move ₹300 from box A to box B, the cashier always opens the boxes in the same order (A before B, by number) so that two cashiers moving money in opposite directions never each hold one key waiting for the other.

## Why it exists

- **Without it:** balances are `double`, two transfers at once lose money, and A→B with B→A at the same moment deadlocks.
- **With it:** BigDecimal amounts, locks acquired in a fixed order, and an idempotency key on every request.

## How it works

Each numbered step below matches one move in the animation above.

1. **Wallet A** → **TransferService** (`send 300 to B (req r-77)`): Every request carries a unique id.
2. **TransferService** → **Idempotency store** (`seen r-77?`): First time, so continue. A retry with the same id returns the first result.
3. **TransferService** (`lock lower id first`): Always lock the two wallets in id order, so A→B and B→A at the same time can't deadlock.
4. **TransferService** → **Wallet A** (`debit 300 → 700`): Balance is checked and debited (BigDecimal, never double).
5. **TransferService** → **Wallet B** (`credit 300 → 500`): Credit inside the same locked section.
6. **TransferService** → **Transactions** (`record both entries`): Two entries that sum to zero, for history and audits.

## Small example

```java
import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;

class Wallet {
    final long id; private BigDecimal balance;
    Wallet(long id, String balance) { this.id = id; this.balance = new BigDecimal(balance); }
    BigDecimal balance() { return balance; }
    void debit(BigDecimal a) { if (balance.compareTo(a) < 0) throw new IllegalStateException("insufficient"); balance = balance.subtract(a); }
    void credit(BigDecimal a) { balance = balance.add(a); }
}

class TransferService {
    private final Map<String, String> processed = new ConcurrentHashMap<>();

    String transfer(String requestId, Wallet from, Wallet to, BigDecimal amount) {
        String previous = processed.get(requestId);
        if (previous != null) return previous + " (replayed)";
        Wallet first = from.id < to.id ? from : to;          // lock ordering prevents deadlock
        Wallet second = first == from ? to : from;
        synchronized (first) {
            synchronized (second) {
                String result;
                try { from.debit(amount); to.credit(amount); result = "OK"; }
                catch (IllegalStateException e) { result = "FAILED: " + e.getMessage(); }
                processed.put(requestId, result);
                return result;
            }
        }
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Wallet a = new Wallet(1, "1000.00"), b = new Wallet(2, "200.00");
        TransferService svc = new TransferService();
        System.out.println(svc.transfer("r-77", a, b, new BigDecimal("300")));
        System.out.println(svc.transfer("r-77", a, b, new BigDecimal("300")));
        ExecutorService pool = Executors.newFixedThreadPool(8);
        for (int i = 0; i < 1000; i++) {
            final int n = i;
            pool.submit(() -> n % 2 == 0 ? svc.transfer("x" + n, a, b, BigDecimal.ONE) : svc.transfer("x" + n, b, a, BigDecimal.ONE));
        }
        pool.shutdown(); pool.awaitTermination(10, TimeUnit.SECONDS);
        System.out.println("A=" + a.balance() + " B=" + b.balance() + " total=" + a.balance().add(b.balance()));
    }
}
```

**Expected output:**

```text
OK
OK (replayed)
A=700.00 B=500.00 total=1200.00
```

1,000 opposite transfers ran in parallel without a deadlock, and no money was created or lost.

## Hands-on: more code and commands

### 1. Requirements

- Create wallet per user; add money from bank/card; withdraw to bank.
- Pay merchants and transfer to other users; daily limits and KYC levels.
- Transaction history with filters; refunds.
- Never lose or create money; handle retries safely; audit everything.

### 2. Classes

```text
User (id, kycLevel)               Wallet (id, userId, balance: BigDecimal, currency, status)
Transaction (id, requestId, type ADD/PAY/TRANSFER/REFUND, from, to, amount, status, createdAt)
LedgerEntry (txnId, walletId, DEBIT/CREDIT, amount)
WalletService (addMoney, pay, transfer, history)
LimitPolicy ← KycLimitPolicy (Strategy)     IdempotencyStore     PaymentGatewayClient
```

### 3. In a database: same ideas with SQL

```sql
BEGIN;
-- lock rows in id order to avoid deadlocks
SELECT id, balance FROM wallets WHERE id IN (1, 2) ORDER BY id FOR UPDATE;
UPDATE wallets SET balance = balance - 300 WHERE id = 1 AND balance >= 300;   -- 0 rows → insufficient
UPDATE wallets SET balance = balance + 300 WHERE id = 2;
INSERT INTO transactions(request_id, type, from_wallet, to_wallet, amount, status)
VALUES ('r-77', 'TRANSFER', 1, 2, 300, 'SUCCESS');   -- request_id UNIQUE gives idempotency
COMMIT;
```

### 4. Limits as a strategy

```java
interface LimitPolicy { void check(User u, BigDecimal amount, BigDecimal spentToday); }
class KycLimitPolicy implements LimitPolicy {
    public void check(User u, BigDecimal amount, BigDecimal spentToday) {
        BigDecimal limit = u.kycLevel() == Kyc.FULL ? new BigDecimal("100000") : new BigDecimal("10000");
        if (spentToday.add(amount).compareTo(limit) > 0) throw new LimitExceededException(limit);
    }
}
```

### 5. Patterns used

- **Strategy:** limit and fee policies.
- **Command:** each money movement as a transaction object (can be reversed for refunds).
- **Observer:** notifications and fraud checks on transaction events.

## Real project use

Paytm, PhonePe wallets, Amazon Pay balance, game coins and loyalty points all need atomic transfers, idempotency and a ledger. See [Payment System](#lesson=hld/payment-system) for the system-level design.

## Common mistakes

- `double` for money.
- Locking wallets in request order, which deadlocks on opposite transfers.
- Debit and credit in separate transactions.
- No idempotency, so a client retry transfers twice.

## Interview corner

<details><summary>How do you avoid deadlocks when transferring between two wallets?</summary>
Always acquire locks in a global order, such as by wallet id, regardless of transfer direction. In SQL, SELECT ... FOR UPDATE with ORDER BY id.
</details>

<details><summary>Why BigDecimal (or paise as long) for money?</summary>
Binary floating point can't represent values like 0.1 exactly, so sums drift. BigDecimal or integer minor units give exact results.
</details>

<details><summary>How do you make transfers safe to retry?</summary>
The client sends a unique request id. The server stores it with the result (unique constraint), and a repeated id returns the stored result instead of moving money again.
</details>

## Quick revision

- **Money:** BigDecimal or long paise, never double.
- **Atomic:** debit and credit in one lock or DB transaction.
- **Deadlock:** lock wallets in id order.
- **Idempotency:** unique request id with stored result.
- **Audit:** transaction and ledger entries for every movement.
