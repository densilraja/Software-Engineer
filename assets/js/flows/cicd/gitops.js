FLOWS["cicd/gitops"] = {
  "title": "Deploying order-service by pull request with Argo CD",
  "nodes": [
    {
      "id": "ci",
      "label": "App CI",
      "sub": "built orders:4c1e2a9",
      "icon": "🔧",
      "w": 170,
      "x": 110,
      "y": 100
    },
    {
      "id": "pr",
      "label": "PR to config repo",
      "sub": "image.tag bump",
      "icon": "🔀",
      "w": 180,
      "x": 110,
      "y": 330
    },
    {
      "id": "repo",
      "label": "Config repo (Git)",
      "sub": "desired state",
      "icon": "📚",
      "w": 180,
      "x": 420,
      "y": 330
    },
    {
      "id": "argo",
      "label": "Argo CD",
      "sub": "in cluster",
      "icon": "🐙",
      "x": 680,
      "y": 330
    },
    {
      "id": "cluster",
      "label": "Cluster",
      "sub": "live state",
      "icon": "☸️",
      "x": 900,
      "y": 200
    },
    {
      "id": "human",
      "label": "Engineer",
      "sub": "kubectl edit",
      "icon": "🧑‍💻",
      "w": 160,
      "x": 680,
      "y": 90
    }
  ],
  "scenarios": [
    {
      "name": "Deploy",
      "steps": [
        {
          "from": "ci",
          "to": "pr",
          "label": "open PR: tag 4c1e2a9",
          "note": "CI never touches the cluster; it proposes a change in Git.",
          "vars": {
            "Git_tag": "4c1e2a9"
          }
        },
        {
          "from": "pr",
          "to": "repo",
          "label": "reviewed + merged",
          "kind": "ok",
          "note": "Deployment history = Git history."
        },
        {
          "from": "argo",
          "to": "repo",
          "label": "poll / webhook: OutOfSync",
          "note": "Argo CD notices desired ≠ live.",
          "vars": {
            "Status": "OutOfSync"
          }
        },
        {
          "from": "argo",
          "to": "cluster",
          "label": "sync: apply manifests",
          "kind": "ok",
          "note": "Rolling update to the new image; health becomes Healthy.",
          "vars": {
            "Status": "Synced"
          }
        }
      ]
    },
    {
      "name": "Drift",
      "steps": [
        {
          "from": "human",
          "to": "cluster",
          "label": "replicas 3 → 10 manually",
          "kind": "warn",
          "note": "A hotfix change made outside Git.",
          "vars": {
            "Live_replicas": "10"
          }
        },
        {
          "from": "argo",
          "to": "cluster",
          "label": "diff: drift detected",
          "note": "Live state no longer matches Git."
        },
        {
          "from": "argo",
          "to": "cluster",
          "label": "selfHeal → replicas 3",
          "kind": "ok",
          "note": "Git wins.",
          "vars": {
            "Live_replicas": "3 (Git wins)"
          }
        },
        {
          "from": "repo",
          "to": "argo",
          "label": "git revert = rollback",
          "kind": "ok",
          "note": "Rolling back is reverting a commit."
        }
      ]
    }
  ]
};
