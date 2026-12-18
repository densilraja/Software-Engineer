# Entity Mappings & Relationships

> **Level:** Beginner · Annotations map classes to tables and fields to columns, and relationship annotations decide which side owns the foreign key.

## In one line

The side that holds the foreign key column is the owning side, and only that side's changes reach the database.

## Real-life analogy

A school register. Each student card (Order) has the class name written on it (the foreign key). The class teacher also keeps a list of students (Customer.orders), but that list is just a copy for convenience. If you only add a name to the teacher's list and never write the class on the student's card, the office never knows the student joined.

## Why it exists

- **Without it:** you join tables by hand and keep IDs in sync yourself.
- **With it:** you navigate `order.getCustomer()` and `customer.getOrders()` like normal Java, and Hibernate writes the right foreign keys and join tables.

## How it works

Each numbered step below matches one move in the animation above.

**Mapping a relationship**

1. **Hibernate** → **Order** (`@ManyToOne customer`): The side with the foreign key column is the owning side. Here that is Order.
2. **Order** → **orders table** (`customer_id column`): Hibernate writes the FK from the owning side only.
3. **Customer** → **Order** (`mappedBy="customer"`): The Customer side is the inverse side. It mirrors the relation but never writes the FK.
4. **Order** → **Product** (`@ManyToMany`): Order and Product are many-to-many.
5. **Product** → **order_product** (`order_product rows`): A join table holds pairs of order_id and product_id.

**Only the inverse side updated**

6. **Customer** → **Order** (`customer.getOrders().add(o)`): Adding only to the inverse list does not set order.customer.
7. **Order** → **orders table** (`customer_id = NULL`): The FK stays NULL. Always set both sides, ideally in a helper method like addOrder().

## Small example

```java
@Entity
public class Customer {
    @Id @GeneratedValue private Long id;
    private String name;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Order> orders = new ArrayList<>();

    public void addOrder(Order o) {      // keep both sides in sync
        orders.add(o);
        o.setCustomer(this);
    }
}

@Entity
@Table(name = "orders")
public class Order {
    @Id @GeneratedValue private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @ManyToMany
    @JoinTable(name = "order_product",
        joinColumns = @JoinColumn(name = "order_id"),
        inverseJoinColumns = @JoinColumn(name = "product_id"))
    private Set<Product> products = new HashSet<>();
}
```

**Expected output** (saving a customer with two orders):

```text
insert into customer (name, id) values (?, ?)
insert into orders (customer_id, id) values (?, ?)
insert into orders (customer_id, id) values (?, ?)
```

## Hands-on: more code and commands

### Cheat sheet

| Relationship | Owning side | Default fetch | Typical use |
|---|---|---|---|
| `@ManyToOne` | this side (has FK) | EAGER (make it LAZY) | order → customer |
| `@OneToMany(mappedBy)` | the other side | LAZY | customer → orders |
| `@OneToOne` | side with `@JoinColumn` | EAGER (make it LAZY) | user → profile |
| `@ManyToMany` | side with `@JoinTable` | LAZY | order ↔ product |

### Cascade and orphan removal

```java
customer.addOrder(new Order());     // CascadeType.PERSIST saves the new order with the customer
customer.getOrders().remove(0);     // orphanRemoval = true deletes that order row
```

Use cascade only from a parent to children it owns (customer → orders, order → items). Never cascade REMOVE across a ManyToMany: deleting one order would delete shared products.

### Prefer a join entity for ManyToMany with extra columns

```java
@Entity
class OrderItem {                    // order_item(order_id, product_id, qty, price)
    @Id @GeneratedValue Long id;
    @ManyToOne(fetch = FetchType.LAZY) Order order;
    @ManyToOne(fetch = FetchType.LAZY) Product product;
    int qty;
    BigDecimal price;
}
```

## Real project use

Order systems almost never use a bare `@ManyToMany` between Order and Product, because they need quantity and price at the time of purchase. They model `OrderItem` as its own entity with two `@ManyToOne` links, which is easier to query and to extend.

## Common mistakes

- Updating only the inverse side (`customer.getOrders().add(o)`) and getting a NULL foreign key.
- Using `List` for a `@ManyToMany` and getting delete-all-then-reinsert behaviour. Use `Set`.
- `CascadeType.ALL` on a `@ManyToOne`, so saving an order tries to save or delete the customer.
- Writing `equals/hashCode` with all fields or the generated id only, which breaks sets before the entity is saved.

## Interview corner

<details><summary>What does mappedBy mean?</summary>
It marks the inverse side of a bidirectional relationship and names the field on the owning side. The inverse side is not used to write the foreign key.
</details>

<details><summary>What is orphanRemoval?</summary>
When a child is removed from the parent's collection, Hibernate deletes the child row. CascadeType.REMOVE only deletes children when the parent itself is deleted.
</details>

<details><summary>Why make @ManyToOne lazy?</summary>
It is EAGER by default, so every query for the child also loads the parent, often with extra queries. LAZY plus explicit fetch joins gives you control.
</details>

<details><summary>When would you replace @ManyToMany with an entity?</summary>
As soon as the link needs data of its own, such as quantity, price or created date. A join entity with two ManyToOne relations is clearer and easier to query.
</details>

## Quick revision

- **Owning side:** the side with the FK column (`@ManyToOne`, `@JoinColumn`, `@JoinTable`).
- **mappedBy:** marks the inverse side, which never writes the FK.
- **Keep both sides in sync** with helper methods like `addOrder()`.
- **Cascade** from parent to owned children only. Never REMOVE across ManyToMany.
- **Join entity** when a link needs its own columns (OrderItem).
