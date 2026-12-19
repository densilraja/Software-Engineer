FLOWS["java/garbage-collection"] = {
  "title": "Generational GC: Eden → Survivor → Old, and how leaks happen",
  "nodes": [
    {
      "id": "roots",
      "label": "GC roots",
      "sub": "stacks · statics · threads",
      "icon": "🌱",
      "w": 190,
      "x": 120,
      "y": 140
    },
    {
      "id": "alloc",
      "label": "new Order()",
      "sub": "allocation",
      "icon": "⌨️",
      "w": 150,
      "x": 110,
      "y": 400
    },
    {
      "id": "eden",
      "label": "Eden",
      "sub": "new objects",
      "icon": "🥚",
      "w": 140,
      "x": 360,
      "y": 140
    },
    {
      "id": "s0",
      "label": "Survivor S0",
      "sub": "age 1",
      "icon": "🔄",
      "w": 150,
      "x": 580,
      "y": 80
    },
    {
      "id": "s1",
      "label": "Survivor S1",
      "sub": "age 2…15",
      "icon": "🔄",
      "w": 150,
      "x": 580,
      "y": 210
    },
    {
      "id": "old",
      "label": "Old gen",
      "sub": "long-lived objects",
      "icon": "🏛️",
      "w": 170,
      "x": 480,
      "y": 400
    },
    {
      "id": "gc",
      "label": "Garbage collector",
      "sub": "G1 / ZGC",
      "icon": "🧹",
      "w": 180,
      "x": 870,
      "y": 140
    },
    {
      "id": "cache",
      "label": "static Map cache",
      "sub": "never evicts",
      "icon": "🗄️",
      "w": 180,
      "x": 870,
      "y": 400,
      "kind": "warn"
    }
  ],
  "scenarios": [
    {
      "name": "Minor GC & promotion",
      "steps": [
        {
          "from": "alloc",
          "to": "eden",
          "label": "allocate",
          "note": "New objects go to Eden.",
          "vars": {
            "Eden": "filling"
          }
        },
        {
          "at": "eden",
          "label": "Eden full",
          "kind": "warn",
          "note": "Thousands of request-scoped objects later, Eden fills up and a minor GC starts.",
          "vars": {
            "Eden": "full"
          }
        },
        {
          "from": "gc",
          "to": "roots",
          "label": "mark from roots",
          "note": "The GC follows references from the roots."
        },
        {
          "from": "eden",
          "to": "s0",
          "label": "copy survivors",
          "kind": "ok",
          "note": "The few live objects are copied to a survivor space; Eden is wiped in one go.",
          "vars": {
            "Survivors": "3% of objects"
          }
        },
        {
          "from": "s0",
          "to": "s1",
          "label": "next minor GC (age++)",
          "note": "Survivors bounce between S0 and S1, getting older each time."
        },
        {
          "from": "s1",
          "to": "old",
          "label": "promote (age > threshold)",
          "kind": "warn",
          "note": "Objects that keep surviving (caches, connection pools, singletons) are promoted to the old generation.",
          "vars": {
            "Old_gen": "menu cache, Hikari pool"
          }
        },
        {
          "from": "gc",
          "to": "old",
          "label": "mixed / major GC",
          "note": "The old gen is collected less often."
        }
      ]
    },
    {
      "name": "Memory leak",
      "steps": [
        {
          "from": "alloc",
          "to": "cache",
          "label": "cache.put(id, order)",
          "kind": "warn",
          "note": "Every request adds an entry to a static map that's never cleared.",
          "code": "static final Map<Long, Order> CACHE = new HashMap<>();\nCACHE.put(order.id(), order);  // never removed",
          "vars": {
            "Cache_entries": "48,213"
          }
        },
        {
          "from": "roots",
          "to": "cache",
          "label": "static field = root",
          "kind": "err",
          "note": "Static fields are GC roots, so everything in the map stays reachable forever."
        },
        {
          "from": "cache",
          "to": "old",
          "label": "promoted, never freed",
          "kind": "err",
          "note": "The entries survive every GC and pile up in the old generation.",
          "vars": {
            "Old_gen": "95% full"
          }
        },
        {
          "at": "old",
          "label": "OutOfMemoryError",
          "kind": "err",
          "note": "Full GCs get more frequent and free almost nothing, until the heap is exhausted.",
          "vars": {
            "Result": "OutOfMemoryError"
          }
        }
      ]
    }
  ]
};
