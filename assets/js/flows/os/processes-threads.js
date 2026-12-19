FLOWS["os/processes-threads"] = {
  "title": "fork, exec, wait, and threads sharing one heap",
  "nodes": [
    {
      "id": "shell",
      "label": "bash (PID 100)",
      "sub": "parent",
      "icon": "🐚",
      "w": 160,
      "x": 110,
      "y": 120
    },
    {
      "id": "kernel",
      "label": "Kernel",
      "sub": "PCB table",
      "icon": "🧠",
      "x": 380,
      "y": 120
    },
    {
      "id": "child",
      "label": "child (PID 101)",
      "sub": "copy of bash",
      "icon": "👶",
      "w": 160,
      "x": 650,
      "y": 120
    },
    {
      "id": "ls",
      "label": "ls -l",
      "sub": "new program image",
      "icon": "📂",
      "w": 160,
      "x": 880,
      "y": 120
    },
    {
      "id": "t1",
      "label": "Thread 1",
      "sub": "own stack",
      "icon": "🧵",
      "x": 150,
      "y": 400
    },
    {
      "id": "t2",
      "label": "Thread 2",
      "sub": "own stack",
      "icon": "🧵",
      "x": 400,
      "y": 400
    },
    {
      "id": "heap",
      "label": "Shared heap",
      "sub": "counter = 5",
      "icon": "🧺",
      "w": 170,
      "x": 690,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "fork / exec / wait",
      "steps": [
        {
          "from": "shell",
          "to": "kernel",
          "label": "fork()",
          "note": "The shell asks the kernel to duplicate it.",
          "code": "pid_t pid = fork();",
          "vars": {
            "Processes": "bash 100"
          }
        },
        {
          "from": "kernel",
          "to": "child",
          "label": "new PCB, copy-on-write pages",
          "note": "The child shares pages until either writes; fork returns 0 in the child.",
          "vars": {
            "Processes": "bash 100, child 101"
          }
        },
        {
          "from": "child",
          "to": "ls",
          "label": "execlp(\"ls\")",
          "note": "Exec replaces the child's memory with the ls program; the PID stays 101.",
          "vars": {
            "PID_101": "now ls"
          }
        },
        {
          "from": "shell",
          "to": "kernel",
          "label": "waitpid(101)",
          "note": "The parent blocks (waiting state) until the child exits.",
          "vars": {
            "bash": "waiting"
          }
        },
        {
          "from": "ls",
          "to": "kernel",
          "label": "exit(0)",
          "kind": "ok",
          "note": "Ls finishes."
        },
        {
          "from": "kernel",
          "to": "shell",
          "label": "status 0 → reaped",
          "kind": "ok",
          "note": "The parent collects the exit status, so no zombie is left behind.",
          "vars": {
            "Zombies": "0"
          }
        }
      ]
    },
    {
      "name": "Threads share memory",
      "steps": [
        {
          "from": "t1",
          "to": "heap",
          "label": "read counter (5)",
          "note": "Both threads see the same heap object.",
          "vars": {
            "T1_sees": "5"
          }
        },
        {
          "from": "t2",
          "to": "heap",
          "label": "read counter (5)",
          "note": "No copying: communication is cheap.",
          "vars": {
            "T2_sees": "5"
          }
        },
        {
          "from": "t1",
          "to": "heap",
          "label": "write 6",
          "kind": "warn",
          "note": "Thread 1 increments.",
          "vars": {
            "counter": "6"
          }
        },
        {
          "from": "t2",
          "to": "heap",
          "label": "write 6",
          "kind": "err",
          "note": "Thread 2 also writes 6: one update is lost.",
          "vars": {
            "counter": "6 (one update lost)"
          }
        }
      ]
    }
  ]
};
