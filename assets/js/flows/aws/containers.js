FLOWS["aws/containers"] = {
  "title": "From git push to a rolling ECS Fargate deploy",
  "nodes": [
    {
      "id": "ci",
      "label": "CI pipeline",
      "sub": "docker build",
      "icon": "🔧",
      "x": 90,
      "y": 110
    },
    {
      "id": "ecr",
      "label": "ECR",
      "sub": "orders:1.4.2",
      "icon": "📦",
      "x": 90,
      "y": 360
    },
    {
      "id": "ecs",
      "label": "ECS service",
      "sub": "desired 2",
      "icon": "🎛️",
      "w": 160,
      "x": 350,
      "y": 240
    },
    {
      "id": "old1",
      "label": "task v1.4.1",
      "sub": "Fargate",
      "icon": "🐳",
      "w": 160,
      "x": 620,
      "y": 70
    },
    {
      "id": "old2",
      "label": "task v1.4.1",
      "sub": "Fargate",
      "icon": "🐳",
      "w": 160,
      "x": 620,
      "y": 190
    },
    {
      "id": "new1",
      "label": "task v1.4.2",
      "sub": "Fargate",
      "icon": "🆕",
      "w": 160,
      "x": 620,
      "y": 320
    },
    {
      "id": "new2",
      "label": "task v1.4.2",
      "sub": "Fargate",
      "icon": "🆕",
      "w": 160,
      "x": 620,
      "y": 440
    },
    {
      "id": "alb",
      "label": "ALB",
      "sub": "target group",
      "icon": "⚖️",
      "x": 880,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Rolling deploy",
      "steps": [
        {
          "from": "ci",
          "to": "ecr",
          "label": "docker push :1.4.2",
          "note": "CI builds the image, tags it with the version/git sha and pushes it."
        },
        {
          "from": "ci",
          "to": "ecs",
          "label": "new task def rev 12",
          "note": "A new task definition revision points at the new image.",
          "code": "aws ecs update-service --cluster prod --service orders --task-definition orders:12"
        },
        {
          "from": "ecs",
          "to": [
            "new1",
            "new2"
          ],
          "label": "start tasks",
          "note": "With max 200%, new tasks start alongside old ones."
        },
        {
          "from": "ecr",
          "to": "new1",
          "label": "pull image",
          "note": "The execution role pulls from ECR and fetches secrets."
        },
        {
          "from": "alb",
          "to": [
            "new1",
            "new2"
          ],
          "label": "health checks pass",
          "kind": "ok",
          "note": "New tasks register and start getting traffic."
        },
        {
          "from": "alb",
          "to": [
            "old1",
            "old2"
          ],
          "label": "drain",
          "kind": "warn",
          "note": "Old tasks are deregistered; in-flight requests finish."
        },
        {
          "from": "ecs",
          "to": [
            "old1",
            "old2"
          ],
          "label": "stop v1.4.1",
          "kind": "ok",
          "note": "Deploy complete with zero downtime."
        }
      ]
    },
    {
      "name": "Circuit breaker",
      "steps": [
        {
          "from": "ecs",
          "to": "new1",
          "label": "start v1.4.3",
          "note": "A bad release is deployed."
        },
        {
          "at": "new1",
          "label": "crash on startup",
          "kind": "err",
          "note": "Missing config: the container exits."
        },
        {
          "from": "ecs",
          "to": "new2",
          "label": "retry …fails",
          "kind": "err",
          "note": "Repeated failures trip the deployment circuit breaker."
        },
        {
          "from": "ecs",
          "to": [
            "old1",
            "old2"
          ],
          "label": "roll back to rev 12",
          "kind": "ok",
          "note": "The service returns to the last working revision; old tasks kept serving throughout."
        }
      ]
    }
  ]
};
