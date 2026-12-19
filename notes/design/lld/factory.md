# Factory & Abstract Factory

> **Level:** Beginner · Factories centralise object creation so client code asks for "a notifier for SMS" instead of calling new TwilioSmsNotifier(...) everywhere.

## In one line

Factories centralise object creation so client code asks for "a notifier for SMS" instead of calling new TwilioSmsNotifier(...) everywhere.

## Real-life analogy

Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.

## Why it exists

- **Without it:** Without **Factory & Abstract Factory**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Factories centralise object creation so client code asks for "a notifier for SMS" instead of calling new TwilioSmsNotifier(...) everywhere.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Create**

1. **OrderService** → **NotifierFactory** (`get(SMS)`): The client asks for behaviour, not a concrete class.
2. **NotifierFactory** (`lookup SMS`): The factory knows which implementation serves the channel.
3. **NotifierFactory** → **SmsNotifier** (`return SmsNotifier`): Returned as the Notifier interface.
4. **OrderService** → **SmsNotifier** (`send("+91…", "Order shipped")`): OrderService never mentions SmsNotifier.

**Extend**

5. **WhatsAppNotifier** (`@Component, channel()=WHATSAPP`): A new implementation is added.
6. **WhatsAppNotifier** → **NotifierFactory** (`registered at startup`): The registry factory collects all Notifier beans; no edits.
7. **OrderService** → **NotifierFactory** (`get(WHATSAPP)`): Existing callers get the new channel automatically.

## Small example

```java
// Minimal example: Factory & Abstract Factory
@Component
class NotifierFactory {
  private final Map<Channel, Notifier> byChannel;
  NotifierFactory(List<Notifier> all) {
    byChannel = all.stream().collect(toMap(Notifier::channel, n -> n));
  }
  Notifier get(Channel ch) { return byChannel.get(ch); }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Simple factory

```java
enum Channel { EMAIL, SMS, PUSH }

interface Notifier { void send(String to, String msg); }

class NotifierFactory {
  static Notifier create(Channel ch) {
    return switch (ch) {
      case EMAIL -> new EmailNotifier();
      case SMS   -> new SmsNotifier();
      case PUSH  -> new PushNotifier();
    };
  }
}
Notifier n = NotifierFactory.create(user.preferredChannel());
```

### Factory Method (GoF)

A superclass defines the algorithm and leaves creation to subclasses:
```java
abstract class ReportExporter {
  void export(Report r) { Writer w = createWriter(); w.write(r); }
  protected abstract Writer createWriter();          // factory method
}
class PdfExporter extends ReportExporter { protected Writer createWriter() { return new PdfWriter(); } }
```

### Abstract Factory

Create **families** that must match:
```java
interface UiFactory { Button button(); Checkbox checkbox(); }
class DarkThemeFactory  implements UiFactory { ... }
class LightThemeFactory implements UiFactory { ... }
```
Swapping the factory swaps the whole family consistently (cloud SDK clients per provider, DB dialect objects).

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Factory & Abstract Factory** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Factory & Abstract Factory** locally.
- Copying a snippet from the internet without checking how **Factory & Abstract Factory** behaves under real production load.

## Interview corner

<details><summary>Factory Method vs Abstract Factory?</summary>
Factory Method lets subclasses decide which single product to create; Abstract Factory provides an interface to create a family of related products.
</details>

<details><summary>Why are static factory methods often preferred to constructors?</summary>
They have names, can return cached instances or subtypes, and can hide implementation classes (Effective Java item 1).
</details>

<details><summary>Explain Factory & Abstract Factory in simple words.</summary>
Factories centralise object creation so client code asks for "a notifier for SMS" instead of calling new TwilioSmsNotifier(... ) everywhere.
</details>

## Quick revision

- **What it is:** Factories centralise object creation so client code asks for "a notifier for SMS" instead of calling new TwilioSmsNotifier(...) everywhere.
- Factories hide `new` and concrete types.
- Registry factories stay open for extension.
- Abstract factory = consistent families.
- Creation logic is complex or conditional.
