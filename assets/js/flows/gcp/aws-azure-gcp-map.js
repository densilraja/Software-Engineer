FLOWS["gcp/aws-azure-gcp-map"] = {
  "title": "Same 3-tier architecture across AWS, Azure, and GCP",
  "nodes": [
    {
      "id": "aws",
      "label": "AWS",
      "sub": "ALB->EKS->RDS",
      "icon": "🟠",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 260
    },
    {
      "id": "az",
      "label": "Azure",
      "sub": "AppGW->AKS->PG",
      "icon": "🔵",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "gcp",
      "label": "GCP",
      "sub": "CLB->GKE->SQL",
      "icon": "🟢",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Same concepts",
      "steps": [
        {
          "at": "aws",
          "label": "ALB + EKS + RDS + S3",
          "note": "Core AWS 3-tier blueprint.",
          "vars": {
            "Cloud": "AWS"
          }
        },
        {
          "at": "az",
          "label": "AppGW + AKS + PG + Blob",
          "note": "Exact same architecture in Azure.",
          "vars": {
            "Cloud": "Azure"
          }
        },
        {
          "at": "gcp",
          "label": "CLB + GKE + SQL + GCS",
          "kind": "ok",
          "note": "Exact same architecture in GCP — concepts transfer 100%.",
          "vars": {
            "Cloud": "GCP"
          }
        }
      ]
    }
  ]
};
