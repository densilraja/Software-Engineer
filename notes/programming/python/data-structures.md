# Lists, Dicts, Sets and Tuples

> **Level:** Beginner · Most scripts are just loops over lists and lookups in dicts.

## In one line

A list is an ordered changeable sequence, a dict maps keys to values, a set holds unique items, and a tuple is a fixed sequence.

## Real-life analogy

A list is a queue at the counter, a dict is a phone book, a set is a guest list with no repeats, a tuple is a sealed envelope.

## Why it exists

JSON from APIs becomes dicts and lists, so you use these constantly.

## How it works

| Type | Literal | Ordered | Changeable | Duplicates | Java look alike |
| --- | --- | --- | --- | --- | --- |
| list | `[1, 2]` | yes | yes | yes | ArrayList |
| dict | `{"a": 1}` | insertion order | yes | keys unique | LinkedHashMap |
| set | `{1, 2}` | no | yes | no | HashSet |
| tuple | `(1, 2)` | yes | no | yes | record / immutable list |

```python
ips = ["10.0.1.5", "10.0.1.6"]
ips.append("10.0.1.7"); ips[0]; ips[-1]; ips[1:3]
ports = {"ssh": 22, "http": 80}
ports["https"] = 443
ports.get("mysql", 3306)
for svc, port in ports.items():
    print(svc, port)
seen = set(["a", "b", "a"])        # {"a", "b"}
host = ("web-01", 22)
name, port = host                  # unpacking
squares = [n * n for n in range(5)]            # list comprehension
up = {h: True for h in ips}                    # dict comprehension
```

## Small example

Count status codes in an access log:

```python
from collections import Counter
codes = Counter()
with open("/var/log/nginx/access.log") as f:
    for line in f:
        codes[line.split()[8]] += 1
print(codes.most_common(5))
```

## Hands-on: more code and commands

```python
import json
data = json.loads('{"instances": [{"id": "i-1", "state": "running"}]}')
running = [i["id"] for i in data["instances"] if i["state"] == "running"]
print(running)
```

## Real project use

Parsing `aws ... --output json`, grouping servers by tag, de-duplicating IP lists with sets.

## Common mistakes

- `d["missing"]` raises KeyError; use `.get()`.
- Using a list as a default argument (it is shared between calls).

## Interview corner

<details><summary>Why is lookup in a dict or set fast?</summary>

They are hash tables, so checking a key is O(1) on average, while `x in list` scans every item, O(n).
</details>

## Quick revision

- list [], dict {k: v}, set {x}, tuple ().
- Comprehensions build them in one line.
- .get() for safe dict reads, Counter for counting.
