# Design: Video Streaming (YouTube / Netflix)

> **Level:** Advanced · Upload once, watch anywhere, on any network, without buffering.

## In one line

Uploads go straight to object storage, a transcoding pipeline cuts the video into small segments at several bitrates (HLS/DASH), and players fetch those segments from a CDN, switching quality as bandwidth changes.

## Real-life analogy

A newspaper printed in several sizes and delivered from local depots. Readers on a slow bus get the pocket edition; at home they get the full one.

## Why it exists

Video is huge (a 10-minute 1080p file is hundreds of MB). Serving it from one origin would melt the servers and the bill, and a single bitrate either buffers on 4G or looks bad on Wi-Fi.

## How it works

Upload path:

1. Client asks the API for an upload URL; gets an S3 presigned multipart URL.
2. Client uploads chunks directly to S3 (resumable).
3. S3 event puts a job on a queue; transcoding workers (FFmpeg on spot instances) split the video into 4 to 6 second segments for 240p, 480p, 720p, 1080p and write an HLS manifest (`master.m3u8`).
4. Metadata service stores title, owner, status (PROCESSING, READY) and thumbnails in a database; search is indexed in Elasticsearch.

Watch path:

1. Player requests `master.m3u8` through the CDN.
2. It picks a bitrate, downloads segments, measures throughput, and switches up or down (adaptive bitrate).
3. Popular videos are cached at CDN edges; the long tail is fetched from the origin (S3).
4. View counts are sent as events to Kafka and aggregated, not written to the main DB on every play.

Numbers: 1M uploads a day × 500 MB raw = 500 TB a day before transcoding, which is why raw files move to cold storage after processing.

## Small example

A recipe channel uploads "Hyderabadi biryani in 10 minutes". 4 minutes later it is READY. A viewer on a train starts at 480p, the network improves and the player moves to 1080p after 3 segments, without stopping.

## Hands-on: more code and commands

```bash
# Transcode one rendition into HLS segments
ffmpeg -i input.mp4 -vf scale=-2:720 -c:v h264 -b:v 2800k -c:a aac -b:a 128k \
  -hls_time 6 -hls_playlist_type vod -hls_segment_filename "720p_%03d.ts" 720p.m3u8
```

```text
#EXTM3U
#EXT-X-STREAM-INF:BANDWIDTH=800000,RESOLUTION=854x480
480p.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=2800000,RESOLUTION=1280x720
720p.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=5000000,RESOLUTION=1920x1080
1080p.m3u8
```

## Real project use

- Course platforms, OTT apps, short-video feeds.
- The same pipeline (upload to S3, queue, workers, CDN) fits image resizing and PDF processing.

## Common mistakes

- Uploading through the app servers instead of presigned URLs.
- Transcoding synchronously in the request.
- One bitrate only.
- Updating a view counter row in the DB on every play.

## Interview corner

<details><summary>What is adaptive bitrate streaming?</summary>

The video is cut into short segments at several bitrates. The player measures download speed and picks the bitrate for the next segment, so quality changes without stopping playback.
</details>

<details><summary>Why use a CDN?</summary>

Segments are static files. Edges near users serve them with low latency and take almost all the load off the origin.
</details>

## Quick revision

- Presigned upload to S3, queue, transcode to HLS segments at many bitrates.
- Metadata DB, search index, thumbnails.
- CDN, adaptive bitrate, view counts via Kafka.
