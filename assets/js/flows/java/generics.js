FLOWS["java/generics"] = {
  title: "Generics: checked by the compiler, erased at runtime",
  nodes: [
    { id: "src", label: "Source", sub: "List<String> names", icon: "📄", w: 170, x: 110, y: 120 },
    { id: "compiler", label: "javac", sub: "type checks", icon: "⚙️", x: 380, y: 120 },
    { id: "error", label: "Compile error", sub: "names.add(42)", icon: "⛔", kind: "bad", w: 160, x: 380, y: 290 },
    { id: "bytecode", label: "Bytecode", sub: "List (erased) + casts", icon: "📦", w: 190, x: 660, y: 120 },
    { id: "jvm", label: "JVM at runtime", sub: "sees raw List", icon: "☕", w: 170, x: 880, y: 290 },
    { id: "producer", label: "List<Integer>", sub: "producer (extends)", icon: "📤", w: 180, x: 110, y: 440 },
    { id: "sum", label: "sum(List<? extends Number>)", icon: "➕", w: 240, x: 420, y: 440 },
    { id: "consumer", label: "List<Object>", sub: "consumer (super)", icon: "📥", w: 180, x: 800, y: 440 }
  ],
  scenarios: [
    {
      name: "Compile time vs runtime",
      steps: [
        { from: "src", to: "compiler", label: "names.add(\"Asha\")", note: "The compiler knows names holds Strings.", code: "List<String> names = new ArrayList<>();\nnames.add(\"Asha\");\nString s = names.get(0);  // no cast needed" },
        { at: "compiler", label: "String ✓", kind: "ok", note: "Type matches. No cast is needed when reading." },
        { from: "src", to: "compiler", label: "names.add(42)", kind: "warn", note: "Adding an Integer to a List<String>…" },
        { from: "compiler", to: "error", label: "incompatible types", kind: "err", note: "…is caught at compile time instead of blowing up later with ClassCastException. That's the whole point of generics." },
        { from: "compiler", to: "bytecode", label: "type erasure", note: "After checking, the compiler ERASES type arguments: List<String> becomes plain List and a (String) cast is inserted at get()." },
        { from: "bytecode", to: "jvm", label: "List", note: "At runtime List<String> and List<Integer> are the same class. That's why new T(), instanceof List<String> and List<int> aren't possible." }
      ]
    },
    {
      name: "PECS wildcards",
      steps: [
        { from: "producer", to: "sum", label: "pass List<Integer>", note: "sum() only READS numbers, so it accepts ? extends Number: List<Integer>, List<Double>…", code: "static double sum(List<? extends Number> nums) {\n  double t = 0;\n  for (Number n : nums) t += n.doubleValue();\n  return t;\n}" },
        { at: "sum", label: "read as Number ✓", kind: "ok", note: "Producer Extends: you can read Numbers, but you can't add to it (it might be a List<Double>)." },
        { from: "sum", to: "consumer", label: "addAll into ? super Integer", note: "A method that WRITES Integers takes List<? super Integer>: List<Integer>, List<Number> or List<Object>.", code: "static void fill(List<? super Integer> out) { out.add(1); }" },
        { at: "consumer", label: "add Integer ✓", kind: "ok", note: "Consumer Super. Remember PECS: Producer Extends, Consumer Super." }
      ]
    }
  ]
};
