FLOWS["java/collections"] = {
  "title": "Pick the right collection for the job",
  "nodes": [
    {
      "id": "need",
      "label": "What do you need?",
      "icon": "🤔",
      "w": 180,
      "x": 110,
      "y": 260
    },
    {
      "id": "list",
      "label": "List",
      "sub": "ordered · index · dups",
      "icon": "📋",
      "w": 170,
      "x": 380,
      "y": 70
    },
    {
      "id": "set",
      "label": "Set",
      "sub": "unique items",
      "icon": "🎯",
      "w": 150,
      "x": 380,
      "y": 200
    },
    {
      "id": "queue",
      "label": "Queue / Deque",
      "sub": "FIFO · LIFO · priority",
      "icon": "🚶",
      "w": 180,
      "x": 380,
      "y": 330
    },
    {
      "id": "map",
      "label": "Map",
      "sub": "key → value",
      "icon": "🗺️",
      "w": 150,
      "x": 380,
      "y": 460
    },
    {
      "id": "arraylist",
      "label": "ArrayList",
      "sub": "O(1) get",
      "icon": "⚡",
      "w": 150,
      "x": 640,
      "y": 70
    },
    {
      "id": "hashset",
      "label": "HashSet / TreeSet",
      "sub": "O(1) / sorted",
      "icon": "🧺",
      "w": 180,
      "x": 640,
      "y": 200
    },
    {
      "id": "deque",
      "label": "ArrayDeque / PQ",
      "sub": "stack, queue, heap",
      "icon": "🔁",
      "w": 180,
      "x": 640,
      "y": 330
    },
    {
      "id": "hashmap",
      "label": "HashMap / TreeMap",
      "sub": "O(1) / sorted keys",
      "icon": "🗝️",
      "w": 190,
      "x": 640,
      "y": 460
    },
    {
      "id": "conc",
      "label": "Concurrent*",
      "sub": "multi-threaded",
      "icon": "🧵",
      "w": 160,
      "x": 890,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Choosing",
      "steps": [
        {
          "from": "need",
          "to": "list",
          "label": "cart items in order",
          "note": "Need order and index access, duplicates allowed → List.",
          "code": "List<Item> cart = new ArrayList<>();",
          "vars": {
            "Cart": "Biryani, Raita, Biryani"
          }
        },
        {
          "from": "list",
          "to": "arraylist",
          "label": "default: ArrayList",
          "kind": "ok",
          "note": "ArrayList: contiguous array, O(1) get, amortised O(1) add."
        },
        {
          "from": "need",
          "to": "set",
          "label": "unique tags",
          "note": "Need uniqueness → Set.",
          "code": "Set<String> tags = new HashSet<>(List.of(\"java\", \"aws\", \"java\")); // {java, aws}",
          "vars": {
            "Tags": "veg, spicy"
          }
        },
        {
          "from": "set",
          "to": "hashset",
          "label": "HashSet (or TreeSet sorted)",
          "kind": "ok",
          "note": "HashSet for O(1) contains; LinkedHashSet keeps insertion order; TreeSet keeps them sorted in O(log n)."
        },
        {
          "from": "need",
          "to": "queue",
          "label": "jobs by priority",
          "note": "Need to always process the next most important task → Queue.",
          "code": "PriorityQueue<Job> pq = new PriorityQueue<>(comparing(Job::priority));",
          "vars": {
            "Next": "express delivery first"
          }
        },
        {
          "from": "queue",
          "to": "deque",
          "label": "PriorityQueue / ArrayDeque",
          "kind": "ok",
          "note": "PriorityQueue is a binary heap (O(log n) offer/poll)."
        },
        {
          "from": "need",
          "to": "map",
          "label": "count words",
          "note": "Need lookup by key → Map.",
          "code": "map.merge(word, 1, Integer::sum);",
          "vars": {
            "Counts": "Biryani 2, Raita 1"
          }
        },
        {
          "from": "map",
          "to": "hashmap",
          "label": "HashMap (TreeMap for ranges)",
          "kind": "ok",
          "note": "HashMap: O(1) average."
        },
        {
          "from": "hashmap",
          "to": "conc",
          "label": "shared across threads?",
          "kind": "warn",
          "note": "The regular ones aren't thread-safe."
        }
      ]
    },
    {
      "name": "Fail-fast iteration",
      "steps": [
        {
          "from": "need",
          "to": "arraylist",
          "label": "for-each + list.remove()",
          "kind": "err",
          "note": "Removing from a list while iterating it with for-each…",
          "code": "for (String n : names)\n  if (n.isEmpty()) names.remove(n);"
        },
        {
          "at": "arraylist",
          "label": "ConcurrentModificationException",
          "kind": "err",
          "note": "…changes modCount, and the iterator detects it on the next step and throws.",
          "vars": {
            "Error": "ConcurrentModificationException"
          }
        },
        {
          "from": "need",
          "to": "arraylist",
          "label": "names.removeIf(String::isEmpty)",
          "kind": "ok",
          "note": "Use removeIf or iterator.remove() instead.",
          "code": "names.removeIf(String::isEmpty);",
          "vars": {
            "Cart": "empty names removed safely"
          }
        }
      ]
    }
  ]
};
