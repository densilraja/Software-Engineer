# Factory & Abstract Factory

> Factories **centralise object creation** so client code asks for "a notifier for SMS" instead of calling `new TwilioSmsNotifier(...)` everywhere. The **Factory Method** creates one product; the **Abstract Factory** creates families of related products.

## Simple factory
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

## Registry-based factory (OCP friendly)
```java
@Component
class NotifierFactory {
  private final Map<Channel, Notifier> byChannel;
  NotifierFactory(List<Notifier> all) {
    byChannel = all.stream().collect(toMap(Notifier::channel, n -> n));
  }
  Notifier get(Channel ch) { return byChannel.get(ch); }
}
```
New channel = new `@Component` class; the factory doesn't change.

## Factory Method (GoF)
A superclass defines the algorithm and leaves creation to subclasses:
```java
abstract class ReportExporter {
  void export(Report r) { Writer w = createWriter(); w.write(r); }
  protected abstract Writer createWriter();          // factory method
}
class PdfExporter extends ReportExporter { protected Writer createWriter() { return new PdfWriter(); } }
```

## Abstract Factory
Create **families** that must match:
```java
interface UiFactory { Button button(); Checkbox checkbox(); }
class DarkThemeFactory  implements UiFactory { ... }
class LightThemeFactory implements UiFactory { ... }
```
Swapping the factory swaps the whole family consistently (cloud SDK clients per provider, DB dialect objects).

## In the JDK and Spring
`List.of()`, `Calendar.getInstance()`, `NumberFormat.getInstance(locale)`, `DriverManager.getConnection()`, Spring's `BeanFactory`, `FactoryBean`, `@Bean` methods.

## When to use
- Creation logic is complex or conditional.
- You want to hide concrete classes behind interfaces.
- Instances may be cached/pooled (`Integer.valueOf`).

## Interview questions
<details><summary>Factory Method vs Abstract Factory?</summary>Factory Method lets subclasses decide which single product to create; Abstract Factory provides an interface to create a family of related products.</details>
<details><summary>Why are static factory methods often preferred to constructors?</summary>They have names, can return cached instances or subtypes, and can hide implementation classes (Effective Java item 1).</details>

## Quick recap
- Factories hide `new` and concrete types.
- Registry factories stay open for extension.
- Abstract factory = consistent families.
