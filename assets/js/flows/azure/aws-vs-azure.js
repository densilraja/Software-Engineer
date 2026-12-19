FLOWS["azure/aws-vs-azure"] = {
  "title": "Same app, two clouds",
  "nodes": [
    {
      "id": "app",
      "label": "Spring Boot app",
      "sub": "container",
      "icon": "🍃",
      "x": 500,
      "y": 80
    },
    {
      "id": "eks",
      "label": "EKS",
      "sub": "AWS",
      "icon": "☸️",
      "x": 260,
      "y": 260
    },
    {
      "id": "aks",
      "label": "AKS",
      "sub": "Azure",
      "icon": "☸️",
      "x": 740,
      "y": 260
    },
    {
      "id": "rds",
      "label": "RDS MySQL",
      "sub": "AWS",
      "icon": "🗄️",
      "x": 260,
      "y": 440
    },
    {
      "id": "azdb",
      "label": "Azure DB MySQL",
      "sub": "Azure",
      "icon": "🗄️",
      "x": 740,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Map the pieces",
      "steps": [
        {
          "from": "app",
          "to": "eks",
          "label": "run on AWS",
          "note": "Image from ECR, pods on EKS.",
          "vars": {
            "AWS": "ECR + EKS"
          }
        },
        {
          "from": "eks",
          "to": "rds",
          "label": "data",
          "note": "Database on RDS.",
          "vars": {
            "AWS_DB": "RDS MySQL"
          }
        },
        {
          "from": "app",
          "to": "aks",
          "label": "run on Azure",
          "note": "Image from ACR, pods on AKS. Same YAML.",
          "kind": "ok",
          "vars": {
            "Azure": "ACR + AKS"
          }
        },
        {
          "from": "aks",
          "to": "azdb",
          "label": "data",
          "note": "Database on Azure Database for MySQL.",
          "kind": "ok",
          "code": "aws eks update-kubeconfig -n shop\naz aks get-credentials -g rg-shop -n shop",
          "lang": "bash",
          "vars": {
            "Azure_DB": "Azure Database for MySQL"
          }
        }
      ]
    }
  ]
};
