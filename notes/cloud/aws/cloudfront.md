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

## Hands-on: serve a React site from S3 through CloudFront
**Console steps**
1. Build the site (`npm run build`) and upload `dist/` to a **private** S3 bucket `acme-web-prod`.
2. ACM in **us-east-1** → request certificate for `www.example.com` (CloudFront requires us-east-1).
3. CloudFront → **Create distribution** → Origin: the S3 bucket → Origin access: **Origin access control (OAC)** → *Create new OAC* → copy the suggested **bucket policy** into the bucket.
4. Viewer protocol: *Redirect HTTP to HTTPS*. Cache policy: *CachingOptimized*. Default root object `index.html`.
5. Alternate domain `www.example.com` + the ACM certificate.
6. Add a second origin = your ALB, with behavior `/api/*` → *CachingDisabled*, *AllViewer* origin request policy.
7. Error pages: 403/404 → `/index.html` with 200 (single-page app routing).
8. Route 53 alias `www` → the distribution.

**AWS CLI (deploy and invalidate)**
```bash
aws s3 sync dist/ s3://acme-web-prod/ --delete \
  --cache-control "public,max-age=31536000,immutable" --exclude index.html
aws s3 cp dist/index.html s3://acme-web-prod/index.html --cache-control "no-cache"

aws cloudfront create-invalidation --distribution-id E1ABCDEF2GHIJK --paths "/index.html"
aws cloudfront get-distribution --id E1ABCDEF2GHIJK --query "Distribution.Status"
```
Hashed asset file names + long cache, and `index.html` with no-cache, means you rarely need invalidations.

## Interview questions
<details><summary>How do you deploy a new frontend version without stale files?</summary>Use content-hashed filenames for assets (new names = new cache entries) and a short TTL or an invalidation for index.html.</details>
<details><summary>Why use OAC with S3?</summary>The bucket stays private; only the CloudFront distribution's service principal can read it, so users cannot bypass the CDN, WAF or signed URLs.</details>
<details><summary>What lowers the cache hit ratio?</summary>Including unnecessary headers, cookies or query strings in the cache key, short TTLs, and too many unique URLs.</details>

## Quick recap
- Edge caches → regional caches → origin.
- Behaviors map paths to origins and cache policies.
- Hash assets, keep cache keys lean, secure with OAC, WAF and HTTPS.
