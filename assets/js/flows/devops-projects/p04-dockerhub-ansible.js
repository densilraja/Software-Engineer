FLOWS["devops-projects/p04-dockerhub-ansible"] = {
  "title": "Through the registry",
  "nodes": [
    {
      "id": "ans",
      "label": "Ansible node",
      "sub": "build + push",
      "icon": "🎛️",
      "x": 160,
      "y": 260
    },
    {
      "id": "hub",
      "label": "Docker Hub",
      "sub": "user/webapp",
      "icon": "🐋",
      "x": 440,
      "y": 260
    },
    {
      "id": "a1",
      "label": "App 1",
      "sub": "docker",
      "icon": "🖥️",
      "x": 740,
      "y": 120
    },
    {
      "id": "a2",
      "label": "App 2",
      "sub": "docker",
      "icon": "🖥️",
      "x": 740,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Release 43",
      "steps": [
        {
          "from": "ans",
          "to": "hub",
          "label": "push :43",
          "note": "The new image is stored in the registry."
        },
        {
          "from": "a1",
          "to": "hub",
          "label": "pull :43",
          "note": "App 1 pulls and restarts the container.",
          "kind": "ok"
        },
        {
          "from": "a2",
          "to": "hub",
          "label": "pull :43",
          "note": "App 2 does the same.",
          "kind": "ok",
          "code": "ansible-playbook -i hosts hub-deploy.yml -e build_no=43",
          "lang": "bash"
        }
      ]
    }
  ]
};
