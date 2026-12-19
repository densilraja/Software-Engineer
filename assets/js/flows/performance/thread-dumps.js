FLOWS["performance/thread-dumps"] = {
  "title": "Spotting Tomcat thread starvation in a thread dump",
  "nodes": [
    {
      "id": "tm",
      "label": "200 Tomcat Threads",
      "sub": "all busy",
      "icon": "🧵",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 155
    },
    {
      "id": "ext",
      "label": "Partner SMS API",
      "sub": "no timeout!",
      "icon": "🐌",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 155
    },
    {
      "id": "js",
      "label": "jcmd Thread.print",
      "sub": "3 snapshots",
      "icon": "🔬",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Find hung call",
      "steps": [
        {
          "from": "tm",
          "to": "ext",
          "label": "socketRead()",
          "kind": "err",
          "note": "Partner API hangs; all 200 threads pile up with no read timeout.",
          "vars": {
            "Free_Threads": "0",
            "CPU": "3%"
          }
        },
        {
          "from": "tm",
          "to": "js",
          "label": "dump x3 (5s)",
          "note": "All 3 dumps show 200 threads stuck on SmsClient.java:48.",
          "vars": {
            "Stuck": "200"
          }
        },
        {
          "at": "tm",
          "label": "add 2s timeout",
          "kind": "ok",
          "note": "Adding connect/read timeout frees threads immediately.",
          "vars": {
            "Free_Threads": "185"
          }
        }
      ]
    }
  ]
};
