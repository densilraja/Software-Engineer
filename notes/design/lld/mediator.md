# Mediator

> **Level:** Intermediate · Mediator puts the rules for how a group of objects interact into one object, so they talk to the mediator instead of to each other.

## In one line

Instead of every object knowing every other object, each one only knows the mediator, and the mediator decides who reacts.

## Real-life analogy

Air traffic control. Pilots don't radio every other plane to agree who lands first. They all talk to the tower, and the tower tells each plane what to do.

## Why it exists

- **Without it:** in a form with country, state, PIN and submit, each widget references the others. Five widgets means up to twenty connections, and changing one rule means editing several classes.
- **With it:** each widget reports "I changed" to the mediator, and all the rules live in one place.

## How it works

Each numbered step below matches one move in the animation above.

1. **Country dropdown** → **AddressFormMediator** (`changed("India")`): The dropdown only tells the mediator. It doesn't know other widgets exist.
2. **AddressFormMediator** → **State dropdown** (`load Indian states`): The mediator decides who should react.
3. **AddressFormMediator** → **PIN code field** (`6-digit rule`): It switches the PIN validation to six digits.
4. **AddressFormMediator** → **Submit button** (`disable`): Submit stays disabled until the form is valid.
5. **PIN code field** → **AddressFormMediator** (`valid("560001")`): When the PIN becomes valid, it reports to the mediator.
6. **AddressFormMediator** → **Submit button** (`enable`): All the rules live in one class instead of every widget referencing every other.

## Small example

A tiny chat room mediator.

```java
import java.util.*;

interface ChatRoom { void join(User u); void send(String from, String msg); }

class User {
    final String name;
    private final ChatRoom room;
    User(String name, ChatRoom room) { this.name = name; this.room = room; room.join(this); }
    void say(String msg) { room.send(name, msg); }
    void receive(String from, String msg) { System.out.println(name + " got from " + from + ": " + msg); }
}

class GroupChat implements ChatRoom {
    private final List<User> users = new ArrayList<>();
    public void join(User u) { users.add(u); }
    public void send(String from, String msg) {
        for (User u : users) if (!u.name.equals(from)) u.receive(from, msg);
    }
}

public class Main {
    public static void main(String[] args) {
        ChatRoom room = new GroupChat();
        User a = new User("Asha", room);
        new User("Ravi", room);
        new User("Meena", room);
        a.say("Standup in 5 minutes");
    }
}
```

**Expected output:**

```text
Ravi got from Asha: Standup in 5 minutes
Meena got from Asha: Standup in 5 minutes
```

Users never hold references to each other; only the room does.

## Hands-on: more code and commands

### Form mediator

```java
interface FormMediator { void changed(Widget w); }

abstract class Widget {
    protected FormMediator mediator;
    void setMediator(FormMediator m) { this.mediator = m; }
    protected void fire() { mediator.changed(this); }
}

class AddressFormMediator implements FormMediator {
    private final Dropdown country, state;
    private final TextField pin;
    private final Button submit;

    AddressFormMediator(Dropdown country, Dropdown state, TextField pin, Button submit) {
        this.country = country; this.state = state; this.pin = pin; this.submit = submit;
        List.of(country, state, pin, submit).forEach(w -> w.setMediator(this));
    }

    public void changed(Widget w) {
        if (w == country) {
            state.setOptions(StatesRepo.forCountry(country.value()));
            pin.setPattern(country.value().equals("India") ? "\\d{6}" : "\\d{5}");
        }
        submit.setEnabled(state.hasValue() && pin.isValid());
    }
}
```

### Mediator in Spring

- **`ApplicationEventPublisher`** is a mediator-like hub: publishers and listeners don't know each other.
- A **service that coordinates several repositories and clients** is often a mediator in disguise.
- In microservices, a **saga orchestrator** mediates between order, payment and inventory services.

### Mediator vs Observer vs Facade

| Pattern | Direction | Knows |
|---|---|---|
| Mediator | colleagues → mediator → colleagues | mediator holds rules about specific colleagues |
| Observer | subject → any subscribers | subject knows only a listener interface |
| Facade | client → facade → subsystems | subsystems don't know the facade exists |

## Real project use

Complex forms and wizards, chat rooms, auction or bidding rooms, game lobbies, workflow orchestrators (sagas), and UI screens where many components affect each other.

## Common mistakes

- Letting the mediator become a huge god object with every rule in the app; split it per screen or per workflow.
- Colleagues still calling each other directly "just this once", which brings back the tangle.
- Using Mediator for a simple one-to-many broadcast; Observer is simpler there.

## Interview corner

<details><summary>What problem does Mediator solve?</summary>
It removes many-to-many references between objects. Each object talks only to the mediator, which reduces coupling and keeps interaction rules in one place.
</details>

<details><summary>Mediator vs Observer?</summary>
Observer is a one-to-many broadcast where the subject doesn't know what listeners do. Mediator coordinates a known set of colleagues and contains the logic about how they affect each other. Mediators are often implemented using observer-style notifications.
</details>

<details><summary>What is the downside of Mediator?</summary>
The mediator can grow into a large, complex class that knows too much. Keep one mediator per screen, room or workflow.
</details>

## Quick revision

- **Purpose:** objects talk through one hub, not to each other.
- **Benefit:** fewer connections, interaction rules in one place.
- **Examples:** chat rooms, form logic, air traffic control, saga orchestrators.
- **vs Observer:** coordinated rules vs simple broadcast.
- **Watch out:** god-object mediators.
