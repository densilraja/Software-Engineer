FLOWS["hld/video-streaming"] = {
  "title": "Upload a recipe video, then watch it on a train",
  "nodes": [
    {
      "id": "cr",
      "label": "Creator",
      "sub": "uploads 600 MB",
      "icon": "🎥",
      "x": 110,
      "y": 120
    },
    {
      "id": "s3",
      "label": "S3",
      "sub": "raw + segments",
      "icon": "🪣",
      "x": 360,
      "y": 120
    },
    {
      "id": "q",
      "label": "Queue",
      "sub": "transcode jobs",
      "icon": "📨",
      "x": 360,
      "y": 400
    },
    {
      "id": "tx",
      "label": "Transcoders",
      "sub": "FFmpeg",
      "icon": "⚙️",
      "x": 610,
      "y": 400
    },
    {
      "id": "meta",
      "label": "Metadata DB",
      "sub": "status",
      "icon": "🗄️",
      "x": 610,
      "y": 120
    },
    {
      "id": "cdn",
      "label": "CDN",
      "sub": "edge cache",
      "icon": "🌐",
      "x": 860,
      "y": 260
    },
    {
      "id": "v",
      "label": "Viewer",
      "sub": "on 4G",
      "icon": "📱",
      "x": 860,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Upload",
      "steps": [
        {
          "from": "cr",
          "to": "s3",
          "label": "presigned multipart",
          "note": "The file goes straight to S3, not through app servers.",
          "vars": {
            "Uploaded": "600 MB",
            "Status": "PROCESSING"
          }
        },
        {
          "from": "s3",
          "to": "q",
          "label": "object created",
          "note": "An event queues a transcode job."
        },
        {
          "from": "q",
          "to": "tx",
          "label": "4 renditions",
          "note": "240p to 1080p, 6 second segments.",
          "vars": {
            "Segments": "100 per rendition"
          }
        },
        {
          "from": "tx",
          "to": "meta",
          "label": "READY",
          "note": "Manifest and thumbnails written.",
          "kind": "ok",
          "vars": {
            "Status": "READY after 4 min"
          }
        }
      ]
    },
    {
      "name": "Watch",
      "steps": [
        {
          "from": "v",
          "to": "cdn",
          "label": "master.m3u8",
          "note": "The player gets the list of bitrates."
        },
        {
          "from": "cdn",
          "to": "v",
          "label": "480p segments",
          "note": "Slow network, so it starts low.",
          "vars": {
            "Quality": "480p",
            "Buffer": "12 s"
          }
        },
        {
          "from": "cdn",
          "to": "v",
          "label": "switch to 1080p",
          "note": "Throughput improved; next segments are 1080p.",
          "kind": "ok",
          "vars": {
            "Quality": "1080p",
            "Stalls": "0"
          },
          "code": "ffmpeg -i input.mp4 -vf scale=-2:720 -b:v 2800k \\\n  -hls_time 6 -hls_playlist_type vod 720p.m3u8",
          "lang": "bash"
        }
      ]
    }
  ]
};
