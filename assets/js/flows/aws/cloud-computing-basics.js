FLOWS["aws/cloud-computing-basics"] = {
  "title": "How much do you manage?",
  "nodes": [
    {
      "id": "onprem",
      "label": "On-premise",
      "sub": "you run all",
      "icon": "🏠",
      "x": 120,
      "y": 260
    },
    {
      "id": "iaas",
      "label": "IaaS",
      "sub": "EC2, Azure VM",
      "icon": "🖥️",
      "x": 340,
      "y": 260
    },
    {
      "id": "paas",
      "label": "PaaS",
      "sub": "Beanstalk, App Service",
      "icon": "🧰",
      "x": 560,
      "y": 260
    },
    {
      "id": "saas",
      "label": "SaaS",
      "sub": "Gmail, Jira",
      "icon": "📧",
      "x": 780,
      "y": 260
    },
    {
      "id": "you",
      "label": "You",
      "sub": "app + data",
      "icon": "🧑",
      "x": 340,
      "y": 440
    },
    {
      "id": "prov",
      "label": "Provider",
      "sub": "hardware up",
      "icon": "☁️",
      "x": 560,
      "y": 80
    }
  ],
  "scenarios": [
    {
      "name": "Hand over more each step",
      "steps": [
        {
          "from": "onprem",
          "to": "iaas",
          "label": "rent hardware",
          "note": "The provider now owns servers, storage and network. You still install the OS and everything above it.",
          "vars": {
            "You_manage": "OS, runtime, app, data"
          }
        },
        {
          "at": "prov",
          "label": "provider takes infra",
          "note": "Data centre, power, hypervisor are no longer your problem.",
          "kind": "ok"
        },
        {
          "from": "iaas",
          "to": "paas",
          "label": "hand over OS and runtime",
          "note": "You push code, the platform patches the OS and runs Java for you.",
          "vars": {
            "You_manage": "app, data"
          }
        },
        {
          "from": "paas",
          "to": "saas",
          "label": "hand over the app",
          "note": "You only use the software and own your data.",
          "vars": {
            "You_manage": "data, users"
          }
        },
        {
          "at": "you",
          "label": "you still own",
          "note": "Your data, user access and settings are always your job.",
          "kind": "warn",
          "code": "aws ec2 run-instances --image-id ami-xxxx --instance-type t3.micro\neb create demo-env",
          "lang": "bash"
        }
      ]
    }
  ]
};
