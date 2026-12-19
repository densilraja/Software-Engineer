FLOWS["devops-projects/p02-ansible-deploy"] = {
  "title": "Build here, deploy everywhere",
  "nodes": [
    {
      "id": "jk",
      "label": "Jenkins",
      "sub": "mvn package",
      "icon": "🤵",
      "x": 140,
      "y": 260
    },
    {
      "id": "ans",
      "label": "Ansible node",
      "sub": "playbook",
      "icon": "🎛️",
      "x": 400,
      "y": 260
    },
    {
      "id": "t1",
      "label": "Tomcat 1",
      "sub": "webapps",
      "icon": "🐱",
      "x": 700,
      "y": 120
    },
    {
      "id": "t2",
      "label": "Tomcat 2",
      "sub": "webapps",
      "icon": "🐱",
      "x": 700,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Two servers, one run",
      "steps": [
        {
          "from": "jk",
          "to": "ans",
          "label": "scp WAR + run playbook",
          "note": "Publish Over SSH sends the WAR and runs ansible-playbook."
        },
        {
          "from": "ans",
          "to": "t1",
          "label": "copy",
          "note": "The WAR lands on Tomcat 1.",
          "kind": "ok"
        },
        {
          "from": "ans",
          "to": "t2",
          "label": "copy",
          "note": "And on Tomcat 2 in parallel.",
          "kind": "ok",
          "code": "ansible-playbook -i /opt/ansible/hosts /opt/ansible/deploy.yml",
          "lang": "bash"
        }
      ]
    }
  ]
};
