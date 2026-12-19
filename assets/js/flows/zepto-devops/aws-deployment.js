FLOWS["zepto-devops/aws-deployment"] = {
  "title": "Stage 1 on one EC2 instance",
  "nodes": [
    {
      "id": "user",
      "label": "Shopper",
      "sub": "https",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "caddy",
      "label": "Caddy / ALB",
      "sub": "TLS 443",
      "icon": "🔒",
      "x": 330,
      "y": 260
    },
    {
      "id": "ec2",
      "label": "EC2",
      "sub": "docker compose",
      "icon": "🖥️",
      "x": 580,
      "y": 260
    },
    {
      "id": "s3",
      "label": "S3",
      "sub": "images + backups",
      "icon": "🪣",
      "x": 860,
      "y": 100
    },
    {
      "id": "ses",
      "label": "SES",
      "sub": "email",
      "icon": "✉️",
      "x": 860,
      "y": 260
    },
    {
      "id": "rzp",
      "label": "Razorpay",
      "sub": "webhook",
      "icon": "💳",
      "x": 860,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Live traffic",
      "steps": [
        {
          "from": "user",
          "to": "caddy",
          "label": "https://shop.example.com",
          "note": "TLS terminates at Caddy or the ALB."
        },
        {
          "from": "caddy",
          "to": "ec2",
          "label": "http :3000",
          "note": "Forwarded to the nginx container, which proxies /api to the backend."
        },
        {
          "from": "ec2",
          "to": "s3",
          "label": "upload image",
          "note": "With STORAGE_TYPE=S3 product images go to a bucket, not the instance disk.",
          "kind": "ok"
        },
        {
          "from": "ec2",
          "to": "ses",
          "label": "order email",
          "note": "Real SMTP instead of Mailpit."
        },
        {
          "from": "rzp",
          "to": "caddy",
          "label": "webhook",
          "note": "Razorpay reaches the public webhook URL over HTTPS.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Nightly",
      "steps": [
        {
          "from": "ec2",
          "to": "s3",
          "label": "mysqldump to S3",
          "note": "A cron job backs up the database so a lost instance does not lose orders.",
          "kind": "ok"
        }
      ]
    }
  ]
};
