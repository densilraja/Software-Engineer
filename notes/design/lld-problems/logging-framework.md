# Design a Logging Framework

> **Level:** Beginner · Design a small logging library like SLF4J/Logback: log levels, loggers, formatters, multiple appenders, and thread-safe, low-cost logging.

## In one line

A logging framework filters messages by level, formats them once, and sends them to one or more destinations such as the console or a file.

## Real-life analogy

A newsroom. Reporters send in stories marked "breaking", "important" or "filler". The editor drops filler on busy days, formats the rest in house style, and sends them to the TV ticker, the website and the print edition, each of which only wants certain kinds of stories.

## Why it exists

- **Without it:** `System.out.println` everywhere, no way to turn debug output off in production, and no files to search after an incident.
- **With it:** each message has a level, the threshold is configurable, and output goes wherever it is needed in a consistent format.

## How it works

Each numbered step below matches one move in the animation above.

1. **OrderService** → **Logger** (`debug("cart loaded")`): DEBUG is below the logger's INFO level.
2. **Logger** → **Dropped** (`filtered`): The message is dropped before any formatting work is done.
3. **OrderService** → **Logger** (`error("payment failed")`): An ERROR message arrives.
4. **Logger** → **Formatter** (`format once`): It is formatted with timestamp, level and thread.
5. **Formatter** → **ConsoleAppender** (`write`): Each appender has its own minimum level. The console takes everything.
6. **Formatter** → **FileAppender** (`write`): The file appender accepts WARN and ERROR, so this one is written to disk too.

## Small example

```java
import java.util.*;

enum Level { DEBUG, INFO, WARN, ERROR }

interface Appender { void append(Level level, String line); }

class ConsoleAppender implements Appender {
    public void append(Level level, String line) { System.out.println(line); }
}

class MemoryFileAppender implements Appender {          // stands in for a file
    final Level min; final List<String> lines = new ArrayList<>();
    MemoryFileAppender(Level min) { this.min = min; }
    public void append(Level level, String line) { if (level.compareTo(min) >= 0) lines.add(line); }
}

class Logger {
    private final String name; private final Level level; private final List<Appender> appenders;
    Logger(String name, Level level, List<Appender> appenders) { this.name = name; this.level = level; this.appenders = appenders; }

    void log(Level l, String msg) {
        if (l.compareTo(level) < 0) return;                 // cheap filter first
        String line = "[" + l + "] " + name + " - " + msg;  // format once
        appenders.forEach(a -> a.append(l, line));
    }
    void debug(String m) { log(Level.DEBUG, m); }
    void info(String m)  { log(Level.INFO, m); }
    void error(String m) { log(Level.ERROR, m); }
}

public class Main {
    public static void main(String[] args) {
        MemoryFileAppender file = new MemoryFileAppender(Level.WARN);
        Logger log = new Logger("OrderService", Level.INFO, List.of(new ConsoleAppender(), file));
        log.debug("cart loaded");
        log.info("order 42 placed");
        log.error("payment failed for order 43");
        System.out.println("file has " + file.lines.size() + " line(s)");
    }
}
```

**Expected output:**

```text
[INFO] OrderService - order 42 placed
[ERROR] OrderService - payment failed for order 43
file has 1 line(s)
```

## Hands-on: more code and commands

### 1. Requirements

- Levels DEBUG, INFO, WARN, ERROR (and FATAL, TRACE if asked).
- Named loggers with their own level; config at startup.
- Multiple appenders: console, file (with rotation), database or remote.
- Configurable format: time, level, thread, logger name, message.
- Thread safe, and cheap when a message is filtered out.

### 2. Classes

```text
LoggerFactory (Singleton) ── getLogger(name) ── caches Logger objects
Logger (name, level, appenders)
LogMessage (time, level, thread, logger, text)
Formatter      ← PatternFormatter, JsonFormatter
Appender       ← ConsoleAppender, FileAppender, AsyncAppender (wraps another)
LogLevel enum
```

### 3. Thread-safe file appender and async wrapper

```java
class FileAppender implements Appender {
    private final BufferedWriter out;
    FileAppender(Path p) throws IOException { out = Files.newBufferedWriter(p, StandardOpenOption.CREATE, StandardOpenOption.APPEND); }
    public synchronized void append(Level level, String line) {
        try { out.write(line); out.newLine(); out.flush(); } catch (IOException e) { System.err.println("log write failed: " + e); }
    }
}

class AsyncAppender implements Appender {                 // Decorator: same interface, adds a queue
    private final BlockingQueue<String> queue = new ArrayBlockingQueue<>(10_000);
    AsyncAppender(Appender target) {
        Thread t = new Thread(() -> {
            try { while (true) target.append(Level.INFO, queue.take()); } catch (InterruptedException ignored) {}
        }, "log-writer");
        t.setDaemon(true); t.start();
    }
    public void append(Level level, String line) { queue.offer(line); }   // drop if full, never block the app
}
```

### 4. Lazy messages

```java
log.debug(() -> "cart = " + expensiveToString(cart));   // Supplier: built only if DEBUG is on
```

SLF4J does the same with placeholders: `log.debug("cart = {}", cart)` formats only when enabled.

### 5. Patterns used

- **Singleton:** LoggerFactory.
- **Strategy:** formatters and appenders.
- **Decorator:** AsyncAppender wraps another appender.
- **Chain of Responsibility (variant):** a message passes through filters and appenders.
- **Factory:** getLogger(name).

## Real project use

SLF4J (API) with Logback or Log4j2 (implementation) is the standard in Spring Boot. Logs often go out as JSON to the console and are shipped to Elasticsearch or Loki for search.

## Common mistakes

- Building log strings with `+` even when the level is off.
- Synchronous file or network appenders that slow every request.
- Logging passwords, tokens or card numbers.
- No rotation, so a log file fills the disk.

## Interview corner

<details><summary>How do you make logging cheap when a level is disabled?</summary>
Check the level first, and build the message lazily (a Supplier or placeholders), so no string work happens for filtered messages.
</details>

<details><summary>How do you keep logging from slowing requests?</summary>
Use an async appender: the request thread puts the message on a bounded queue and a background thread writes it. Decide whether to drop or block when the queue is full.
</details>

<details><summary>Which patterns does a logging framework use?</summary>
Singleton factory, Strategy for appenders and formatters, Decorator for async or filtering appenders, and Factory for creating named loggers.
</details>

## Quick revision

- **Levels:** DEBUG < INFO < WARN < ERROR; filter before formatting.
- **Parts:** Logger, Formatter, Appender, LoggerFactory.
- **Appenders:** each has its own minimum level; many per logger.
- **Performance:** lazy messages, async appender with a bounded queue.
- **Safety:** synchronized writes, rotation, no secrets in logs.
