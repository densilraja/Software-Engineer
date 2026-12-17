# Method Overloading

> **Overloading** = several methods with the **same name** in the same class (or inherited) but **different parameter lists**. The compiler picks one at **compile time** based on the arguments. It's compile-time (static) polymorphism.

## Example
```java
public class Calculator {
    int add(int a, int b)            { return a + b; }
    int add(int a, int b, int c)     { return a + b + c; }      // different count
    double add(double a, double b)   { return a + b; }          // different types
    String add(String a, String b)   { return a + b; }          // different types
    int add(int... nums)             { return IntStream.of(nums).sum(); } // varargs
}

calc.add(2, 3);          // add(int, int)
calc.add(2, 3, 4);       // add(int, int, int)
calc.add(2.5, 3.1);      // add(double, double)
calc.add("a", "b");      // add(String, String)
calc.add(1, 2, 3, 4, 5); // add(int...)
```
JDK examples: `System.out.println(int / String / Object / char[] …)`, `Math.max(int,int)` / `max(double,double)`, `List.of(e1)`, `List.of(e1, e2)`…

## What counts as a different signature
| Changes signature (valid overload) | Does NOT (compile error) |
|---|---|
| Number of parameters | Only the **return type** |
| Parameter types | Only parameter **names** |
| Order of parameter types (`(int, String)` vs `(String, int)`) | Only access modifier / `throws` clause |

```java
int  total(int a) { … }
long total(int a) { … }   // ❌ error: already defined, return type alone isn't enough
```

## How the compiler chooses (resolution phases)
1. **Exact match** or widening of primitives without boxing/varargs (`int → long → float → double`).
2. If none: allow **boxing/unboxing** (`int → Integer`).
3. If none: allow **varargs**.
Within a phase the **most specific** method wins. If two are equally specific → *ambiguous* compile error.

```java
void f(long x)    { System.out.println("long"); }
void f(Integer x) { System.out.println("Integer"); }
void f(int... x)  { System.out.println("varargs"); }

f(5);   // "long"   → widening beats boxing beats varargs
```
```java
void g(Object o) { System.out.println("Object"); }
void g(String s) { System.out.println("String"); }
g(null);           // "String" (more specific than Object)

void h(String s)  { }
void h(Integer i) { }
h(null);           // ❌ ambiguous: neither is more specific
```

## Overloading uses the reference type, not the object
```java
void show(Object o) { System.out.println("Object"); }
void show(String s) { System.out.println("String"); }

Object x = "hello";
show(x);   // prints "Object"! Chosen at compile time from the declared type of x
```
This is the key difference from overriding, which uses the **runtime** object.

## Overloading main and constructors
- `main` can be overloaded; the JVM only calls `public static void main(String[] args)`.
- Constructor overloading is very common (see Constructors) and usually combined with `this(...)` chaining.

## Good practice
- Overloads should do **the same thing** for different inputs. If behaviour differs, use different names (`findById`, `findByEmail`).
- Avoid overloads with the same number of parameters whose types can be converted into each other (`(int, long)` vs `(long, int)`): callers get surprises.
- Be careful mixing overloading with boxing and varargs.

## Interview questions
<details><summary>Can we overload by changing only the return type?</summary>
No. The call site doesn't always use the return value, so the compiler couldn't decide. It's a compile error.
</details>
<details><summary>Is overloading possible across parent and child classes?</summary>
Yes. A child can add a method with the same name and a different parameter list; both are available on the child.
</details>
<details><summary>Can static methods be overloaded?</summary>
Yes. Overloading only depends on the parameter lists.
</details>
<details><summary>What is printed by f(5) if f(long) and f(Integer) exist?</summary>
"long". Primitive widening is tried before boxing.
</details>
<details><summary>Overloading vs overriding?</summary>
Overloading: same name, different parameters, resolved at compile time, same or related class. Overriding: same signature in a subclass, resolved at runtime by the object's class.
</details>

## Quick recap
Same name + different parameters · return type alone doesn't count · chosen at compile time by declared types · exact/widening → boxing → varargs · most specific wins, otherwise ambiguous.
