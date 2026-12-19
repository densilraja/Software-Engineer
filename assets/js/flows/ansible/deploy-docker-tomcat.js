FLOWS["ansible/deploy-docker-tomcat"] = {
  "title": "Deploy to many hosts",
  "nodes": [
    {
      "id": "jk",
      "label": "Jenkins",
      "sub": "image pushed",
      "icon": "🤵",
      "x": 140,
      "y": 260
    },
    {
      "id": "ans",
      "label": "Ansible",
      "sub": "playbook",
      "icon": "🎛️",
      "x": 380,
      "y": 260
    },
    {
      "id": "a1",
      "label": "app1",
      "sub": "docker",
      "icon": "🖥️",
      "x": 660,
      "y": 100
    },
    {
      "id": "a2",
      "label": "app2",
      "sub": "docker",
      "icon": "🖥️",
      "x": 660,
      "y": 260
    },
    {
      "id": "t1",
      "label": "tomcat1",
      "sub": "WAR",
      "icon": "🐱",
      "x": 660,
      "y": 420
    },
    {
      "id": "reg",
      "label": "Registry",
      "sub": "shop:1.4.2",
      "icon": "📦",
      "x": 900,
      "y": 180
    }
  ],
  "scenarios": [
    {
      "name": "Release 1.4.2",
      "steps": [
        {
          "from": "jk",
          "to": "ans",
          "label": "ansible-playbook -e app_version",
          "note": "Jenkins hands the new version to Ansible.",
          "vars": {
            "Version": "1.4.2"
          }
        },
        {
          "from": "ans",
          "to": "a1",
          "label": "docker_container",
          "note": "The module sees a new image tag and recreates the container.",
          "vars": {
            "app1": "container recreated"
          }
        },
        {
          "from": "a1",
          "to": "reg",
          "label": "pull",
          "note": "The host pulls the image.",
          "kind": "ok",
          "vars": {
            "app1": "image pulled"
          }
        },
        {
          "from": "ans",
          "to": "a2",
          "label": "same task",
          "note": "Hosts update in parallel, or one by one with serial.",
          "vars": {
            "app2": "updated"
          }
        },
        {
          "from": "ans",
          "to": "t1",
          "label": "copy WAR + handler",
          "note": "Tomcat restarts only because the WAR changed.",
          "kind": "ok",
          "code": "ansible-playbook -i inventory.ini deploy-docker.yml -e app_version=1.4.2",
          "lang": "bash",
          "vars": {
            "Tomcat": "restarted (WAR changed)"
          }
        }
      ]
    }
  ]
};
