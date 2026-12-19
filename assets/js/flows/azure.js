FLOWS["azure"] = {
  "title": "Putting the food app's first VM on Azure",
  "nodes": [
    {
      "id": "tenant",
      "label": "Tenant",
      "sub": "Entra ID",
      "icon": "🏢",
      "x": 140,
      "y": 260
    },
    {
      "id": "mg",
      "label": "Mgmt group",
      "sub": "policy",
      "icon": "🗂️",
      "x": 360,
      "y": 260
    },
    {
      "id": "sub",
      "label": "Subscription",
      "sub": "billing",
      "icon": "💳",
      "x": 580,
      "y": 260
    },
    {
      "id": "rg",
      "label": "Resource group",
      "sub": "rg-shop-dev",
      "icon": "📁",
      "x": 800,
      "y": 260
    },
    {
      "id": "vm",
      "label": "VM",
      "sub": "vm1",
      "icon": "🖥️",
      "x": 700,
      "y": 440
    },
    {
      "id": "st",
      "label": "Storage",
      "sub": "stshop",
      "icon": "🪣",
      "x": 900,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Create a VM",
      "steps": [
        {
          "from": "tenant",
          "to": "mg",
          "label": "sign in",
          "note": "You sign in to the tenant with an Entra ID account.",
          "vars": {
            "Signed_in": "tenant"
          }
        },
        {
          "from": "mg",
          "to": "sub",
          "label": "pick subscription",
          "note": "Policies from the management group apply to it.",
          "vars": {
            "Subscription": "prod"
          }
        },
        {
          "from": "sub",
          "to": "rg",
          "label": "az group create",
          "note": "The resource group is created in a region.",
          "vars": {
            "Group": "rg-food-app, Central India"
          }
        },
        {
          "from": "rg",
          "to": "vm",
          "label": "az vm create",
          "note": "ARM builds the VM, disk, NIC and public IP inside the group.",
          "kind": "ok",
          "vars": {
            "VM": "vm-api-1 running"
          }
        },
        {
          "from": "rg",
          "to": "st",
          "label": "storage",
          "note": "Related resources go in the same group so they can be deleted together.",
          "code": "az group create -n rg-demo -l centralindia\naz vm create -g rg-demo -n vm1 --image Ubuntu2404 --generate-ssh-keys",
          "lang": "bash",
          "vars": {
            "Storage": "same group"
          }
        }
      ]
    }
  ]
};
