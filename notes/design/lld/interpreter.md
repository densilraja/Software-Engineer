# Interpreter

> **Level:** Advanced · Interpreter represents a small language (like a rule or filter format) as a tree of objects, where each object knows how to evaluate its own part.

## In one line

Interpreter turns text like `amount > 500 AND city == BLR` into a tree of tiny classes, and evaluating the tree gives the answer.

## Real-life analogy

A cooking recipe. "Boil water, then add rice, then simmer for 15 minutes" is a little language. Each instruction is a step you know how to do, and following them in order (some steps contain smaller steps) produces the result.

## Why it exists

- **Without it:** every new discount rule from the marketing team means a developer adds another `if` in Java and does a release.
- **With it:** rules are written as text, stored in the database, parsed into an expression tree and evaluated at runtime.

## How it works

Each numbered step below matches one move in the animation above.

1. **Rule text** → **Parser** (`parse`): A marketing admin writes a rule as text. The parser turns it into a tree of small expression objects.
2. **Parser** → **AndExpr** (`root`): The root is an AND of two smaller expressions.
3. **Context** → **AndExpr** (`interpret(ctx)`): At checkout the tree is evaluated against the order data.
4. **AndExpr** → **GreaterThan** (`interpret`): 740 > 500 is true.
5. **AndExpr** → **Equals** (`interpret`): BLR == BLR is true.
6. **AndExpr** (`true AND true`): Each class knows how to evaluate itself, and the tree combines the answers. New operators are new small classes.

## Small example

```java
import java.util.Map;

interface Expr { boolean interpret(Map<String, Object> ctx); }

record GreaterThan(String field, double value) implements Expr {
    public boolean interpret(Map<String, Object> ctx) { return ((Number) ctx.get(field)).doubleValue() > value; }
}
record Equals(String field, Object value) implements Expr {
    public boolean interpret(Map<String, Object> ctx) { return value.equals(ctx.get(field)); }
}
record And(Expr left, Expr right) implements Expr {
    public boolean interpret(Map<String, Object> ctx) { return left.interpret(ctx) && right.interpret(ctx); }
}
record Or(Expr left, Expr right) implements Expr {
    public boolean interpret(Map<String, Object> ctx) { return left.interpret(ctx) || right.interpret(ctx); }
}

public class Main {
    public static void main(String[] args) {
        // amount > 500 AND (city == BLR OR city == MUM)
        Expr rule = new And(new GreaterThan("amount", 500),
                            new Or(new Equals("city", "BLR"), new Equals("city", "MUM")));
        System.out.println(rule.interpret(Map.of("amount", 740, "city", "BLR")));
        System.out.println(rule.interpret(Map.of("amount", 740, "city", "DEL")));
        System.out.println(rule.interpret(Map.of("amount", 300, "city", "MUM")));
    }
}
```

**Expected output:**

```text
true
false
false
```

## Hands-on: more code and commands

### Terms

| Term | Meaning | Example |
|---|---|---|
| Grammar | rules of the language | `expr := cond (AND|OR cond)*` |
| Terminal expression | a leaf that evaluates directly | `amount > 500` |
| Non-terminal expression | combines other expressions | `And`, `Or`, `Not` |
| Context | data the expression is evaluated against | the order: amount, city |
| Parser | turns text into the tree (not part of the GoF pattern itself) | tokenizer + recursive descent |

### A tiny parser for `a > n AND b == x`

```java
static Expr parse(String text) {
    String[] orParts = text.split("\\s+OR\\s+");
    Expr result = parseAnd(orParts[0]);
    for (int i = 1; i < orParts.length; i++) result = new Or(result, parseAnd(orParts[i]));
    return result;
}

static Expr parseAnd(String text) {
    String[] parts = text.split("\\s+AND\\s+");
    Expr result = parseCond(parts[0]);
    for (int i = 1; i < parts.length; i++) result = new And(result, parseCond(parts[i]));
    return result;
}

static Expr parseCond(String c) {
    String[] t = c.trim().split("\\s+");          // field op value
    return switch (t[1]) {
        case ">"  -> new GreaterThan(t[0], Double.parseDouble(t[2]));
        case "==" -> new Equals(t[0], t[2]);
        default   -> throw new IllegalArgumentException("unknown operator " + t[1]);
    };
}

Expr rule = parse("amount > 500 AND city == BLR");
System.out.println(rule.interpret(Map.of("amount", 740, "city", "BLR")));   // true
```

AND binds tighter than OR here because the text is split on OR first. For real grammars with brackets, use a proper parser generator.

### Don't build it yourself in production: use SpEL

```java
ExpressionParser parser = new SpelExpressionParser();
Expression rule = parser.parseExpression("amount > 500 and (city == 'BLR' or city == 'MUM')");

StandardEvaluationContext ctx = new StandardEvaluationContext(new Order(740, "BLR"));
Boolean eligible = rule.getValue(ctx, Boolean.class);    // true
```

Use `SimpleEvaluationContext` for rules written by users, so they can't call arbitrary methods or classes. Other ready options: MVEL, JEXL, Drools for rule engines, ANTLR for writing full grammars.

### Interpreters you already use

- Regular expressions (`java.util.regex.Pattern` compiles a pattern into a node tree).
- SQL `WHERE` clauses inside the database.
- Spring Security expressions like `@PreAuthorize("hasRole('ADMIN') and #id == principal.id")`.
- Cron expressions, JSONPath, Thymeleaf templates.

## Real project use

Discount and eligibility rules managed by business teams, feature flag targeting ("country == IN and appVersion >= 5.2"), alerting rules in monitoring, search filter strings, and access control expressions.

## Common mistakes

- Writing an interpreter for a big language by hand; the class count and parsing complexity explode. Use SpEL or a parser generator.
- Evaluating user-written expressions with a full evaluation context, which can allow code injection.
- Re-parsing the rule text on every request instead of parsing once and caching the tree.

## Interview corner

<details><summary>What is the Interpreter pattern?</summary>
A way to evaluate sentences in a simple language by representing the grammar as classes: terminal expressions for leaves and non-terminal expressions that combine others. Evaluating the root walks the tree with a context.
</details>

<details><summary>When would you use it in a real project?</summary>
For small rule languages that business users edit, like discount or feature flag rules. In Spring you would normally use SpEL with a restricted SimpleEvaluationContext rather than writing your own.
</details>

<details><summary>How is Interpreter related to Composite?</summary>
The expression tree is a Composite: And/Or nodes hold child expressions and combine their results, and leaf conditions evaluate directly. Interpreter adds the idea of a grammar and a context.
</details>

## Quick revision

- **Purpose:** evaluate a small language by representing its grammar as classes.
- **Terminal:** leaf condition; **non-terminal:** And, Or, Not combining children.
- **Context:** the data being evaluated against.
- **Production:** prefer SpEL (with SimpleEvaluationContext), MVEL, Drools or ANTLR.
- **Performance:** parse once, cache the tree, evaluate many times.
