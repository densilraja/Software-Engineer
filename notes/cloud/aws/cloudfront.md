# CloudFront

> **Level:** Intermediate · CloudFront is AWS's content delivery network: 600+ edge locations cache your content close to users, terminate TLS, absorb DDoS attacks and forward misses to your origin…

## In one line

CloudFront is AWS's content delivery network: 600+ edge locations cache your content close to users, terminate TLS, absorb DDoS attacks and forward misses to your origin…

## Real-life analogy

Think of AWS like renting a fully furnished flat with electricity and water instead of buying land and constructing a building.

## Why it exists

- **Without it:** Without **CloudFront**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** CloudFront is AWS's content delivery network: 600+ edge locations cache your content close to users, terminate TLS, absorb DDoS attacks and forward misses to your origin…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Static assets**

1. **User Delhi** → **Edge (Delhi)** (`GET /app.3f9a.js`): DNS sends the user to the nearest edge location.
2. **Edge (Delhi)** (`MISS`): Nobody near Delhi has asked for this file yet.
3. **Edge (Delhi)** → **Regional cache** (`MISS`): The regional edge cache is checked next.
4. **Regional cache** → **S3 origin** (`GET (signed by OAC)`): Only CloudFront is allowed to read the private bucket.
5. **S3 origin** → **Edge (Delhi)** (`200 · max-age=1y`): The object is stored in both caches on the way back.
6. **User Noida** → **Edge (Delhi)** (`GET /app.3f9a.js`): A nearby user asks for the same file.
7. **Edge (Delhi)** → **User Noida** (`HIT in 8 ms`): Served from the edge; the origin is not touched.

**API behavior**

8. **User Delhi** → **Edge (Delhi)** (`POST /api/orders`): The /api/* behavior uses CachingDisabled and forwards auth headers.
9. **Edge (Delhi)** (`WAF: allow`): WAF rules block SQL injection and rate-limit abusive IPs at the edge.
10. **Edge (Delhi)** → **ALB origin** (`forward over AWS backbone`): The request travels on AWS's network instead of the public internet.
11. **ALB origin** → **Edge (Delhi)** (`201 Created`): Responses are not cached, but TLS and routing are still faster.

## Small example

```bash
aws s3 sync dist/ s3://acme-web-prod/ --delete \
  --cache-control "public,max-age=31536000,immutable" --exclude index.html
aws s3 cp dist/index.html s3://acme-web-prod/index.html --cache-control "no-cache"

aws cloudfront create-invalidation --distribution-id E1ABCDEF2GHIJK --paths "/index.html"
aws cloudfront get-distribution --id E1ABCDEF2GHIJK --query "Distribution.Status"
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Request path

```text
user → nearest edge location → (miss) regional edge cache → (miss) origin
                       ← cached copy for the TTL
```

### Caching well

- Version static files (`app.3f9a.js`) with long TTL (1 year), keep `index.html` short (60 s).
- Keep the cache key small: forwarding every header/cookie destroys the hit ratio.
- APIs: use the `CachingDisabled` policy, or cache GET endpoints briefly.
- Watch **cache hit ratio** in CloudWatch.

```http
HTTP/1.1 200 OK
Cache-Control: public, max-age=31536000, immutable
X-Cache: Hit from cloudfront
```

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **CloudFront** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **CloudFront** locally.
- Copying a snippet from the internet without checking how **CloudFront** behaves under real production load.

## Interview corner

<details><summary>How do you deploy a new frontend version without stale files?</summary>
Use content-hashed filenames for assets (new names = new cache entries) and a short TTL or an invalidation for index.html.
</details>

<details><summary>Why use OAC with S3?</summary>
The bucket stays private; only the CloudFront distribution's service principal can read it, so users cannot bypass the CDN, WAF or signed URLs.
</details>

<details><summary>What lowers the cache hit ratio?</summary>
Including unnecessary headers, cookies or query strings in the cache key, short TTLs, and too many unique URLs.
</details>

## Quick revision

- **What it is:** CloudFront is AWS's content delivery network: 600+ edge locations cache your content close to users, terminate TLS, absorb DDoS attacks and forward misses to your origin…
- Edge caches → regional caches → origin.
- Behaviors map paths to origins and cache policies.
- Hash assets, keep cache keys lean, secure with OAC, WAF and HTTPS.
- Version static files (`app.3f9a.js`) with long TTL (1 year), keep `index.html` short (60 s).

<details><summary>Quick comparison table (extra reference)</summary>

| Concept | Meaning |
|---|---|
| **Distribution** | Your CDN config with a domain like `d123.cloudfront.net` (+ your CNAME) |
| **Origin** | Where content comes from: S3 bucket, ALB, custom HTTP |
| **Behavior** | Path pattern → origin + cache policy (`/static/*` → S3, `/api/*` → ALB) |
| **Cache key** | What makes objects distinct: path + chosen headers/cookies/query strings |
| **TTL** | How long an edge keeps an object (`Cache-Control: max-age`) |
| **Invalidation** | Force-remove paths from edges (`/index.html`) |
| **OAC** | Origin Access Control: only CloudFront may read a private S3 bucket |

</details>
