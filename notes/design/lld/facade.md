# Facade

> **Level:** Beginner · Facade gives one simple method or class in front of a group of complicated subsystems, so callers don't need to know how they fit together.

## In one line

A facade is a front desk: one easy call that does the many steps behind the scenes in the right order.

## Real-life analogy

A hotel reception. You say "I'd like a room for two nights". The receptionist checks availability, takes the payment, tells housekeeping and gives you a key. You never talk to housekeeping or the billing system directly.

## Why it exists

- **Without it:** every controller calls inventory, payment, shipping and email itself, in the right order, with the right cleanup. The same twenty lines are copied in many places and get out of sync.
- **With it:** callers make one call. The order of steps and the cleanup live in one place.

## How it works

Each numbered step below matches one move in the animation above.

**Place order**

1. **OrderController** → **CheckoutFacade** (`placeOrder(cart)`): The controller makes one simple call. It doesn't know which services exist or in what order to call them.
2. **CheckoutFacade** → **InventoryService** (`reserve items`): The facade reserves stock first.
3. **CheckoutFacade** → **PaymentService** (`charge ₹1,499`): Then it charges the customer.
4. **CheckoutFacade** → **ShippingService** (`book courier`): Then it books shipping.
5. **CheckoutFacade** → **NotificationService** (`send confirmation`): Then it sends the email.
6. **CheckoutFacade** → **OrderController** (`OrderResult`): The client gets one result. If the order of steps changes, only the facade changes.

**Payment fails**

7. **CheckoutFacade** → **InventoryService** (`reserve`): Stock is reserved.
8. **CheckoutFacade** → **PaymentService** (`charge`): The card is declined.
9. **CheckoutFacade** → **InventoryService** (`release()`): The facade undoes the reservation. The controller never has to know about this cleanup.

## Small example

```java
class Inventory { void reserve(String sku) { System.out.println("reserved " + sku); } }
class Payment   { String charge(int amount) { System.out.println("charged " + amount); return "pay_1"; } }
class Shipping  { void book(String sku)     { System.out.println("shipping booked"); } }
class Mailer    { void send(String msg)     { System.out.println("mail: " + msg); } }

class CheckoutFacade {
    private final Inventory inv = new Inventory();
    private final Payment pay = new Payment();
    private final Shipping ship = new Shipping();
    private final Mailer mail = new Mailer();

    String placeOrder(String sku, int amount) {
        inv.reserve(sku);
        String paymentId = pay.charge(amount);
        ship.book(sku);
        mail.send("Order placed for " + sku);
        return paymentId;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new CheckoutFacade().placeOrder("SHOE-42", 1499));
    }
}
```

**Expected output:**

```text
reserved SHOE-42
charged 1499
shipping booked
mail: Order placed for SHOE-42
pay_1
```

## Hands-on: more code and commands

### Facade as a Spring service with cleanup

```java
@Service
@RequiredArgsConstructor
public class CheckoutFacade {
    private final InventoryClient inventory;
    private final PaymentClient payment;
    private final ShippingClient shipping;
    private final NotificationClient notifications;

    public OrderResult placeOrder(Cart cart) {
        Reservation r = inventory.reserve(cart.items());
        try {
            Payment p = payment.charge(cart.userId(), cart.total());
            Shipment s = shipping.book(cart.address(), cart.items());
            notifications.orderPlaced(cart.userId(), s.trackingId());
            return OrderResult.ok(p.id(), s.trackingId());
        } catch (PaymentDeclinedException e) {
            inventory.release(r.id());        // cleanup the caller never has to think about
            return OrderResult.declined(e.getMessage());
        }
    }
}

@RestController
@RequiredArgsConstructor
class OrderController {
    private final CheckoutFacade checkout;

    @PostMapping("/orders")
    OrderResult place(@RequestBody Cart cart) { return checkout.placeOrder(cart); }
}
```

### Facades you already use

- `JdbcTemplate` hides connections, statements, result sets and exception translation.
- `RestClient` / `RestTemplate` hide HTTP connection handling.
- SLF4J's `LoggerFactory.getLogger()` hides how logging backends are wired.
- An API gateway or "backend for frontend" is a facade at the system level.

### Facade vs similar patterns

| Pattern | Purpose |
|---|---|
| Facade | simplify many classes behind one entry point |
| Adapter | make one existing interface look like another |
| Mediator | coordinate objects that talk to each other; they know the mediator |

## Real project use

In microservices, an "orchestrator" service or a BFF (backend for frontend) is a facade: the mobile app calls one endpoint, and it calls five services. Inside a monolith, a facade service keeps controllers thin and gives tests one place to mock.

## Common mistakes

- Turning the facade into a "god class" that holds business logic for everything. It should mostly delegate.
- Hiding the subsystems completely so advanced callers can't use them when they need to. A facade adds a simple path; it doesn't have to block the others.
- Forgetting cleanup and rollback when a later step fails.

## Interview corner

<details><summary>What problem does Facade solve?</summary>
It reduces how much a caller has to know. Instead of coordinating several subsystems in the right order, the caller makes one call, and the facade handles order, errors and cleanup.
</details>

<details><summary>How is Facade different from Adapter?</summary>
Adapter changes the shape of one interface so it fits what the client expects. Facade defines a new, simpler interface over many classes.
</details>

<details><summary>Give a Java or Spring example.</summary>
JdbcTemplate is a facade over JDBC: one call like queryForObject() hides getting a connection, preparing a statement, mapping the result set, closing resources and translating SQLExceptions.
</details>

## Quick revision

- **Purpose:** one simple entry point in front of a complex subsystem.
- **Keeps:** controllers thin, step order and cleanup in one place.
- **Examples:** JdbcTemplate, RestTemplate, API gateway, BFF.
- **Not:** Adapter (interface conversion) or Mediator (colleagues talk through it).
- **Watch out:** don't let it grow into a god class.
