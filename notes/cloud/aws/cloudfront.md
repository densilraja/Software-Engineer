# CloudFront (CDN)

> **CloudFront** is AWS's content delivery network: 600+ edge locations cache your content close to users, terminate TLS, absorb DDoS attacks and forward misses to your **origin** (S3, ALB, API Gateway or any HTTP server).

## Request path
```text
user → nearest edge location → (miss) regional edge cache → (miss) origin
                       ← cached copy for the TTL
```

## Key concepts
| Concept | Meaning |
|---|---|
| **Distribution** | Your CDN config with a domain like `d123.cloudfront.net` (+ your CNAME) |
| **Origin** | Where content comes from: S3 bucket, ALB, custom HTTP |
| **Behavior** | Path pattern → origin + cache policy (`/static/*` → S3, `/api/*` → ALB) |
| **Cache key** | What makes objects distinct: path + chosen headers/cookies/query strings |
| **TTL** | How long an edge keeps an object (`Cache-Control: max-age`) |
| **Invalidation** | Force-remove paths from edges (`/index.html`) |
| **OAC** | Origin Access Control: only CloudFront may read a private S3 bucket |

## Caching well
- Version static files (`app.3f9a.js`) with long TTL (1 year), keep `index.html` short (60 s).
- Keep the cache key small: forwarding every header/cookie destroys the hit ratio.
- APIs: use the `CachingDisabled` policy, or cache GET endpoints briefly.
- Watch **cache hit ratio** in CloudWatch.

```http
HTTP/1.1 200 OK
Cache-Control: public, max-age=31536000, immutable
X-Cache: Hit from cloudfront
```

## Security
- HTTPS with ACM certificate (must be in **us-east-1** for CloudFront).
- **AWS WAF** rules and **Shield** DDoS protection at the edge.
- **Signed URLs / signed cookies** for paid or private content.
- Geo-restriction by country.

## Edge compute
| | CloudFront Functions | Lambda@Edge |
|---|---|---|
| Runtime | JS, sub-ms | Node/Python, ms |
| Use | Redirects, header rewrite, URL normalising | Auth, A/B testing, origin selection |

## Real-world view
A React SPA: S3 bucket (private, OAC) behind CloudFront, `/api/*` behavior → ALB, WAF attached, CI uploads hashed assets then invalidates `/index.html` only.

## Interview questions
<details><summary>How do you deploy a new frontend version without stale files?</summary>Use content-hashed filenames for assets (new names = new cache entries) and a short TTL or an invalidation for index.html.</details>
<details><summary>Why use OAC with S3?</summary>The bucket stays private; only the CloudFront distribution's service principal can read it, so users cannot bypass the CDN, WAF or signed URLs.</details>
<details><summary>What lowers the cache hit ratio?</summary>Including unnecessary headers, cookies or query strings in the cache key, short TTLs, and too many unique URLs.</details>

## Quick recap
- Edge caches → regional caches → origin.
- Behaviors map paths to origins and cache policies.
- Hash assets, keep cache keys lean, secure with OAC, WAF and HTTPS.
