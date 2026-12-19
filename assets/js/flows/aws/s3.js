FLOWS["aws/s3"] = {
  "title": "Restaurants upload dish photos straight to S3",
  "nodes": [
    {
      "id": "browser",
      "label": "Browser",
      "sub": "user uploads photo",
      "icon": "🧑",
      "w": 160,
      "x": 110,
      "y": 110
    },
    {
      "id": "api",
      "label": "Spring API",
      "sub": "has IAM role",
      "icon": "🖥️",
      "w": 160,
      "x": 110,
      "y": 330
    },
    {
      "id": "bucket",
      "label": "S3 bucket",
      "sub": "private · versioned",
      "icon": "🪣",
      "w": 180,
      "x": 430,
      "y": 220
    },
    {
      "id": "lambda",
      "label": "Lambda",
      "sub": "make thumbnails",
      "icon": "λ",
      "w": 160,
      "x": 740,
      "y": 90
    },
    {
      "id": "thumbs",
      "label": "thumbs/ prefix",
      "sub": "Standard",
      "icon": "🖼️",
      "w": 160,
      "x": 880,
      "y": 230
    },
    {
      "id": "ia",
      "label": "Standard-IA",
      "sub": "after 30 days",
      "icon": "🧊",
      "w": 160,
      "x": 740,
      "y": 380
    },
    {
      "id": "glacier",
      "label": "Glacier",
      "sub": "after 180 days",
      "icon": "🏔️",
      "w": 150,
      "x": 430,
      "y": 450
    },
    {
      "id": "cf",
      "label": "CloudFront",
      "sub": "OAC, cached",
      "icon": "🌍",
      "w": 150,
      "x": 430,
      "y": 60
    }
  ],
  "scenarios": [
    {
      "name": "Pre-signed upload",
      "steps": [
        {
          "from": "browser",
          "to": "api",
          "label": "POST /photos/upload-url",
          "note": "The bucket is private."
        },
        {
          "at": "api",
          "label": "presign PUT (5 min)",
          "note": "The API signs a URL with its role's credentials, scoped to one key and a short expiry.",
          "code": "presigner.presignPutObject(r -> r\n  .signatureDuration(Duration.ofMinutes(5))\n  .putObjectRequest(p -> p.bucket(\"acme-photos\").key(\"u42/cat.jpg\")));",
          "vars": {
            "URL_valid": "5 min"
          }
        },
        {
          "from": "api",
          "to": "browser",
          "label": "https://acme-photos.s3…?X-Amz-Signature=…",
          "kind": "ok",
          "note": "The URL is returned."
        },
        {
          "from": "browser",
          "to": "bucket",
          "label": "PUT cat.jpg (direct)",
          "note": "The file goes straight to S3; your servers don't carry the bytes.",
          "vars": {
            "Uploaded": "biryani.jpg"
          }
        },
        {
          "from": "bucket",
          "to": "lambda",
          "label": "ObjectCreated event",
          "note": "S3 emits an event notification (to Lambda, SQS, SNS or EventBridge)."
        },
        {
          "from": "lambda",
          "to": "thumbs",
          "label": "PUT thumbs/cat_200.jpg",
          "kind": "ok",
          "note": "The function generates thumbnails asynchronously.",
          "vars": {
            "Thumbnail": "200 px made"
          }
        },
        {
          "from": "cf",
          "to": "thumbs",
          "label": "GET via OAC",
          "kind": "ok",
          "note": "Users download through CloudFront, which caches at the edge and is the only principal allowed to read the bucket."
        }
      ]
    },
    {
      "name": "Lifecycle & versioning",
      "steps": [
        {
          "from": "bucket",
          "to": "ia",
          "label": "lifecycle: 30 days",
          "note": "A lifecycle rule moves objects to Standard-IA after 30 days: cheaper storage, small retrieval fee.",
          "vars": {
            "Class": "Standard-IA"
          }
        },
        {
          "from": "ia",
          "to": "glacier",
          "label": "lifecycle: 180 days",
          "note": "Later to Glacier for archival pricing; expire after N days if not needed.",
          "vars": {
            "Class": "Glacier"
          }
        },
        {
          "from": "browser",
          "to": "bucket",
          "label": "DELETE cat.jpg",
          "kind": "warn",
          "note": "Someone deletes the photo by mistake."
        },
        {
          "at": "bucket",
          "label": "delete marker added",
          "kind": "ok",
          "note": "With versioning, a delete only adds a delete marker.",
          "vars": {
            "Recoverable": "yes (versioning)"
          }
        }
      ]
    }
  ]
};
