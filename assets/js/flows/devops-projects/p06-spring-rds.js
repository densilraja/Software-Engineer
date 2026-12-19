FLOWS["devops-projects/p06-spring-rds"] = {
  "title": "App to RDS",
  "nodes": [
    {
      "id": "user",
      "label": "User",
      "sub": "browser",
      "icon": "🧑",
      "x": 120,
      "y": 260
    },
    {
      "id": "ec2",
      "label": "EC2 app-sg",
      "sub": "Spring Boot",
      "icon": "🍃",
      "x": 360,
      "y": 260
    },
    {
      "id": "sm",
      "label": "Secrets Manager",
      "sub": "DB password",
      "icon": "🔐",
      "x": 360,
      "y": 440
    },
    {
      "id": "rds",
      "label": "RDS MySQL",
      "sub": "private",
      "icon": "🗄️",
      "x": 640,
      "y": 260
    },
    {
      "id": "stby",
      "label": "Standby",
      "sub": "Multi-AZ",
      "icon": "🪞",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Request with data",
      "steps": [
        {
          "from": "ec2",
          "to": "sm",
          "label": "read secret",
          "note": "At startup the app gets the DB password using its IAM role."
        },
        {
          "from": "user",
          "to": "ec2",
          "label": "GET /api/orders",
          "note": "A request arrives."
        },
        {
          "from": "ec2",
          "to": "rds",
          "label": "JDBC :3306",
          "note": "Only app-sg is allowed in.",
          "kind": "ok"
        },
        {
          "from": "rds",
          "to": "stby",
          "label": "sync replica",
          "note": "Multi-AZ keeps a standby ready for failover.",
          "kind": "ok",
          "code": "mysql -h appdb.xxxx.ap-south-1.rds.amazonaws.com -u admin -p",
          "lang": "bash"
        }
      ]
    }
  ]
};
