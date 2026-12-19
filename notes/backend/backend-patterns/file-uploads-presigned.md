# Large File Uploads (S3 Presigned URLs)

> **Level:** Beginner · Let your API generate a short-lived S3 Presigned URL so browsers and mobile apps upload large images/videos straight to S3 without touching your server's RAM.

## In one line

Let your API generate a short-lived S3 Presigned URL so browsers and mobile apps upload large images/videos straight to S3 without touching your server's RAM.

## Real-life analogy

Instead of carrying 50 bags of rice through the hotel reception desk (`Spring Boot`), the receptionist hands the delivery truck a 5-minute gate pass (`Presigned URL`) to unload straight into the storeroom (`S3`).

## Why it exists

- **Without it:** 50 users uploading 50 MB menu videos at once exhaust your Spring Boot Tomcat threads, fill `/tmp` disk, and OOMKill pods.
- **With it:** Your API spends 2 ms signing a URL; S3 absorbs gigabytes of upload bandwidth directly and fires an S3 Event to resize thumbnails asynchronously.

## How it works

Each numbered step below matches one move in the animation above.

1. **Browser** → **Spring API** (`POST /upload-url`): Browser asks permission to upload dish.jpg.
2. **Spring API** → **Browser** (`signed PUT URL (5m)`): API returns temporary signed S3 URL in 2ms.
3. **Browser** → **Private S3** (`PUT 20MB direct`): File uploads straight to S3 without touching API pods.
4. **Private S3** → **Lambda** (`ObjectCreated`): Lambda creates WebP thumbnail and marks DB row READY.

## Small example

```java
// Spring Boot: sign a 5-minute PUT URL (only allows image/jpeg, max size enforced)
PutObjectRequest req = PutObjectRequest.builder()
    .bucket("foodapp-media").key("menus/" + uuid + ".jpg").contentType("image/jpeg").build();
PresignedPutObjectRequest signed = presigner.presignPutObject(b -> b
    .signatureDuration(Duration.ofMinutes(5)).putObjectRequest(req));
return Map.of("uploadUrl", signed.url().toString(), "key", req.key());
```

**Expected output:** Client receives `https://foodapp-media.s3.ap-south-1.amazonaws.com/menus/a1.jpg?X-Amz-Signature=...` and uploads via `PUT` directly to S3.

## Real project use

In our restaurant onboarding portal, vendors upload high-res dish photos and FSSAI PDFs directly to S3 via Presigned URLs; an S3 → Lambda trigger generates WebP thumbnails.

## Common mistakes

- Signing a URL without restricting `contentType` and `contentLength` (letting someone upload a 10 GB executable!).
- Making Presigned URLs valid for 7 days instead of 2–5 minutes.
- Making the whole S3 bucket public instead of keeping it private and serving downloads via CloudFront OAC.

## Interview corner

<details><summary>How do you handle a 2 GB video upload reliably over shaky mobile 4G?</summary>
Use **S3 Multipart Upload** with presigned URLs per 10 MB chunk: chunks upload in parallel, failed chunks retry independently, and S3 stitches them together at the end.
</details>

<details><summary>How does your backend know the client actually finished uploading to S3?</summary>
Either S3 triggers an event (S3 → SQS/Lambda) updating the DB status to `UPLOADED`, or the client calls `POST /media/{id}/complete` and the backend verifies via `HeadObject`.
</details>

<details><summary>Are Presigned URLs safe for private buckets?</summary>
Yes — the bucket stays 100% private. The URL embeds a temporary HMAC signature granting access only to that exact object key and HTTP method until expiry.
</details>

## Quick revision

- **Direct to S3:** API only signs a short-lived URL (2 ms); bytes flow Client → S3 directly.
- **Restrict uploads:** Enforce `Content-Type`, max file size, and short expiry (2–5 min).
- **Multipart upload:** Split huge files (>100 MB) into parallel, resumable chunks.
- **Async post-processing:** Use S3 Event → SQS/Lambda for virus scanning and thumbnail generation.
- **Private bucket:** Serve reads via CloudFront OAC or short-lived GET presigned URLs.
