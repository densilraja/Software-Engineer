# Classes and Objects

> **Level:** Intermediate · Python OOP is like Java's but lighter: no access modifiers, `self` is explicit.

## In one line

A class bundles data and methods; `__init__` is the constructor, `self` is the current object, and dataclasses remove boilerplate.

## Real-life analogy

A class is a server template, each object is one real server built from it.

## Why it exists

Group state and behaviour, for example a client that holds a session and has methods to call an API.

## How it works

```python
from dataclasses import dataclass, field

class Server:
    count = 0                                  # class attribute (shared)

    def __init__(self, name: str, ip: str):
        self.name = name                       # instance attributes
        self.ip = ip
        Server.count += 1

    def url(self, port: int = 80) -> str:
        return f"http://{self.ip}:{port}"

    def __repr__(self):
        return f"Server({self.name!r}, {self.ip!r})"

class DbServer(Server):                        # inheritance
    def url(self, port: int = 3306) -> str:
        return f"mysql://{self.ip}:{port}"

@dataclass
class Check:
    name: str
    ok: bool = False
    tags: list[str] = field(default_factory=list)
```

- `_name` means "internal by convention"; nothing is truly private.
- `@property` for getters, `@staticmethod` and `@classmethod` too.
- Dunder methods (`__str__`, `__eq__`, `__len__`) customise behaviour.

## Small example

```python
web = Server("web-01", "10.0.1.5")
db = DbServer("db-01", "10.0.2.5")
for s in (web, db):
    print(s, s.url())
print(Check("disk", ok=True))
```

## Hands-on: more code and commands

```python
print(isinstance(db, Server), DbServer.__mro__)
```

## Real project use

A `SlackNotifier` class with a webhook URL and `send()` method, reused across scripts.

## Common mistakes

- Forgetting `self` as the first parameter.
- Mutable class attributes shared by all objects by accident.

## Interview corner

<details><summary>What does @dataclass give you?</summary>

It generates __init__, __repr__ and __eq__ from the field annotations, like a Java record or Lombok @Data.
</details>

## Quick revision

- class, __init__, self, inheritance with class B(A).
- @dataclass for data holders.
- Underscore prefix = internal by convention.
