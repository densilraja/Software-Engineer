# Classes & Objects

> A **class** is a blueprint (fields + methods). An **object** is a concrete instance of that blueprint living on the heap. Variables hold **references** to objects, not the objects themselves.

## Defining a class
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

## Creating objects
```java
BankAccount a = new BankAccount("AC-1", 500);   // 1 object
BankAccount b = new BankAccount("AC-2", 900);   // another object, its own balance
BankAccount c = a;                              // NO new object: c points to the same one as a

c.deposit(100);
System.out.println(a.getBalance());             // 600, because a and c share the object
```

What `new BankAccount(...)` does:
1. The class is loaded (once) if it isn't already.
2. Memory is allocated on the **heap**, fields get default values (`0`, `false`, `null`).
3. Field initialisers and instance blocks run, then the **constructor** body.
4. A **reference** to the new object is returned and stored in the variable on the **stack**.

## Stack vs heap
| Stack (per thread) | Heap (shared) |
|---|---|
| Local variables and references (`a`, `b`, `c`) | The objects themselves (`BankAccount` instances) |
| Freed automatically when the method returns | Freed by the **garbage collector** when unreachable |
| Fast, small | Larger, managed by GC |

An object becomes eligible for GC when **no reference** reaches it anymore (`a = null; c = null;`).

## Class members vs instance members
- **Instance** fields/methods belong to each object (`balance`).
- **static** fields/methods belong to the class, shared by all objects (`static int totalAccounts`).

## Ways to create objects
`new` (most common) · factory methods (`List.of()`, `LocalDate.now()`) · `clone()` · deserialization · reflection (`Constructor.newInstance()`), used by frameworks like Spring and Hibernate.

## Java passes references by value
```java
void reset(BankAccount acc) {
    acc.deposit(-acc.getBalance()); // changes the shared object: visible to the caller
    acc = new BankAccount("X", 0);  // only changes the local copy of the reference
}
```
Java is **always pass-by-value**; for objects the value passed is the reference.

## Real-world view
In a Spring Boot app, `OrderService` is a class; Spring creates **one** object (a singleton bean) and injects its reference wherever needed. Each incoming request creates many short-lived objects (DTOs, entities) that die young and are cleaned by the GC.

## Interview questions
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

## Quick recap
Class = blueprint · object = instance on the heap · variable = reference on the stack · `c = a` copies the reference, not the object · unreachable objects are garbage collected.
