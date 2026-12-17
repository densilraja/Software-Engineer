// Subtopics per topic. Each one has its own notes (notes/<category>/<topic>/<id>.md)
// and its own animation (assets/js/flows/<topic>/<id>.js registering FLOWS["<topic>/<id>"]).
window.SUBTOPICS = {
  java: [
    { id: "classes-objects", title: "Classes & Objects", summary: "Blueprints, instances, references and the heap" },
    { id: "constructors", title: "Constructors", summary: "Default, parameterised, chaining, initialisation order" },
    { id: "encapsulation", title: "Encapsulation & Access Modifiers", summary: "private, default, protected, public; getters and invariants" },
    { id: "inheritance", title: "Inheritance", summary: "extends, types of inheritance, IS-A, constructor chaining" },
    { id: "polymorphism", title: "Polymorphism", summary: "Compile-time vs runtime polymorphism, upcasting, dynamic dispatch" },
    { id: "overloading", title: "Method Overloading", summary: "Same name, different parameters; how the compiler picks" },
    { id: "overriding", title: "Method Overriding", summary: "Runtime dispatch, rules, @Override, covariant returns" },
    { id: "abstraction", title: "Abstraction: Abstract Classes & Interfaces", summary: "What vs how; default methods; when to use which" },
    { id: "composition", title: "Association, Aggregation & Composition", summary: "HAS-A relationships and composition over inheritance" },
    { id: "static-final", title: "static & final", summary: "Class-level members, static blocks, constants, immutability" },
    { id: "this-super", title: "this & super", summary: "Current object, parent access, constructor calls" },
    { id: "shallow-deep-copy", title: "Shallow Copy vs Deep Copy", summary: "clone(), copy constructors and shared references" },
    { id: "equals-hashcode", title: "equals() & hashCode()", summary: "The contract and why HashMap depends on it" },
    { id: "strings", title: "Strings & the String Pool", summary: "Immutability, interning, StringBuilder" },
    { id: "wrappers", title: "Wrapper Classes & Autoboxing", summary: "Integer cache, unboxing NPEs, == pitfalls" },
    { id: "exceptions", title: "Exception Handling", summary: "Checked vs unchecked, try-with-resources, custom exceptions" },
    { id: "generics", title: "Generics", summary: "Type safety, bounded types, wildcards, type erasure" },
    { id: "collections", title: "Collections Framework", summary: "List, Set, Queue, Map and choosing the right one" },
    { id: "hashmap-internals", title: "HashMap Internals", summary: "Hashing, buckets, collisions, treeify, resize" },
    { id: "lambdas-streams", title: "Lambdas & Streams", summary: "Functional interfaces, stream pipeline, collectors" },
    { id: "multithreading", title: "Threads & Multithreading", summary: "Creating threads, life cycle, join, sleep" },
    { id: "synchronization", title: "Synchronization, volatile & Locks", summary: "Race conditions, monitors, visibility, deadlock" },
    { id: "executors", title: "Executors & CompletableFuture", summary: "Thread pools, futures, async pipelines, virtual threads" },
    { id: "jvm-architecture", title: "JVM Architecture & Class Loading", summary: "Class loaders, runtime areas, execution engine, JIT" },
    { id: "garbage-collection", title: "Memory & Garbage Collection", summary: "Heap generations, GC roots, collectors, leaks" },
    { id: "modern-java", title: "Java 8 → 21 Features", summary: "Records, sealed types, pattern matching, virtual threads" }
  ]
};
