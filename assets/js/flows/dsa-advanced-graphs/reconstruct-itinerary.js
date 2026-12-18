FLOWS["dsa-advanced-graphs/reconstruct-itinerary"] = {
  "title": "Reconstruct Itinerary",
  "nodes": [
    {
      "id": "at",
      "label": "current airport",
      "sub": "",
      "icon": "🛫",
      "x": 150,
      "y": 130,
      "w": 175
    },
    {
      "id": "pq",
      "label": "smallest ticket",
      "sub": "",
      "icon": "🎫",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "stuck",
      "label": "no tickets left",
      "sub": "",
      "icon": "🛑",
      "x": 150,
      "y": 390,
      "w": 175
    },
    {
      "id": "route",
      "label": "route (built backwards)",
      "sub": "",
      "icon": "🗺️",
      "x": 850,
      "y": 390,
      "w": 230
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "at",
          "to": "pq",
          "label": "JFK → KUL",
          "note": "[[JFK,KUL],[JFK,NRT],[NRT,JFK]]: KUL is smaller.",
          "vars": {
            "at": "KUL"
          },
          "code": "public class Main {\n    static Map<String, PriorityQueue<String>> g;\n    static LinkedList<String> route;\n\n    static List<String> findItinerary(List<List<String>> tickets) {\n        g = new HashMap<>();\n        route = new LinkedList<>();\n        for (List<String> t : tickets) g.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).add(t.get(1));\n        visit(\"JFK\");\n        return route;\n    }\n    static void visit(String a) {\n        PriorityQueue<String> pq = g.get(a);\n        while (pq != null && !pq.isEmpty()) visit(pq.poll());\n        route.addFirst(a);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findItinerary(List.of(List.of(\"MUC\", \"LHR\"), List.of(\"JFK\", \"MUC\"), List.of(\"SFO\", \"SJC\"), List.of(\"LHR\", \"SFO\"))));\n        System.out.println(findItinerary(List.of(List.of(\"JFK\", \"SFO\"), List.of(\"JFK\", \"ATL\"), List.of(\"SFO\", \"ATL\"), List.of(\"ATL\", \"JFK\"), List.of(\"ATL\", \"SFO\"))));\n        System.out.println(findItinerary(List.of(List.of(\"JFK\", \"KUL\"), List.of(\"JFK\", \"NRT\"), List.of(\"NRT\", \"JFK\"))));\n    }\n}"
        },
        {
          "from": "pq",
          "to": "stuck",
          "label": "KUL: stuck",
          "note": "Dead end, so KUL must be last.",
          "kind": "warn",
          "vars": {
            "route": "[KUL]"
          },
          "code": "public class Main {\n    static Map<String, PriorityQueue<String>> g;\n    static LinkedList<String> route;\n\n    static List<String> findItinerary(List<List<String>> tickets) {\n        g = new HashMap<>();\n        route = new LinkedList<>();\n        for (List<String> t : tickets) g.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).add(t.get(1));\n        visit(\"JFK\");\n        return route;\n    }\n    static void visit(String a) {\n        PriorityQueue<String> pq = g.get(a);\n        while (pq != null && !pq.isEmpty()) visit(pq.poll());\n        route.addFirst(a);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findItinerary(List.of(List.of(\"MUC\", \"LHR\"), List.of(\"JFK\", \"MUC\"), List.of(\"SFO\", \"SJC\"), List.of(\"LHR\", \"SFO\"))));\n        System.out.println(findItinerary(List.of(List.of(\"JFK\", \"SFO\"), List.of(\"JFK\", \"ATL\"), List.of(\"SFO\", \"ATL\"), List.of(\"ATL\", \"JFK\"), List.of(\"ATL\", \"SFO\"))));\n        System.out.println(findItinerary(List.of(List.of(\"JFK\", \"KUL\"), List.of(\"JFK\", \"NRT\"), List.of(\"NRT\", \"JFK\"))));\n    }\n}"
        },
        {
          "from": "at",
          "to": "pq",
          "label": "back at JFK → NRT",
          "note": "Use the remaining ticket.",
          "vars": {
            "at": "NRT"
          },
          "code": "public class Main {\n    static Map<String, PriorityQueue<String>> g;\n    static LinkedList<String> route;\n\n    static List<String> findItinerary(List<List<String>> tickets) {\n        g = new HashMap<>();\n        route = new LinkedList<>();\n        for (List<String> t : tickets) g.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).add(t.get(1));\n        visit(\"JFK\");\n        return route;\n    }\n    static void visit(String a) {\n        PriorityQueue<String> pq = g.get(a);\n        while (pq != null && !pq.isEmpty()) visit(pq.poll());\n        route.addFirst(a);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findItinerary(List.of(List.of(\"MUC\", \"LHR\"), List.of(\"JFK\", \"MUC\"), List.of(\"SFO\", \"SJC\"), List.of(\"LHR\", \"SFO\"))));\n        System.out.println(findItinerary(List.of(List.of(\"JFK\", \"SFO\"), List.of(\"JFK\", \"ATL\"), List.of(\"SFO\", \"ATL\"), List.of(\"ATL\", \"JFK\"), List.of(\"ATL\", \"SFO\"))));\n        System.out.println(findItinerary(List.of(List.of(\"JFK\", \"KUL\"), List.of(\"JFK\", \"NRT\"), List.of(\"NRT\", \"JFK\"))));\n    }\n}"
        },
        {
          "from": "pq",
          "to": "stuck",
          "label": "NRT → JFK, stuck",
          "note": "JFK has no tickets left.",
          "kind": "warn",
          "vars": {
            "route": "[JFK,KUL]"
          },
          "code": "public class Main {\n    static Map<String, PriorityQueue<String>> g;\n    static LinkedList<String> route;\n\n    static List<String> findItinerary(List<List<String>> tickets) {\n        g = new HashMap<>();\n        route = new LinkedList<>();\n        for (List<String> t : tickets) g.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).add(t.get(1));\n        visit(\"JFK\");\n        return route;\n    }\n    static void visit(String a) {\n        PriorityQueue<String> pq = g.get(a);\n        while (pq != null && !pq.isEmpty()) visit(pq.poll());\n        route.addFirst(a);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findItinerary(List.of(List.of(\"MUC\", \"LHR\"), List.of(\"JFK\", \"MUC\"), List.of(\"SFO\", \"SJC\"), List.of(\"LHR\", \"SFO\"))));\n        System.out.println(findItinerary(List.of(List.of(\"JFK\", \"SFO\"), List.of(\"JFK\", \"ATL\"), List.of(\"SFO\", \"ATL\"), List.of(\"ATL\", \"JFK\"), List.of(\"ATL\", \"SFO\"))));\n        System.out.println(findItinerary(List.of(List.of(\"JFK\", \"KUL\"), List.of(\"JFK\", \"NRT\"), List.of(\"NRT\", \"JFK\"))));\n    }\n}"
        },
        {
          "from": "stuck",
          "to": "route",
          "label": "[JFK,NRT,JFK,KUL]",
          "note": "Post-order put the dead end last.",
          "kind": "ok",
          "code": "public class Main {\n    static Map<String, PriorityQueue<String>> g;\n    static LinkedList<String> route;\n\n    static List<String> findItinerary(List<List<String>> tickets) {\n        g = new HashMap<>();\n        route = new LinkedList<>();\n        for (List<String> t : tickets) g.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).add(t.get(1));\n        visit(\"JFK\");\n        return route;\n    }\n    static void visit(String a) {\n        PriorityQueue<String> pq = g.get(a);\n        while (pq != null && !pq.isEmpty()) visit(pq.poll());\n        route.addFirst(a);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findItinerary(List.of(List.of(\"MUC\", \"LHR\"), List.of(\"JFK\", \"MUC\"), List.of(\"SFO\", \"SJC\"), List.of(\"LHR\", \"SFO\"))));\n        System.out.println(findItinerary(List.of(List.of(\"JFK\", \"SFO\"), List.of(\"JFK\", \"ATL\"), List.of(\"SFO\", \"ATL\"), List.of(\"ATL\", \"JFK\"), List.of(\"ATL\", \"SFO\"))));\n        System.out.println(findItinerary(List.of(List.of(\"JFK\", \"KUL\"), List.of(\"JFK\", \"NRT\"), List.of(\"NRT\", \"JFK\"))));\n    }\n}"
        }
      ]
    }
  ]
};
