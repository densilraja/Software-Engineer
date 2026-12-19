FLOWS["devops-projects/p03-ansible-docker-tomcat"] = {
  "title": "WAR into an image",
  "nodes": [
    {
      "id": "jk",
      "label": "Jenkins",
      "sub": "WAR + Dockerfile",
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
      "id": "img",
      "label": "Image",
      "sub": "webapp:42",
      "icon": "📦",
      "x": 620,
      "y": 120
    },
    {
      "id": "ctr",
      "label": "Container",
      "sub": ":8080",
      "icon": "🐳",
      "x": 620,
      "y": 400
    },
    {
      "id": "user",
      "label": "User",
      "sub": "browser",
      "icon": "🧑",
      "x": 880,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Build 42",
      "steps": [
        {
          "from": "jk",
          "to": "ans",
          "label": "send files",
          "note": "WAR and Dockerfile go to the ansible node."
        },
        {
          "from": "ans",
          "to": "img",
          "label": "docker_image build",
          "note": "The image is built on the docker host with tag 42."
        },
        {
          "from": "img",
          "to": "ctr",
          "label": "recreate container",
          "note": "The old container is replaced by one from the new image.",
          "kind": "ok"
        },
        {
          "from": "user",
          "to": "ctr",
          "label": "GET /",
          "note": "Tomcat in the container serves the app.",
          "kind": "ok",
          "code": "ansible-playbook docker-deploy.yml -e build_no=42",
          "lang": "bash"
        }
      ]
    }
  ]
};
