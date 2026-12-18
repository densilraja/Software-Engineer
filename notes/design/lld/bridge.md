# Bridge

> **Level:** Intermediate · Bridge splits a class into two separate hierarchies, the "what" and the "how", connected by a reference, so each side can grow without multiplying subclasses.

## In one line

Bridge says: don't make one subclass for every combination; keep two small hierarchies and let one hold a reference to the other.

## Real-life analogy

A TV remote and a TV. Any remote (basic, voice, phone app) can control any TV brand (Sony, LG, Samsung). Remotes and TVs are designed separately; the infrared signal between them is the bridge.

## Why it exists

- **Without it:** you need `UrgentSmsAlert`, `UrgentEmailAlert`, `ReminderSms`, `ReminderEmail`, and adding WhatsApp adds two more classes. Types × channels grows like a multiplication table.
- **With it:** 2 notification types + 3 channels = 5 classes, and adding a channel is one class.

## How it works

Each numbered step below matches one move in the animation above.

1. **Order events** → **UrgentAlert** (`new UrgentAlert(sms)`): The client picks what kind of message (UrgentAlert) and how it travels (SMS) separately.
2. **UrgentAlert** → **Notification** (`extends Notification`): UrgentAlert decides the content: prefix "URGENT", retry three times.
3. **Notification** → **Channel** (`channel.deliver(text)`): The abstraction holds a reference to a Channel. That reference is the bridge.
4. **Channel** → **SmsChannel** (`SMS gateway`): The SMS implementation does the actual sending.
5. **Reminder** → **EmailChannel** (`Reminder + Email`): Any notification type works with any channel. 2 types × 2 channels need 4 small classes, not 4 combined subclasses (and adding WhatsApp adds one class, not two).

## Small example

```java
interface Channel { void deliver(String to, String text); }

class SmsChannel implements Channel {
    public void deliver(String to, String text) { System.out.println("SMS to " + to + ": " + text); }
}
class EmailChannel implements Channel {
    public void deliver(String to, String text) { System.out.println("EMAIL to " + to + ": " + text); }
}

abstract class Notification {
    protected final Channel channel;            // the bridge
    Notification(Channel channel) { this.channel = channel; }
    abstract void send(String to, String msg);
}

class UrgentAlert extends Notification {
    UrgentAlert(Channel c) { super(c); }
    void send(String to, String msg) { channel.deliver(to, "URGENT: " + msg); }
}
class Reminder extends Notification {
    Reminder(Channel c) { super(c); }
    void send(String to, String msg) { channel.deliver(to, "Reminder: " + msg); }
}

public class Main {
    public static void main(String[] args) {
        new UrgentAlert(new SmsChannel()).send("98450xxxxx", "Payment failed");
        new Reminder(new EmailChannel()).send("densil@example.com", "Cart expires today");
    }
}
```

**Expected output:**

```text
SMS to 98450xxxxx: URGENT: Payment failed
EMAIL to densil@example.com: Reminder: Cart expires today
```

## Hands-on: more code and commands

### The class count difference

| Notification types | Channels | Subclass for each combination | Bridge |
|---|---|---|---|
| 2 | 2 | 4 | 4 |
| 2 | 3 | 6 | 5 |
| 4 | 5 | 20 | 9 |

### Bridge in Spring

```java
public interface Channel { void deliver(String to, String text); }

@Component("sms")   class SmsChannel implements Channel   { /* Twilio / MSG91 */ }
@Component("email") class EmailChannel implements Channel { /* JavaMailSender */ }
@Component("whatsapp") class WhatsAppChannel implements Channel { /* WhatsApp Business API */ }

@Service
@RequiredArgsConstructor
public class NotificationService {
    private final Map<String, Channel> channels;   // Spring injects all beans by name

    public void urgent(String channelName, String to, String msg) {
        new UrgentAlert(channels.get(channelName)).send(to, msg);
    }
}
```

### Bridges you already use

- **JDBC:** your code uses the `Connection`/`Statement` API (abstraction); MySQL or Postgres drivers are the implementations.
- **SLF4J:** you log through `Logger` (abstraction); Logback or Log4j2 does the writing.
- **Spring `ResourceLoader`**: same `Resource` API for classpath, file and URL resources.

### Bridge vs Adapter vs Strategy

- **Adapter** fixes an interface mismatch after the fact.
- **Bridge** is designed up front to let two dimensions vary independently.
- **Strategy** swaps one algorithm; Bridge splits a whole abstraction hierarchy from an implementation hierarchy. Structurally they look similar; the intent differs.

## Real project use

Notification systems (message type × channel), report exports (report type × format: PDF, Excel, CSV), storage (domain repository × backend: S3, local disk), and cross-platform UI (control × renderer).

## Common mistakes

- Using inheritance for both dimensions and ending up with a class for every combination.
- Making the abstraction depend on a concrete implementation class instead of the interface.
- Adding Bridge when one dimension will never vary; then it is just extra indirection.

## Interview corner

<details><summary>What problem does Bridge solve?</summary>
The class explosion that happens when two independent dimensions (like message type and delivery channel) are combined through inheritance. Bridge keeps them in separate hierarchies connected by composition.
</details>

<details><summary>Give a real Java example of Bridge.</summary>
JDBC. Application code programs against the JDBC interfaces, and each database vendor's driver implements them. You can change the database without changing the code, and the API can evolve separately from the drivers.
</details>

<details><summary>How is Bridge different from Adapter?</summary>
Adapter makes an existing incompatible interface usable, usually after the classes already exist. Bridge is a design decision made up front so that abstraction and implementation can change independently.
</details>

## Quick revision

- **Purpose:** separate "what" (abstraction) from "how" (implementation).
- **Mechanism:** abstraction holds a reference to an implementor interface.
- **Benefit:** classes grow as types + channels, not types × channels.
- **Examples:** JDBC drivers, SLF4J, notification type × channel.
- **vs Adapter:** designed up front vs fixing a mismatch later.
