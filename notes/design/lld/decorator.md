# Decorator

> **Decorator** adds responsibilities to an object **dynamically** by wrapping it in another object with the **same interface**. Decorators can be stacked, avoiding a subclass explosion.

## Example: layering behaviour on a data source
```java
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
  public String read() { return decrypt(inner.read()); }
}
class CompressionDecorator extends DataSourceDecorator {
  CompressionDecorator(DataSource in) { super(in); }
  public void write(String d) { inner.write(compress(d)); }
  public String read() { return decompress(inner.read()); }
}

DataSource ds = new CompressionDecorator(new EncryptionDecorator(new FileDataSource("secrets.dat")));
ds.write("salary=…");   // compress → encrypt → file
```
Without decorators you'd need `EncryptedFile`, `CompressedFile`, `EncryptedCompressedFile`, … for every combination.

## Order matters
`Compression(Encryption(file))`: compress first, then encrypt (good: encrypted data doesn't compress well). Reversing the wrappers changes behaviour.

## Real examples
- `new BufferedReader(new InputStreamReader(new GZIPInputStream(in)))`.
- `Collections.unmodifiableList(list)`, `synchronizedMap`.
- Servlet filters / `HttpServletRequestWrapper`.
- Resilience4j decorators: `Decorators.ofSupplier(call).withRetry(r).withCircuitBreaker(cb).decorate()`.
- Spring `BeanPostProcessor`s returning wrapped beans (close cousin: proxies).

## Decorator vs inheritance vs proxy
| | Decorator | Inheritance | Proxy |
|---|---|---|---|
| When chosen | Runtime, per object | Compile time, per class | Usually fixed |
| Combinations | Stack freely | Class explosion | Typically one |
| Intent | Add behaviour | Specialise | Control access |

## Interview questions
<details><summary>Why use decorator instead of subclassing?</summary>It lets you combine features at runtime without creating a subclass for every combination, following open/closed.</details>
<details><summary>Give a JDK example.</summary>Java I/O streams: BufferedInputStream wrapping FileInputStream, both InputStreams.</details>

## Quick recap
- Same interface, wraps an inner object, adds behaviour.
- Stackable; order matters.
- Java I/O, collections wrappers, resilience decorators.
