# Variables, Locals & Outputs

> **Level:** Beginner · Variables are a module's inputs, locals are computed names inside it, outputs are what it returns.

## In one line

Variables are a module's inputs, locals are computed names inside it, outputs are what it returns.

## Real-life analogy

Think of it like a printed birthday card template with blank lines for Name and Age—you reuse the same card and only swap the values per person.

## Why it exists

- **Without it:** Without **Variables, Locals & Outputs**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Variables are a module's inputs, locals are computed names inside it, outputs are what it returns.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **subnets** → **count[0]** (`index 0 = a`): Unchanged.
2. **subnets** → **count[1]** (`index 1 now = c`): Index 1 was b, now it's c → replace.
3. **count[2]** (`index 2 gone → destroy`): Removing one middle item recreates two resources!
4. **subnets** → **each["a"]** (`key a unchanged`): Instances are keyed by name.
5. **subnets** → **each["b"]** (`key b removed → destroy`): Only the removed item is destroyed.
6. **subnets** → **each["c"]** (`key c unchanged`): Nothing else moves.

## Small example

```hcl
// Minimal example: Variables, Locals & Outputs
locals {
  name_prefix = "shop-${var.env}"
  common_tags = { Env = var.env, Owner = "platform" }
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Variables, Locals & Outputs.

## Real project use

When spinning up identical **dev, staging, and prod** AWS environments, teams store this in Git instead of clicking in the console.

## Common mistakes

- Skipping the basics of **Variables, Locals & Outputs** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Variables, Locals & Outputs** locally.
- Copying a snippet from the internet without checking how **Variables, Locals & Outputs** behaves under real production load.

## Interview corner

<details><summary>count vs for_each?</summary>
count uses numeric indexes (fine for N identical things). for_each uses map/set keys, so adding or removing one item doesn't shift and recreate others.
</details>

<details><summary>Does sensitive = true encrypt the value?</summary>
No. It only hides it in CLI output; it's still stored in plain text in state.
</details>

<details><summary>Explain Variables, Locals & Outputs in simple words.</summary>
Variables are a module's inputs, locals are computed names inside it, outputs are what it returns. Think of it like this: Think of it like a printed birthday card template with blank lines for Name and Age—you reuse the same card and only swap the values per person.
</details>

## Quick revision

- **What it is:** Variables are a module's inputs, locals are computed names inside it, outputs are what it returns.
- **Watch out:** Skipping the basics of Variables, Locals & Outputs and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `index 0 = a` and finishes at `for k, s in … : k => s.id`.
- **Remember the analogy:** Think of it like a printed birthday card template with blank lines for Name and Age—you reuse the same card and…
- Practice **Variables, Locals & Outputs** once with a small snippet before moving to the next lesson.
