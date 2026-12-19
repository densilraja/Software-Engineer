# Decorator

> **Level:** Intermediate · Decorator adds responsibilities to an object dynamically by wrapping it in another object with the same interface.

## In one line

Decorator adds responsibilities to an object dynamically by wrapping it in another object with the same interface.

## Real-life analogy

Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.

## Why it exists

- **Without it:** Without **Decorator**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Decorator adds responsibilities to an object dynamically by wrapping it in another object with the same interface.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Write**

1. **Client** → **CompressionDecorator** (`write("salary=…")`): The client only knows the DataSource interface.
2. **CompressionDecorator** (`compress (2 KB → 600 B)`): The outer decorator adds its behaviour…
3. **CompressionDecorator** → **EncryptionDecorator** (`inner.write(compressed)`): …then delegates to the wrapped object.
4. **EncryptionDecorator** (`AES encrypt`): The next layer adds encryption.
5. **EncryptionDecorator** → **FileDataSource** (`inner.write(encrypted)`): The core object does the real I/O.
6. **FileDataSource** → **secrets.dat** (`bytes`): Three objects, one interface, behaviour composed at runtime.

**Read**

7. **Client** → **CompressionDecorator** (`read()`): Reading unwinds in reverse.
8. **CompressionDecorator** → **EncryptionDecorator** (`inner.read()`): Delegates inward first.
9. **EncryptionDecorator** → **FileDataSource** (`inner.read()`): Raw bytes from disk.
10. **EncryptionDecorator** → **CompressionDecorator** (`decrypted`): Decrypt on the way out.
11. **CompressionDecorator** → **Client** (`decompressed text`): The client gets the original string.

## Small example

```java
// Minimal example: Decorator
interface DataSource { String read(); void write(String data); }

class FileDataSource implements DataSource { ... }

abstract class DataSourceDecorator implements DataSource {
  protected final DataSource inner;
  DataSourceDecorator(DataSource inner) { this.inner = inner; }
  public String read() { return inner.read(); }
  public void write(String d) { inner.write(d); }
}

class EncryptionDecorator extends DataSourceDecorator {
  EncryptionDecorator(DataSource in) { super(in); }
  public void write(String d) { inner.write(encrypt(d)); }
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Decorator** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Decorator** locally.
- Copying a snippet from the internet without checking how **Decorator** behaves under real production load.

## Interview corner

<details><summary>Why use decorator instead of subclassing?</summary>
It lets you combine features at runtime without creating a subclass for every combination, following open/closed.
</details>

<details><summary>Give a JDK example.</summary>
Java I/O streams: BufferedInputStream wrapping FileInputStream, both InputStreams.
</details>

<details><summary>Explain Decorator in simple words.</summary>
Decorator adds responsibilities to an object dynamically by wrapping it in another object with the same interface. Think of it like this: Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.
</details>

## Quick revision

- **What it is:** Decorator adds responsibilities to an object dynamically by wrapping it in another object with the same interface.
- Same interface, wraps an inner object, adds behaviour.
- Stackable; order matters.
- Java I/O, collections wrappers, resilience decorators.
- `new BufferedReader(new InputStreamReader(new GZIPInputStream(in)))`.

<details><summary>Quick comparison table (extra reference)</summary>

| | Decorator | Inheritance | Proxy |
|---|---|---|---|
| When chosen | Runtime, per object | Compile time, per class | Usually fixed |
| Combinations | Stack freely | Class explosion | Typically one |
| Intent | Add behaviour | Specialise | Control access |

</details>
