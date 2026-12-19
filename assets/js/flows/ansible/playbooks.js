FLOWS["ansible/playbooks"] = {
  "title": "Linear strategy vs serial rolling update",
  "nodes": [
    {
      "id": "pb",
      "label": "site.yml",
      "sub": "3 tasks + handler",
      "icon": "📘",
      "x": 110,
      "y": 250
    },
    {
      "id": "t1",
      "label": "task 1",
      "sub": "install nginx",
      "icon": "1️⃣",
      "x": 340,
      "y": 100
    },
    {
      "id": "t2",
      "label": "task 2",
      "sub": "template config",
      "icon": "2️⃣",
      "x": 340,
      "y": 250
    },
    {
      "id": "t3",
      "label": "task 3",
      "sub": "service started",
      "icon": "3️⃣",
      "x": 340,
      "y": 400
    },
    {
      "id": "lb",
      "label": "Load balancer",
      "sub": "drain / add",
      "icon": "⚖️",
      "x": 600,
      "y": 80,
      "w": 160
    },
    {
      "id": "w1",
      "label": "web1",
      "icon": "🖥️",
      "x": 640,
      "y": 250,
      "w": 110
    },
    {
      "id": "w2",
      "label": "web2",
      "icon": "🖥️",
      "x": 770,
      "y": 250,
      "w": 110
    },
    {
      "id": "w3",
      "label": "web3",
      "icon": "🖥️",
      "x": 900,
      "y": 250,
      "w": 110
    },
    {
      "id": "recap",
      "label": "PLAY RECAP",
      "sub": "ok=3 changed=1",
      "icon": "📊",
      "x": 770,
      "y": 430,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Linear",
      "steps": [
        {
          "from": "pb",
          "to": "t1",
          "label": "task 1",
          "note": "Tasks run in order."
        },
        {
          "from": "t1",
          "to": "w1",
          "label": "all hosts in parallel",
          "note": "Task 1 runs on web1, web2, web3 before task 2 starts anywhere."
        },
        {
          "from": "pb",
          "to": "t2",
          "label": "task 2",
          "note": "Task 2"
        },
        {
          "from": "t2",
          "to": "w2",
          "label": "all hosts",
          "note": "All hosts"
        },
        {
          "from": "pb",
          "to": "t3",
          "label": "task 3",
          "note": "Task 3"
        },
        {
          "from": "t3",
          "to": "recap",
          "label": "summary per host",
          "kind": "ok",
          "note": "Ok / changed / unreachable / failed / skipped.",
          "vars": {
            "Recap": "ok"
          }
        }
      ]
    },
    {
      "name": "serial: 1",
      "steps": [
        {
          "from": "lb",
          "to": "w1",
          "label": "drain web1",
          "kind": "warn",
          "note": "Delegate_to: lb1 removes web1 from rotation.",
          "code": "- hosts: web\n  serial: 1"
        },
        {
          "from": "pb",
          "to": "w1",
          "label": "whole play on web1",
          "note": "All tasks run on just one host…",
          "vars": {
            "Updating": "web1"
          }
        },
        {
          "from": "lb",
          "to": "w1",
          "label": "add web1 back",
          "kind": "ok",
          "note": "…then it rejoins the LB."
        },
        {
          "from": "pb",
          "to": "w2",
          "label": "next: web2",
          "note": "Repeat host by host, no downtime.",
          "vars": {
            "Updating": "web2"
          }
        },
        {
          "from": "pb",
          "to": "w3",
          "label": "then web3",
          "kind": "ok",
          "note": "Max_fail_percentage stops the rollout if hosts fail.",
          "vars": {
            "Updating": "web3"
          }
        }
      ]
    }
  ]
};
