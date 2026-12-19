FLOWS["os/cpu-scheduling"] = {
  "title": "Round Robin with a 4 ms quantum",
  "nodes": [
    {
      "id": "p1",
      "label": "P1",
      "sub": "burst 10",
      "icon": "🟦",
      "x": 100,
      "y": 80
    },
    {
      "id": "p2",
      "label": "P2",
      "sub": "burst 4",
      "icon": "🟩",
      "x": 100,
      "y": 240
    },
    {
      "id": "p3",
      "label": "P3",
      "sub": "burst 6",
      "icon": "🟨",
      "x": 100,
      "y": 400
    },
    {
      "id": "queue",
      "label": "Ready queue",
      "sub": "FIFO",
      "icon": "📋",
      "x": 380,
      "y": 240
    },
    {
      "id": "sched",
      "label": "Scheduler",
      "sub": "quantum 4 ms",
      "icon": "⏲️",
      "x": 620,
      "y": 100
    },
    {
      "id": "cpu",
      "label": "CPU",
      "sub": "running",
      "icon": "🧮",
      "x": 620,
      "y": 380
    },
    {
      "id": "done",
      "label": "Finished",
      "sub": "P2@8 P3@18 P1@20",
      "icon": "🏁",
      "w": 180,
      "x": 880,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Round Robin",
      "steps": [
        {
          "from": "p1",
          "to": "queue",
          "label": "arrive t=0",
          "note": "All three arrive at time 0 in order P1, P2, P3.",
          "vars": {
            "Queue": "P1, P2, P3"
          }
        },
        {
          "from": "queue",
          "to": "sched",
          "label": "pick head: P1",
          "note": "The scheduler takes the head of the queue."
        },
        {
          "from": "sched",
          "to": "cpu",
          "label": "P1 runs 0–4",
          "note": "A timer interrupt fires after the 4 ms quantum.",
          "vars": {
            "Time": "4 ms",
            "P1_left": "6"
          }
        },
        {
          "from": "cpu",
          "to": "queue",
          "label": "P1 preempted (6 left)",
          "kind": "warn",
          "note": "P1 goes to the back of the queue."
        },
        {
          "from": "sched",
          "to": "cpu",
          "label": "P2 runs 4–8",
          "note": "P2 needs exactly 4 ms.",
          "vars": {
            "Time": "8 ms"
          }
        },
        {
          "from": "cpu",
          "to": "done",
          "label": "P2 done at 8",
          "kind": "ok",
          "note": "P2 finishes within its first quantum.",
          "vars": {
            "Done": "P2 at 8"
          }
        },
        {
          "from": "sched",
          "to": "cpu",
          "label": "P3 8–12, P1 12–16",
          "note": "Each takes turns."
        },
        {
          "from": "cpu",
          "to": "done",
          "label": "P3 at 18, P1 at 20",
          "kind": "ok",
          "note": "Average waiting = (10+4+12)/3 ≈ 8.67 ms.",
          "vars": {
            "Avg_wait": "8.67 ms"
          }
        }
      ]
    },
    {
      "name": "FCFS convoy",
      "steps": [
        {
          "from": "queue",
          "to": "cpu",
          "label": "P1 runs 0–10",
          "kind": "warn",
          "note": "Non-preemptive FCFS: the long job runs to completion.",
          "vars": {
            "Time": "10 ms (P1 done)"
          }
        },
        {
          "at": "queue",
          "label": "P2, P3 wait 10 ms",
          "kind": "err",
          "note": "Short jobs are stuck behind the long one: the convoy effect.",
          "vars": {
            "P2_waited": "10 ms"
          }
        },
        {
          "from": "cpu",
          "to": "done",
          "label": "P1 10, P2 14, P3 20",
          "note": "Average waiting = (0+10+14)/3 = 8 ms, but P2's response time is 10 ms instead of 4.",
          "vars": {
            "Avg_wait": "8 ms"
          }
        }
      ]
    }
  ]
};
