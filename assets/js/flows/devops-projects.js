FLOWS["devops-projects"] = {
  "title": "The projects grow step by step",
  "nodes": [
    {
      "id": "p1",
      "label": "1 to 4",
      "sub": "Jenkins, Ansible, Docker",
      "icon": "🧱",
      "x": 160,
      "y": 260
    },
    {
      "id": "p5",
      "label": "5 to 6",
      "sub": "ALB, ASG, RDS",
      "icon": "🟧",
      "x": 400,
      "y": 120
    },
    {
      "id": "p7",
      "label": "7 to 8",
      "sub": "Compose, Kubernetes",
      "icon": "☸️",
      "x": 400,
      "y": 400
    },
    {
      "id": "p9",
      "label": "9 to 10",
      "sub": "Nexus, SonarQube",
      "icon": "📦",
      "x": 640,
      "y": 260
    },
    {
      "id": "p11",
      "label": "11",
      "sub": "DevSecOps",
      "icon": "🛡️",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Learning path",
      "steps": [
        {
          "from": "p1",
          "to": "p5",
          "label": "add cloud",
          "note": "First pipelines, then scale them on AWS."
        },
        {
          "from": "p1",
          "to": "p7",
          "label": "add containers",
          "note": "Move from WARs on Tomcat to containers and clusters."
        },
        {
          "from": "p5",
          "to": "p9",
          "label": "add artifacts and quality",
          "note": "Store builds and gate them on quality."
        },
        {
          "from": "p7",
          "to": "p9",
          "label": "same",
          "note": "Every later project reuses earlier pieces."
        },
        {
          "from": "p9",
          "to": "p11",
          "label": "combine",
          "note": "The last project wires everything together.",
          "kind": "ok",
          "code": "curl -s -o /dev/null -w '%{http_code}\\n' http://app-host:8080/app/",
          "lang": "bash"
        }
      ]
    }
  ]
};
