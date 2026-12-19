# Classes & Objects

> **Level:** Beginner · A class is a blueprint (fields + methods).

## In one line

A class is a blueprint (fields + methods).

## Real-life analogy

A class is a house blueprint drawn by an architect. An object is the actual house built from it. You can build ten houses on the street from one blueprint, each painted a different colour.

## Why it exists

- **Without it:** Without **Classes & Objects**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A class is a blueprint (fields + methods).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Create & share objects**

1. **main()** → **BankAccount.class** (`new BankAccount(…)`): The JVM loads the class once.
2. **BankAccount.class** → **BankAccount #1** (`allocate + defaults`): Memory for one object is allocated on the heap.
3. **BankAccount #1** (`constructor runs`): The constructor sets accountNo = "AC-1" and balance = 500.
4. **BankAccount #1** → **a** (`reference`): New returns a reference (think: address).
5. **BankAccount.class** → **BankAccount #2** (`second object`): Another new creates a completely separate object with its own fields.
6. **BankAccount #2** → **b** (`reference`): B points to object #2.
7. **a** → **c** (`c = a`): Assignment copies the reference, not the object.
8. **c** → **BankAccount #1** (`c.deposit(100)`): Changing the object through c…
9. **BankAccount #1** (`balance = 600`): …is visible through a too, because there is only one object.

**Object becomes garbage**

10. **b** (`b = null`): The only reference to object #2 is removed.
11. **Garbage Collector** → **BankAccount #2** (`unreachable → collect`): No reference from any GC root reaches object #2, so the garbage collector reclaims its memory.
12. **a** → **BankAccount #1** (`still reachable`): Object #1 survives because a and c still reference it.

## Small example

```java
BankAccount a = new BankAccount("AC-1", 500);   // 1 object
BankAccount b = new BankAccount("AC-2", 900);   // another object, its own balance
BankAccount c = a;                              // NO new object: c points to the same one as a

c.deposit(100);
System.out.println(a.getBalance());             // 600, because a and c share the object
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Defining a class

```java
public class BankAccount {
    // state (fields / instance variables)
    private final String accountNo;
    private double balance;

    // constructor: runs once when the object is created
    public BankAccount(String accountNo, double opening) {
        this.accountNo = accountNo;
        this.balance = opening;
    }

    // behaviour (methods)
    public void deposit(double amount) { balance += amount; }
    public double getBalance() { return balance; }
}
```

### Java passes references by value

```java
void reset(BankAccount acc) {
    acc.deposit(-acc.getBalance()); // changes the shared object: visible to the caller
    acc = new BankAccount("X", 0);  // only changes the local copy of the reference
}
```
Java is **always pass-by-value**; for objects the value passed is the reference.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Classes & Objects** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Classes & Objects** locally.
- Copying a snippet from the internet without checking how **Classes & Objects** behaves under real production load.

## Interview corner

<details><summary>Class vs object?</summary>
A class is the template defined at compile time; an object is an instance created at runtime with its own copy of instance fields.
</details>

<details><summary>Where are objects and references stored?</summary>
Objects on the heap; local reference variables on the thread's stack (fields that are references live inside their object on the heap).
</details>

<details><summary>Is Java pass-by-reference?</summary>
No. It's pass-by-value; for objects, the reference is copied, so the method can mutate the object but can't make the caller's variable point elsewhere.
</details>

<details><summary>What is the default value of an object reference field?</summary>
null. Local variables have no default and must be assigned before use.
</details>

## Quick revision

- **What it is:** A class is a blueprint (fields + methods).
- **Instance** fields/methods belong to each object (`balance`).
- **static** fields/methods belong to the class, shared by all objects (`static int totalAccounts`).
- **Watch out:** Skipping the basics of Classes & Objects and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `new BankAccount(…)` and finishes at `still reachable`.

<details><summary>Quick comparison table (extra reference)</summary>

| Stack (per thread) | Heap (shared) |
|---|---|
| Local variables and references (`a`, `b`, `c`) | The objects themselves (`BankAccount` instances) |
| Freed automatically when the method returns | Freed by the **garbage collector** when unreachable |
| Fast, small | Larger, managed by GC |

</details>
