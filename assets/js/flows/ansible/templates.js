FLOWS["ansible/templates"] = {
  "title": "One Jinja2 template, different file per host",
  "nodes": [
    {
      "id": "tpl",
      "label": "app.properties.j2",
      "sub": "{{ app_port }}",
      "icon": "🧾",
      "w": 180,
      "x": 130,
      "y": 250
    },
    {
      "id": "vars",
      "label": "vars + facts",
      "sub": "env, vcpus, groups",
      "icon": "🔤",
      "w": 170,
      "x": 130,
      "y": 430
    },
    {
      "id": "ctl",
      "label": "Control node",
      "sub": "renders Jinja2",
      "icon": "🎛️",
      "x": 430,
      "y": 250
    },
    {
      "id": "dev",
      "label": "dev-web1",
      "sub": "port 8080 · DEBUG",
      "icon": "🧪",
      "w": 170,
      "x": 780,
      "y": 120
    },
    {
      "id": "prod",
      "label": "prod-web1",
      "sub": "port 8080 · WARN · 8 workers",
      "icon": "🏭",
      "w": 230,
      "x": 780,
      "y": 300
    },
    {
      "id": "h",
      "label": "Restart app",
      "sub": "handler",
      "icon": "🔄",
      "x": 780,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Render",
      "steps": [
        {
          "from": "tpl",
          "to": "ctl",
          "label": "template",
          "note": "Rendering happens on the control node.",
          "code": "server.port={{ app_port }}\n{% if env == \"prod\" %}logging.level.root=WARN{% endif %}"
        },
        {
          "from": "vars",
          "to": "ctl",
          "label": "variables & facts",
          "note": "Each host's variables and facts are plugged in."
        },
        {
          "from": "ctl",
          "to": "dev",
          "label": "env=dev → DEBUG",
          "kind": "ok",
          "note": "Different output per host…",
          "vars": {
            "dev_log_level": "DEBUG"
          }
        },
        {
          "from": "ctl",
          "to": "prod",
          "label": "env=prod → WARN, vcpus×2",
          "kind": "ok",
          "note": "…from the same template.",
          "vars": {
            "prod_log_level": "WARN"
          }
        },
        {
          "from": "prod",
          "to": "h",
          "label": "file changed → notify",
          "note": "If the rendered file differs, the handler restarts the app.",
          "vars": {
            "Restarted": "prod app"
          }
        }
      ]
    }
  ]
};
